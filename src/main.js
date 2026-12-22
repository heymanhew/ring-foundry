import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  ALLOYS,
  WEIGHT_ALLOYS,
  RING_PROFILES,
  SIGNET_SHAPES,
  usSizeToDiameterMm,
  diameterMmToUsSize,
  diameterMmToEuSize,
  diameterMmToUkSize,
  formatUsSize,
} from './ringData.js';
import {
  generateRingPatternGeometry,
  buildAttachedSprueGeometry,
  mergeGeometries,
  getSprueBaseQuaternion,
  shrinkageScaleFactor,
  computeGeometryVolumeCm3,
  computeBottomShankWidthMm,
  computeAutoRingSprueDiameterMm,
} from './ringGeometry.js';
import {
  PENDANT_SHAPES,
  PENDANT_PROFILES,
  PENDANT_BAILS,
  generatePendantPatternGeometry,
} from './pendantGeometry.js';
import { JEWELRY_FONTS, sanitizeJewelryText } from './fonts.js';
import { detectRingBore, deformRingGeometry, detectExistingSprue } from './ringDeformer.js';
import {
  parseStlArrayBuffer,
  analyzeGeometry,
  auditMeshUndercuts,
  exportGeometryToBinaryStl,
  triggerBinaryDownload,
} from './meshAnalysis.js';
import { createDraftAnalysisMaterial } from './draftMaterial.js';
import manifoldWasmUrl from 'manifold-3d/manifold.wasm?url';
import {
  configureManifoldWasm,
  getManifoldModule,
  booleanUnionGeometry,
} from './manifoldUnion.js';

configureManifoldWasm(manifoldWasmUrl);

const APP_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '2.2.0-dev';
const APP_COMMIT = typeof __APP_COMMIT__ !== 'undefined' ? __APP_COMMIT__ : '';
const APP_BUILD_DATE = typeof __APP_BUILD_DATE__ !== 'undefined' ? __APP_BUILD_DATE__ : '';
const APP_VERSION_TAG = `v${APP_VERSION}`;
const APP_STL_VERSION = APP_COMMIT ? `${APP_VERSION_TAG} (${APP_COMMIT})` : APP_VERSION_TAG;

const DEFAULT_DIMENSIONS = {
  bandWidthMm: 5.5,
  bottomTaperPct: 0,
  wallThicknessMm: 2.2,
  comfortFitMm: 0.4,
  edgeRoundingMm: 0.45,
  draftAngleDeg: 2.5,
};

const DEFAULT_PENDANT_DIMENSIONS = {
  widthMm: 22.0,
  heightMm: 28.0,
  letterSizeMm: 24.0,
  thicknessMm: 3.2,
  edgeBevelMm: 0.65,
  draftAngleDeg: 4.0,
};

const SPRUE_STYLE_NOTES = {
  bell: 'Flared trumpet pouring cup, waisted neck, and curved oval gate hugging the shank (matches jeweler casting sprues).',
  cone: 'Classic straight conical taper from pouring cup to ring shank — fast and simple to pack.',
  cylinder: 'Non-tapered solid straight cylinder sprue — uniform diameter end-to-end.',
  fan: 'Thin wide fishtail ribbon gate — feeds wide bands evenly and files off cleanly.',
  ybranch: 'Shared pouring cup splitting into two angled feeder arms — great for heavy signet rings.',
};

// ---------------------------------------------------------------------------
// Application State
// ---------------------------------------------------------------------------
const state = {
  mode: 'creator', // 'creator' | 'pendant' | 'viewer'

  // Ring Pattern Creator parameters
  creator: {
    useCustomDiameter: false,
    usSize: 9.0,
    customDiameterMm: 18.95,
    alloyId: 'silver925',
    shrinkagePct: 1.8,
    profile: 'comfort',
    bandWidthMm: 5.5,
    bottomTaperPct: 0,
    wallThicknessMm: 2.2,
    comfortFitMm: 0.4,
    edgeRoundingMm: 0.45,
    draftAngleDeg: 2.5,
    signetShape: 'oval',
    signetFaceWidthMm: 12.0,
    signetTopThicknessMm: 4.4,
    signetText: '',
    signetFont: 'bookman',
    signetTextScalePct: 62,
    signetTextHeightMm: 0.75,
    signetTextRotationDeg: 0,
    patternMode: 'full', // 'full' | 'split_half' | 'split_pair' | 'split_crown_shank' | 'split_face_lr'
    printOrientation: 'flat', // 'flat' | 'upright'
    includeSprue: false,
    includeVents: false,
    sprueStyle: 'cylinder',
    autoSprueDiameter: true,
    sprueDiameterMm: computeAutoRingSprueDiameterMm(DEFAULT_DIMENSIONS.bandWidthMm, DEFAULT_DIMENSIONS.bottomTaperPct),
    sprueLengthMm: 14.0,
  },

  // Pendant Pattern Creator parameters
  pendant: {
    shape: 'coin',
    letterChar: 'A',
    letterFont: 'bookman',
    letterWeldMm: 1.2,
    letterBailLayout: 'auto', // 'auto' | 'single' | 'twin'
    letterBailOffsetPct: 0,
    profile: 'flat_bevel',
    bailStyle: 'solid_tab',
    bailHoleDiamMm: 3.6,
    bailRotate90: false,
    widthMm: 22.0,
    heightMm: 28.0,
    letterSizeMm: 24.0,
    thicknessMm: 3.2,
    edgeBevelMm: 0.65,
    draftAngleDeg: 4.0,
    alloyId: 'silver925',
    shrinkagePct: 1.8,
    includeSprue: false,
    overrideSprueLock: false,
    sprueStyle: 'cylinder',
    sprueDiameterMm: 2.0,
    sprueLengthMm: 14.0,
    printOrientation: 'flat', // 'flat' | 'upright'
    includeVents: false,
  },

  // Sand-Casting Flask dimensions (Rectangular 4.25" x 2.75" or Round 2.50" Ø)
  flask: {
    shape: 'rect', // 'rect' | 'round'
    lengthIn: 4.25,
    widthIn: 2.75,
    diameterIn: 2.5,
    rotated: false, // false => 2.75" X by 4.25" Y (vertical pour axis); true => 4.25" X by 2.75" Y
    safeMarginMm: 12.0,
    showFlask: true,
  },

  // STL Viewer files & tools
  viewer: {
    files: [], // { id, name, geometry, sizeBytes, boreInfo }
    activeFileId: null,
    scaleMode: 'deform', // 'deform' | 'percent'
    scaleFactor: 1.0,
    deform: {
      forcedBoreAxis: 'auto', // 'auto' | 'z' | 'y' | 'x'
      showBoreGuide: true,
      sizeTouched: false,
      targetUsSize: 9.0,
      shrinkPct: 0.0,
      widthScalePct: 100,
      wallDeltaMm: 0.0,
      bottomTaperPct: 0,
      flipTopBottom: false,
      comfortFitMm: 0.0,
      draftDeg: 0.0,
    },
    includeSprue: false,
    overrideSprueLock: false,
    sprueStyle: 'cylinder',
    sprueSide: '-y',
    sprueDiameterMm: 2.0,
    sprueLengthMm: 14.0,
    sprueEmbedMm: 1.2,
    standOnSprueBase: true,
    includeVents: false,
    clipAxis: 'off', // 'off' | 'x' | 'y' | 'z'
    clipFraction: 0.5,
    caliperActive: false,
    caliperPoints: [], // world Vector3[]
    lastCaliperMm: null,
  },

  // Viewport display state
  viewport: {
    materialPreset: 'flat', // 'flat' | 'satin' | 'silver' | 'gold' | 'bronze' | 'pla' | 'draft'
    pullAxis: 'z', // 'z' | 'y' | 'x'
    wireframe: false,
    showPartingPlane: false,
    showGrid: true,
  },
};

// ---------------------------------------------------------------------------
// DOM References
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);

const els = {
  workspace: $('workspace'),
  mobileExpand3dBtn: $('mobile-expand-3d-btn'),
  mobileDrawerTabs: $('mobile-drawer-tabs'),
  tabCreator: $('tab-creator'),
  tabPendant: $('tab-pendant'),
  tabViewer: $('tab-viewer'),
  loadedCountBadge: $('loaded-count-badge'),
  panelCreator: $('panel-creator'),
  panelPendant: $('panel-pendant'),
  panelViewer: $('panel-viewer'),
  globalStlInput: $('global-stl-input'),
  viewerStlInput: $('viewer-stl-input'),
  emptyStlInput: $('empty-stl-input'),
  headerExportBtn: $('header-export-btn'),

  // Creator inputs
  customDiamToggle: $('custom-diam-toggle'),
  usSizeControls: $('us-size-controls'),
  customDiamControls: $('custom-diam-controls'),
  usSizeSlider: $('us-size-slider'),
  usSizeReadout: $('us-size-readout'),
  customDiamInput: $('custom-diam-input'),
  convDiam: $('conv-diam'),
  convEu: $('conv-eu'),
  convUk: $('conv-uk'),
  printedDiamBadge: $('printed-diam-badge'),
  alloyPreset: $('alloy-preset'),
  shrinkageSlider: $('shrinkage-slider'),
  shrinkageReadout: $('shrinkage-readout'),
  alloyNote: $('alloy-note'),
  profileGrid: $('profile-grid'),
  profileDesc: $('profile-desc'),
  signetOptions: $('signet-options'),
  signetShapeGrid: $('signet-shape-grid'),
  signetShapeDesc: $('signet-shape-desc'),
  signetFaceWidth: $('signet-face-width'),
  signetFaceWidthVal: $('signet-face-width-val'),
  signetTopThick: $('signet-top-thick'),
  signetTopThickVal: $('signet-top-thick-val'),
  signetTextInput: $('signet-text-input'),
  signetTextClear: $('signet-text-clear'),
  signetTextControls: $('signet-text-controls'),
  signetFontSelect: $('signet-font-select'),
  signetTextScale: $('signet-text-scale'),
  signetTextScaleVal: $('signet-text-scale-val'),
  signetTextHeight: $('signet-text-height'),
  signetTextHeightVal: $('signet-text-height-val'),
  signetTextRotGroup: $('signet-text-rot-group'),
  bandWidth: $('band-width'),
  bandWidthVal: $('band-width-val'),
  bottomTaper: $('bottom-taper'),
  bottomTaperVal: $('bottom-taper-val'),
  wallThick: $('wall-thick'),
  wallThickVal: $('wall-thick-val'),
  thinWallWarn: $('thin-wall-warn'),
  comfortFit: $('comfort-fit'),
  comfortFitVal: $('comfort-fit-val'),
  edgeRound: $('edge-round'),
  edgeRoundVal: $('edge-round-val'),
  draftAngle: $('draft-angle'),
  draftAngleVal: $('draft-angle-val'),
  resetDimsBtn: $('reset-dims-btn'),
  patternModeGroup: $('pattern-mode-group'),
  splitModeHint: $('split-mode-hint'),
  orientationGroup: $('orientation-group'),
  orientationHint: $('orientation-hint'),
  includeSprue: $('include-sprue'),
  includeVents: $('include-vents'),
  sprueOptions: $('sprue-options'),
  creatorSprueStyle: $('creator-sprue-style'),
  creatorSprueDesc: $('creator-sprue-desc'),
  sprueAutoDiam: $('sprue-auto-diam'),
  sprueDiam: $('sprue-diam'),
  sprueDiamVal: $('sprue-diam-val'),
  sprueLen: $('sprue-len'),
  sprueLenVal: $('sprue-len-val'),
  creatorExportBtn: $('creator-export-btn'),
  sendToViewerBtn: $('send-to-viewer-btn'),
  exportFilenamePreview: $('export-filename-preview'),

  // Pendant Creator inputs
  pendantShapeGrid: $('pendant-shape-grid'),
  pendantShapeDesc: $('pendant-shape-desc'),
  pendantLetterOptions: $('pendant-letter-options'),
  pendantLetterInput: $('pendant-letter-input'),
  pendantLetterFont: $('pendant-letter-font'),
  pendantLetterWeldWrap: $('pendant-letter-weld-wrap'),
  pendantLetterWeld: $('pendant-letter-weld'),
  pendantLetterWeldVal: $('pendant-letter-weld-val'),
  pendantLetterBailLayout: $('pendant-letter-bail-layout'),
  pendantLetterNudgeWrap: $('pendant-letter-nudge-wrap'),
  pendantLetterNudge: $('pendant-letter-nudge'),
  pendantLetterNudgeVal: $('pendant-letter-nudge-val'),
  pendantBalanceNote: $('pendant-balance-note'),
  pendantProfileGrid: $('pendant-profile-grid'),
  pendantProfileDesc: $('pendant-profile-desc'),
  pendantReliefSection: $('pendant-relief-section'),
  pendantBailCard: $('pendant-bail-card'),
  pendantBailGroup: $('pendant-bail-group'),
  pendantBailDesc: $('pendant-bail-desc'),
  pendantBailSizeWrap: $('pendant-bail-size-wrap'),
  pendantBailHole: $('pendant-bail-hole'),
  pendantBailHoleVal: $('pendant-bail-hole-val'),
  pendantBailRotate90: $('pendant-bail-rotate90'),
  pendantResetDimsBtn: $('pendant-reset-dims-btn'),
  pendantXyDimsWrap: $('pendant-xy-dims-wrap'),
  pendantLetterScaleWrap: $('pendant-letter-scale-wrap'),
  pendantLetterScale: $('pendant-letter-scale'),
  pendantLetterScaleVal: $('pendant-letter-scale-val'),
  pendantWidth: $('pendant-width'),
  pendantWidthVal: $('pendant-width-val'),
  pendantHeight: $('pendant-height'),
  pendantHeightVal: $('pendant-height-val'),
  pendantThick: $('pendant-thick'),
  pendantThickVal: $('pendant-thick-val'),
  pendantThinWarn: $('pendant-thin-warn'),
  pendantBevel: $('pendant-bevel'),
  pendantBevelVal: $('pendant-bevel-val'),
  pendantDraft: $('pendant-draft'),
  pendantDraftVal: $('pendant-draft-val'),
  pendantAlloyPreset: $('pendant-alloy-preset'),
  pendantShrinkSlider: $('pendant-shrink-slider'),
  pendantShrinkVal: $('pendant-shrink-val'),
  pendantIncludeSprue: $('pendant-include-sprue'),
  pendantSprueOptions: $('pendant-sprue-options'),
  pendantSprueStyle: $('pendant-sprue-style'),
  pendantSprueDiam: $('pendant-sprue-diam'),
  pendantSprueDiamVal: $('pendant-sprue-diam-val'),
  pendantSprueLen: $('pendant-sprue-len'),
  pendantSprueLenVal: $('pendant-sprue-len-val'),
  pendantSprueUpright: $('pendant-sprue-upright'),
  pendantIncludeVents: $('pendant-include-vents'),
  pendantExportBtn: $('pendant-export-btn'),
  pendantToViewerBtn: $('pendant-to-viewer-btn'),
  pendantFilenamePreview: $('pendant-filename-preview'),

  // Viewer inputs
  stlDropBox: $('stl-drop-box'),
  stlFileList: $('stl-file-list'),
  caliperToggleBtn: $('caliper-toggle-btn'),
  caliperResult: $('caliper-result'),
  caliperDistMm: $('caliper-dist-mm'),
  caliperUsSize: $('caliper-us-size'),
  caliperClearBtn: $('caliper-clear-btn'),
  caliperBanner: $('caliper-banner'),
  clipAxisGroup: $('clip-axis-group'),
  clipSliderWrap: $('clip-slider-wrap'),
  clipSlider: $('clip-slider'),
  clipVal: $('clip-val'),
  viewerRotateGroup: $('viewer-rotate-group'),
  viewerLayFlatBtn: $('viewer-lay-flat-btn'),
  viewerStandUpBtn: $('viewer-stand-up-btn'),
  viewerResetAdjBtn: $('viewer-reset-adj-btn'),
  scaleModeGroup: $('scale-mode-group'),
  scaleDeformPanel: $('scale-deform-panel'),
  scalePercentPanel: $('scale-percent-panel'),
  boreDetectedVal: $('bore-detected-val'),
  boreAxisGroup: $('bore-axis-group'),
  showBoreGuide: $('show-bore-guide'),
  deformUsSize: $('deform-us-size'),
  deformUsVal: $('deform-us-val'),
  deformShrinkPct: $('deform-shrink-pct'),
  deformShrinkVal: $('deform-shrink-val'),
  deformWidthPct: $('deform-width-pct'),
  deformWidthVal: $('deform-width-val'),
  deformWallMm: $('deform-wall-mm'),
  deformWallVal: $('deform-wall-val'),
  deformTaperPct: $('deform-taper-pct'),
  deformTaperVal: $('deform-taper-val'),
  deformFlipTop: $('deform-flip-top'),
  deformComfortMm: $('deform-comfort-mm'),
  deformComfortVal: $('deform-comfort-val'),
  deformDraftDeg: $('deform-draft-deg'),
  deformDraftVal: $('deform-draft-val'),
  viewerScaleSlider: $('viewer-scale-slider'),
  viewerScaleVal: $('viewer-scale-val'),
  viewerSprueDetectedBanner: $('viewer-sprue-detected-banner'),
  viewerSprueDetectedMsg: $('viewer-sprue-detected-msg'),
  viewerSprueOverride: $('viewer-sprue-override'),
  viewerSprueToggleRow: $('viewer-sprue-toggle-row'),
  viewerIncludeSprue: $('viewer-include-sprue'),
  viewerSprueOptions: $('viewer-sprue-options'),
  viewerSprueStyle: $('viewer-sprue-style'),
  viewerSprueDesc: $('viewer-sprue-desc'),
  viewerSprueSideGroup: $('viewer-sprue-side-group'),
  viewerSprueDiam: $('viewer-sprue-diam'),
  viewerSprueDiamVal: $('viewer-sprue-diam-val'),
  viewerSprueLen: $('viewer-sprue-len'),
  viewerSprueLenVal: $('viewer-sprue-len-val'),
  viewerSprueEmbed: $('viewer-sprue-embed'),
  viewerSprueEmbedVal: $('viewer-sprue-embed-val'),
  viewerStandOnSprue: $('viewer-stand-on-sprue'),
  viewerIncludeVents: $('viewer-include-vents'),
  viewerExportBtn: $('viewer-export-btn'),

  // Viewport & Overlays
  viewportWrap: $('viewport-wrap'),
  viewport: $('viewport'),
  navLegend: $('nav-legend'),
  navLegendText: $('nav-legend-text'),
  navLegendClose: $('nav-legend-close'),
  qnavZoomIn: $('qnav-zoom-in'),
  qnavZoomOut: $('qnav-zoom-out'),
  qnavCenter: $('qnav-center'),
  qnavSpin: $('qnav-spin'),
  qnavHelp: $('qnav-help'),
  dragOverlay: $('drag-overlay'),
  draftLegend: $('draft-legend'),
  pullAxisGroup: $('pull-axis-group'),
  viewerEmptyState: $('viewer-empty-state'),
  loadPatternIntoViewer: $('load-pattern-into-viewer'),
  materialGroup: $('material-group'),
  toggleWireframe: $('toggle-wireframe'),
  toggleParting: $('toggle-parting'),
  toggleFlask: $('toggle-flask'),
  toggleGrid: $('toggle-grid'),
  cameraGroup: $('camera-group'),

  // No-Sprue Export Modal & Channel Switch Modal
  noSprueModal: $('nosprue-modal'),
  noSprueAddBtn: $('nosprue-add-btn'),
  noSprueExportAnywayBtn: $('nosprue-export-anyway-btn'),
  noSprueCancelBtn: $('nosprue-cancel-btn'),
  channelSwitchModal: $('channel-switch-modal'),
  channelCancelBtn: $('channel-cancel-btn'),

  // Flask controls
  flaskFitBadge: $('flask-fit-badge'),
  flaskShapeGroup: $('flask-shape-group'),
  flaskRectInputs: $('flask-rect-inputs'),
  flaskRoundInputs: $('flask-round-inputs'),
  flaskLenIn: $('flask-len-in'),
  flaskWidIn: $('flask-wid-in'),
  flaskDiamIn: $('flask-diam-in'),
  flaskDiamMmVal: $('flask-diam-mm-val'),
  flaskMmReadout: $('flask-mm-readout'),
  flaskRotateBtn: $('flask-rotate-btn'),

  // Right metrics
  activeSourceBadge: $('active-source-badge'),
  statX: $('stat-x'),
  statY: $('stat-y'),
  statZ: $('stat-z'),
  statVol: $('stat-vol'),
  statTris: $('stat-tris'),
  statNormals: $('stat-normals'),
  weightNote: $('weight-note'),
  weightPieceCol: $('weight-piece-col'),
  weightTbody: $('weight-tbody'),
  foundryChecklist: $('foundry-checklist'),
};

// ---------------------------------------------------------------------------
// Three.js Scene Setup
// ---------------------------------------------------------------------------
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 2000);
camera.position.set(34, 30, 38);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.localClippingEnabled = true;
els.viewport.appendChild(renderer.domElement);

// Procedural metallic studio environment (enabled only for metallic presets like Satin / Polished / Gold / Bronze)
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const studioEnvTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = null;

// Hemisphere + Key / Fill / Rim lights
const hemiLight = new THREE.HemisphereLight(0xdce6f5, 0x262c3a, 0.45);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.85);
keyLight.position.set(45, 70, 50);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xb9d0f5, 0.85);
fillLight.position.set(-55, 25, -40);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xf6c77c, 0.65);
rimLight.position.set(0, -35, -50);
scene.add(rimLight);

// Controls
const isTouchDevice = () =>
  window.matchMedia('(max-width: 900px)').matches ||
  'ontouchstart' in window ||
  navigator.maxTouchPoints > 0;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.rotateSpeed = isTouchDevice() ? 0.72 : 0.9;
controls.zoomSpeed = 0.95;
controls.panSpeed = 0.85;
controls.enablePan = !isTouchDevice(); // On mobile, keep 2-finger pinch pure zoom toward model center (no pan drift!)
controls.zoomToCursor = false;
controls.minDistance = 8;
controls.maxDistance = 400;
controls.autoRotate = false;
controls.autoRotateSpeed = 2.0;
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN,
};
controls.target.set(0, 3, 0);

// Pause auto-spin cleanly whenever the user grabs the model manually
let navLegendDismissed = false;
function updateNavLegendVisibility() {
  const isDraft = state.viewport.materialPreset === 'draft';
  const showLegend = !navLegendDismissed && !isDraft;
  const mobile = isTouchDevice();
  controls.enablePan = !mobile;
  controls.rotateSpeed = mobile ? 0.72 : 0.9;
  els.navLegend.classList.toggle('hidden', !showLegend);
  els.qnavHelp.classList.toggle('hidden', !navLegendDismissed || isDraft);
  els.navLegendText.textContent = mobile
    ? '1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center'
    : 'Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center';
}

// Build-plate Grid (140mm x 140mm, 10mm / 1mm reference — covers 4.25" x 2.75" flask cleanly)
const gridGroup = new THREE.Group();
const mainGrid = new THREE.GridHelper(140, 14, 0x4b5568, 0x282f3d);
const fineGrid = new THREE.GridHelper(140, 140, 0x202633, 0x1c202a);
fineGrid.position.y = -0.02;
gridGroup.add(mainGrid, fineGrid);
scene.add(gridGroup);

// Z-up STL display container: rotates STL Z-up into Three.js Y-up cleanly
const displayGroup = new THREE.Group();
displayGroup.rotation.x = -Math.PI / 2;
scene.add(displayGroup);

// 3D Sand-Casting Flask Overlay (in Z-up mm space on build plate)
const flaskGroup = new THREE.Group();
displayGroup.add(flaskGroup);

function rebuildFlaskOverlay() {
  while (flaskGroup.children.length) {
    const c = flaskGroup.children.pop();
    c.geometry?.dispose();
    c.material?.dispose();
  }
  flaskGroup.visible = state.flask.showFlask;

  const margin = state.flask.safeMarginMm;
  const isRound = state.flask.shape === 'round';
  els.flaskRectInputs.classList.toggle('hidden', isRound);
  els.flaskRoundInputs.classList.toggle('hidden', !isRound);
  els.flaskRotateBtn.classList.toggle('hidden', isRound);

  if (isRound) {
    const diamMm = Math.max(25, (Number(state.flask.diameterIn) || 2.5) * 25.4);
    const outerR = diamMm * 0.5;
    const safeR = Math.max(4, outerR - margin);

    const makeCircleLoop = (r, z, color, dashed = false) => {
      const segs = 96;
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const th = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(th) * r, Math.sin(th) * r, z));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = dashed
        ? new THREE.LineDashedMaterial({ color, dashSize: 3.0, gapSize: 2.0, transparent: true, opacity: 0.72 })
        : new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.92 });
      const line = new THREE.Line(geo, mat);
      if (dashed) line.computeLineDistances();
      return line;
    };

    flaskGroup.add(makeCircleLoop(outerR, 0.12, 0xe5a94c, false));
    flaskGroup.add(makeCircleLoop(safeR, 0.14, 0x34c77b, true));

    const safeDisc = new THREE.Mesh(
      new THREE.CircleGeometry(safeR, 72),
      new THREE.MeshBasicMaterial({
        color: 0x34c77b,
        transparent: true,
        opacity: 0.04,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    safeDisc.position.z = 0.06;
    flaskGroup.add(safeDisc);

    els.flaskDiamMmVal.textContent = `${diamMm.toFixed(1)} mm`;
    els.flaskMmReadout.textContent = `Ø ${diamMm.toFixed(1)} mm (safe Ø ${(safeR * 2).toFixed(1)} mm)`;
    return;
  }

  const lenMm = Math.max(25, (Number(state.flask.lengthIn) || 4.25) * 25.4);
  const widMm = Math.max(25, (Number(state.flask.widthIn) || 2.75) * 25.4);
  const fx = state.flask.rotated ? lenMm : widMm;
  const fy = state.flask.rotated ? widMm : lenMm;

  const makeRectLoop = (w, h, z, color, dashed = false) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const pts = [
      new THREE.Vector3(-hw, -hh, z),
      new THREE.Vector3(hw, -hh, z),
      new THREE.Vector3(hw, hh, z),
      new THREE.Vector3(-hw, hh, z),
      new THREE.Vector3(-hw, -hh, z),
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = dashed
      ? new THREE.LineDashedMaterial({ color, dashSize: 3.0, gapSize: 2.0, transparent: true, opacity: 0.72 })
      : new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.92 });
    const line = new THREE.Line(geo, mat);
    if (dashed) line.computeLineDistances();
    return line;
  };

  // Outer amber border = Exact Inside Wall of Flask
  flaskGroup.add(makeRectLoop(fx, fy, 0.12, 0xe5a94c, false));

  // Inner dashed emerald border = Safe Packed-Sand Clearance Zone (12mm inside wall)
  const safeX = Math.max(4, fx - margin * 2);
  const safeY = Math.max(4, fy - margin * 2);
  flaskGroup.add(makeRectLoop(safeX, safeY, 0.14, 0x34c77b, true));

  // Subtle translucent fill showing safe interior zone
  const safePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(safeX, safeY),
    new THREE.MeshBasicMaterial({
      color: 0x34c77b,
      transparent: true,
      opacity: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  safePlane.position.z = 0.06;
  flaskGroup.add(safePlane);

  els.flaskMmReadout.textContent = `${fx.toFixed(1)} × ${fy.toFixed(1)} mm (${margin} mm safe wall)`;
}

// Sub-group holding active mesh + attached sprue + wireframe so viewer sprue orientation transforms them together
const modelGroup = new THREE.Group();
displayGroup.add(modelGroup);

// Clipping plane (world space)
const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1000);
const activeClipPlanes = [];

// Parting Plane visual helper (in displayGroup Z-up space)
const partingPlaneGeo = new THREE.PlaneGeometry(60, 60);
const partingPlaneMat = new THREE.MeshBasicMaterial({
  color: 0xe5a94c,
  transparent: true,
  opacity: 0.16,
  side: THREE.DoubleSide,
  depthWrite: false,
});
const partingPlaneMesh = new THREE.Mesh(partingPlaneGeo, partingPlaneMat);
partingPlaneMesh.visible = false;
displayGroup.add(partingPlaneMesh);

// Caliper Visuals (in world space)
const caliperGroup = new THREE.Group();
scene.add(caliperGroup);

// Materials
const standardMaterials = {
  flat: new THREE.MeshStandardMaterial({
    color: 0xcbd3de,
    metalness: 0.08,
    roughness: 0.62,
    flatShading: true,
    side: THREE.DoubleSide,
  }),
  satin: new THREE.MeshStandardMaterial({
    color: 0xe4e9ef,
    metalness: 0.82,
    roughness: 0.36,
    envMapIntensity: 0.38,
    side: THREE.DoubleSide,
  }),
  silver: new THREE.MeshStandardMaterial({
    color: 0xe8ecf0,
    metalness: 0.94,
    roughness: 0.17,
    side: THREE.DoubleSide,
  }),
  gold: new THREE.MeshStandardMaterial({
    color: 0xefc35b,
    metalness: 0.95,
    roughness: 0.16,
    side: THREE.DoubleSide,
  }),
  bronze: new THREE.MeshStandardMaterial({
    color: 0xc9884e,
    metalness: 0.91,
    roughness: 0.23,
    side: THREE.DoubleSide,
  }),
  pla: new THREE.MeshStandardMaterial({
    color: 0x4f95c9,
    metalness: 0.06,
    roughness: 0.52,
    side: THREE.DoubleSide,
  }),
};

const draftMaterial = createDraftAnalysisMaterial({
  pullAxis: new THREE.Vector3(0, 0, 1),
  partingPlaneCoord: 0,
  minDraftDeg: 1.5,
});

// Active geometries & mesh
let creatorGeometry = null;
let pendantGeometry = null;
let viewerWorkingGeometry = null;
let viewerSprueGeometry = null;
let activeMesh = null;
let viewerSprueMesh = null;
let boreGuideLine = null;
let wireframeOverlay = null;

const sprueAccentMaterial = new THREE.MeshStandardMaterial({
  color: 0xe59b4c,
  metalness: 0.72,
  roughness: 0.28,
  side: THREE.DoubleSide,
});

function applyLightingForPreset(preset) {
  if (preset === 'flat' || preset === 'pla') {
    scene.environment = null;
    hemiLight.intensity = 0.45;
    keyLight.intensity = 1.85;
    fillLight.intensity = 0.85;
    rimLight.intensity = 0.65;
  } else if (preset === 'satin') {
    scene.environment = studioEnvTexture;
    hemiLight.intensity = 0.25;
    keyLight.intensity = 1.35;
    fillLight.intensity = 0.55;
    rimLight.intensity = 0.45;
  } else {
    scene.environment = studioEnvTexture;
    hemiLight.intensity = 0.0;
    keyLight.intensity = 1.35;
    fillLight.intensity = 0.55;
    rimLight.intensity = 0.45;
  }

  const isFlat = preset === 'flat';
  if (sprueAccentMaterial.flatShading !== isFlat) {
    sprueAccentMaterial.flatShading = isFlat;
    sprueAccentMaterial.metalness = isFlat ? 0.12 : 0.72;
    sprueAccentMaterial.roughness = isFlat ? 0.58 : 0.28;
    sprueAccentMaterial.needsUpdate = true;
  }
}

function getActiveMaterial() {
  const preset = state.viewport.materialPreset;
  applyLightingForPreset(preset);
  const mat =
    preset === 'draft'
      ? draftMaterial
      : standardMaterials[preset] || standardMaterials.flat;
  mat.clippingPlanes = activeClipPlanes;
  mat.needsUpdate = true;
  return mat;
}

function getActiveViewerFile() {
  return state.viewer.files.find((x) => x.id === state.viewer.activeFileId) || null;
}

function getEffectiveTargetInnerDiamMm(boreInfo) {
  const d = state.viewer.deform;
  if (!d.sizeTouched && d.shrinkPct === 0) {
    return boreInfo.innerDiameterMm;
  }
  const baseDiam = d.sizeTouched ? usSizeToDiameterMm(d.targetUsSize) : boreInfo.innerDiameterMm;
  return baseDiam * shrinkageScaleFactor(d.shrinkPct);
}

function rebuildViewerWorkingGeometry() {
  if (viewerWorkingGeometry) {
    viewerWorkingGeometry.dispose();
    viewerWorkingGeometry = null;
  }
  const f = getActiveViewerFile();
  if (!f || state.viewer.scaleMode !== 'deform') return;

  const d = state.viewer.deform;
  const targetInnerDiamMm = getEffectiveTargetInnerDiamMm(f.boreInfo);
  viewerWorkingGeometry = deformRingGeometry(f.geometry, f.boreInfo, {
    targetInnerDiamMm,
    widthScalePct: d.widthScalePct,
    wallDeltaMm: d.wallDeltaMm,
    bottomTaperPct: d.bottomTaperPct,
    comfortFitMm: d.comfortFitMm,
    draftDeg: d.draftDeg,
    flipTopBottom: d.flipTopBottom,
  });
}

function getActiveGeometryAndScale() {
  if (state.mode === 'creator') {
    return { geometry: creatorGeometry, scale: 1.0 };
  }
  if (state.mode === 'pendant') {
    return { geometry: pendantGeometry, scale: 1.0 };
  }
  const f = getActiveViewerFile();
  if (!f) return { geometry: null, scale: 1.0 };
  if (state.viewer.scaleMode === 'deform') {
    if (!viewerWorkingGeometry) rebuildViewerWorkingGeometry();
    return { geometry: viewerWorkingGeometry || f.geometry, scale: 1.0 };
  }
  return { geometry: f.geometry, scale: state.viewer.scaleFactor };
}

function updateDisplayMesh(fitCamera = false) {
  if (activeMesh) {
    modelGroup.remove(activeMesh);
    activeMesh = null;
  }
  if (viewerSprueMesh) {
    modelGroup.remove(viewerSprueMesh);
    viewerSprueMesh = null;
  }
  if (viewerSprueGeometry) {
    viewerSprueGeometry.dispose();
    viewerSprueGeometry = null;
  }
  if (wireframeOverlay) {
    modelGroup.remove(wireframeOverlay);
    wireframeOverlay.geometry.dispose();
    wireframeOverlay.material.dispose();
    wireframeOverlay = null;
  }
  if (boreGuideLine) {
    modelGroup.remove(boreGuideLine);
    boreGuideLine.geometry.dispose();
    boreGuideLine.material.dispose();
    boreGuideLine = null;
  }

  modelGroup.position.set(0, 0, 0);
  modelGroup.quaternion.identity();

  const { geometry, scale } = getActiveGeometryAndScale();
  els.viewerEmptyState.classList.toggle('hidden', !(state.mode === 'viewer' && !geometry));

  if (!geometry) {
    updateMetricsUI(null, 1.0);
    return;
  }

  const mat = getActiveMaterial();
  activeMesh = new THREE.Mesh(geometry, mat);
  activeMesh.scale.setScalar(scale);
  modelGroup.add(activeMesh);

  if (state.mode === 'viewer' && state.viewer.includeSprue) {
    viewerSprueGeometry = buildAttachedSprueGeometry(geometry, scale, {
      attachSide: state.viewer.sprueSide,
      sprueStyle: state.viewer.sprueStyle,
      sprueDiameterMm: state.viewer.sprueDiameterMm,
      sprueLengthMm: state.viewer.sprueLengthMm,
      embedMm: state.viewer.sprueEmbedMm,
      includeVents: state.viewer.includeVents,
    });
    const sprueMat =
      state.viewport.materialPreset === 'draft' ? draftMaterial : sprueAccentMaterial;
    sprueMat.clippingPlanes = activeClipPlanes;
    sprueMat.needsUpdate = true;
    viewerSprueMesh = new THREE.Mesh(viewerSprueGeometry, sprueMat);
    modelGroup.add(viewerSprueMesh);

    if (state.viewer.standOnSprueBase) {
      modelGroup.quaternion.copy(getSprueBaseQuaternion(state.viewer.sprueSide));
    }

    // Compute combined Z-up bounding box inside displayGroup and ground cleanly on Z = 0
    modelGroup.updateMatrixWorld(true);
    const invDisplay = new THREE.Matrix4().copy(displayGroup.matrixWorld).invert();
    const combinedBox = new THREE.Box3();
    for (const child of [activeMesh, viewerSprueMesh]) {
      child.geometry.computeBoundingBox();
      const b = child.geometry.boundingBox.clone();
      const m = new THREE.Matrix4().multiplyMatrices(invDisplay, child.matrixWorld);
      b.applyMatrix4(m);
      combinedBox.union(b);
    }
    const cx = 0.5 * (combinedBox.min.x + combinedBox.max.x);
    const cy = 0.5 * (combinedBox.min.y + combinedBox.max.y);
    modelGroup.position.set(-cx, -cy, -combinedBox.min.z);
  }

  if (state.viewport.wireframe) {
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x0b0d12,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      clippingPlanes: activeClipPlanes,
    });
    wireframeOverlay = new THREE.Mesh(geometry.clone(), wireMat);
    wireframeOverlay.scale.setScalar(scale * 1.001);
    modelGroup.add(wireframeOverlay);
  }

  // Bore Alignment Ring overlay in Viewer Ring-Sliders mode
  if (state.mode === 'viewer' && state.viewer.scaleMode === 'deform' && state.viewer.deform.showBoreGuide) {
    const f = getActiveViewerFile();
    if (f?.boreInfo) {
      const center = geometry.userData.boreCenter || f.boreInfo.center;
      const radius = geometry.userData.boreRadius || f.boreInfo.innerRadiusMm;
      const { uVec, vVec } = f.boreInfo.basis;
      const pts = [];
      const segs = 72;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(
          center
            .clone()
            .addScaledVector(uVec, Math.cos(a) * radius)
            .addScaledVector(vVec, Math.sin(a) * radius)
        );
      }
      const guideGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const guideMat = new THREE.LineBasicMaterial({
        color: f.boreInfo.detected ? 0x34c77b : 0xf0ad38,
        transparent: true,
        opacity: 0.85,
        depthTest: false,
      });
      boreGuideLine = new THREE.LineLoop(guideGeo, guideMat);
      boreGuideLine.renderOrder = 950;
      modelGroup.add(boreGuideLine);
    }
  }

  updatePartingAndDraftUniforms(geometry, scale);
  updateClippingPlane();
  updateMetricsUI(geometry, scale);

  if (fitCamera) {
    fitCameraToActiveMesh();
  } else {
    recenterCameraPreservingAngle();
  }
}

function updatePartingAndDraftUniforms(geometry, scale) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const sizeX = (box.max.x - box.min.x) * scale;
  const sizeY = (box.max.y - box.min.y) * scale;
  const sizeZ = (box.max.z - box.min.z) * scale;
  const maxSpan = Math.max(sizeX, sizeY, sizeZ, 24);

  const axis = state.viewport.pullAxis;
  let pullVec = new THREE.Vector3(0, 0, 1);
  let partingLocal = 0;

  if (axis === 'z') {
    pullVec.set(0, 0, 1);
    const isSingleSided =
      (state.mode === 'creator' && state.creator.patternMode !== 'full') ||
      (state.mode === 'pendant' &&
        (state.pendant.shape === 'letter' || state.pendant.profile !== 'double_sided'));
    partingLocal = isSingleSided ? box.min.z : 0.5 * (box.min.z + box.max.z);
    partingPlaneMesh.rotation.set(0, 0, 0);
    partingPlaneMesh.position.set(
      0.5 * (box.min.x + box.max.x) * scale,
      0.5 * (box.min.y + box.max.y) * scale,
      partingLocal * scale
    );
  } else if (axis === 'y') {
    pullVec.set(0, 1, 0);
    partingLocal = 0.5 * (box.min.y + box.max.y);
    partingPlaneMesh.rotation.set(Math.PI / 2, 0, 0);
    partingPlaneMesh.position.set(
      0.5 * (box.min.x + box.max.x) * scale,
      partingLocal * scale,
      0.5 * (box.min.z + box.max.z) * scale
    );
  } else {
    pullVec.set(1, 0, 0);
    partingLocal = 0.5 * (box.min.x + box.max.x);
    partingPlaneMesh.rotation.set(0, Math.PI / 2, 0);
    partingPlaneMesh.position.set(
      partingLocal * scale,
      0.5 * (box.min.y + box.max.y) * scale,
      0.5 * (box.min.z + box.max.z) * scale
    );
  }

  partingPlaneMesh.scale.setScalar((maxSpan * 1.45) / 60);
  partingPlaneMesh.visible = state.viewport.showPartingPlane;

  draftMaterial.uniforms.uPullAxis.value.copy(pullVec);
  draftMaterial.uniforms.uPartingCoord.value = partingLocal;
}

function updateClippingPlane() {
  activeClipPlanes.length = 0;
  if (state.mode === 'viewer' && state.viewer.clipAxis !== 'off' && activeMesh) {
    const worldBox = new THREE.Box3().setFromObject(activeMesh);
    const f = state.viewer.clipFraction;

    if (state.viewer.clipAxis === 'z') {
      // STL Z maps to World Y
      const yCut = THREE.MathUtils.lerp(worldBox.min.y, worldBox.max.y, f);
      clipPlane.set(new THREE.Vector3(0, -1, 0), yCut);
    } else if (state.viewer.clipAxis === 'x') {
      const xCut = THREE.MathUtils.lerp(worldBox.min.x, worldBox.max.x, f);
      clipPlane.set(new THREE.Vector3(-1, 0, 0), xCut);
    } else if (state.viewer.clipAxis === 'y') {
      // STL Y maps to World -Z
      const zCut = THREE.MathUtils.lerp(worldBox.max.z, worldBox.min.z, f);
      clipPlane.set(new THREE.Vector3(0, 0, 1), -zCut);
    }
    activeClipPlanes.push(clipPlane);
  }

  if (activeMesh) {
    activeMesh.material.clippingPlanes = activeClipPlanes;
    activeMesh.material.needsUpdate = true;
  }
  if (viewerSprueMesh) {
    viewerSprueMesh.material.clippingPlanes = activeClipPlanes;
    viewerSprueMesh.material.needsUpdate = true;
  }
  if (wireframeOverlay) {
    wireframeOverlay.material.clippingPlanes = activeClipPlanes;
    wireframeOverlay.material.needsUpdate = true;
  }
}

function getActiveWorldBounds() {
  if (!activeMesh) return null;
  const worldBox = new THREE.Box3().setFromObject(activeMesh);
  if (viewerSprueMesh) {
    worldBox.expandByObject(viewerSprueMesh);
  }
  const sphere = worldBox.getBoundingSphere(new THREE.Sphere());
  const size = worldBox.getSize(new THREE.Vector3());
  const center = worldBox.getCenter(new THREE.Vector3());
  return { worldBox, sphere, size, center };
}

function applyCameraImmediate() {
  // Temporarily disable damping during programmatic snap so leftover touch velocity never drifts target off-center
  const wasDamping = controls.enableDamping;
  controls.enableDamping = false;
  controls.update();
  controls.enableDamping = wasDamping;
}

/**
 * Smoothly shifts OrbitControls target to the active model's exact geometric center WITHOUT changing
 * the user's current camera angle or zoom distance (used when switching between tabs or profiles!).
 */
function recenterCameraPreservingAngle() {
  const bounds = getActiveWorldBounds();
  if (!bounds) return;
  const target = bounds.center.clone();
  const offset = camera.position.clone().sub(controls.target);
  controls.target.copy(target);
  camera.position.copy(target).add(offset);
  applyCameraImmediate();
}

function fitCameraToActiveMesh(view = 'iso') {
  const bounds = getActiveWorldBounds();
  if (!bounds) return;

  const { sphere, size, center } = bounds;
  const isMobile = window.matchMedia('(max-width: 900px)').matches;
  const radius = Math.max(sphere.radius, 8);

  // FOV-aware distance framed to show the model dead-center with comfortable flask context around it
  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const hFovRad = 2 * Math.atan(Math.tan(vFovRad * 0.5) * Math.max(0.4, camera.aspect));
  const minHalfFov = Math.min(vFovRad, hFovRad) * 0.5;
  const padMult = isMobile ? 2.45 : 1.75;
  const dist = Math.max(24, (radius / Math.sin(minHalfFov)) * padMult);

  // Always lock OrbitControls target to the exact center of the model so zooming & orbiting stay centered
  const target = center.clone();
  controls.target.copy(target);

  if (view === 'top') {
    camera.position.set(target.x, target.y + dist, target.z + 0.01);
  } else if (view === 'front') {
    camera.position.set(target.x, target.y + Math.max(size.y, 8) * 0.12, target.z + dist);
  } else if (view === 'side') {
    camera.position.set(target.x + dist, target.y + Math.max(size.y, 8) * 0.12, target.z);
  } else {
    // Exact preferred front-left elevated perspective (~34° elevation, ~16° left azimuth) focused dead-center on model
    const dir = new THREE.Vector3(-0.23, 0.56, 0.80).normalize();
    camera.position.copy(target).addScaledVector(dir, dist);
  }
  applyCameraImmediate();
}

function zoomCameraByFactor(factor) {
  const bounds = getActiveWorldBounds();
  if (bounds) {
    // Keep zoom focal point locked cleanly onto the exact center of the model
    const offset = camera.position.clone().sub(controls.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
    offset.setLength(nextLen);
    controls.target.copy(bounds.center);
    camera.position.copy(bounds.center).add(offset);
    applyCameraImmediate();
    return;
  }
  const offset = camera.position.clone().sub(controls.target);
  const nextLen = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
  offset.setLength(nextLen);
  camera.position.copy(controls.target).add(offset);
  applyCameraImmediate();
}

// ---------------------------------------------------------------------------
// Ring Pattern Creator Logic
// ---------------------------------------------------------------------------
function getTargetInnerDiameterMm() {
  if (state.creator.useCustomDiameter) {
    return Math.max(10, Math.min(32, Number(state.creator.customDiameterMm) || 18.95));
  }
  return usSizeToDiameterMm(state.creator.usSize);
}

function getPrintedInnerDiameterMm() {
  const target = getTargetInnerDiameterMm();
  return target * shrinkageScaleFactor(state.creator.shrinkagePct);
}

function buildExportFilename() {
  const c = state.creator;
  const targetDiam = getTargetInnerDiameterMm();
  const usApprox = c.useCustomDiameter ? `${targetDiam.toFixed(2)}mm` : `US${c.usSize}`;
  const splitTags = {
    full: '',
    split_half: '-half',
    split_pair: '-splitpair',
    split_crown_shank: '-crown-shank',
    split_face_lr: '-split-face',
  };
  const splitTag = splitTags[c.patternMode] || '';
  const sprueTag = c.includeSprue
    ? `-sprue-${c.sprueStyle}${c.includeVents ? '-vents' : ''}`
    : '';
  const shrinkTag = c.shrinkagePct > 0 ? `-shrink${c.shrinkagePct.toFixed(1)}pct` : '';
  const cleanTxt = c.profile === 'signet' ? String(c.signetText || '').trim().replace(/[^a-zA-Z0-9]/g, '') : '';
  const textTag = cleanTxt ? `-${cleanTxt}` : '';
  const shapeTag = c.profile === 'signet' ? `-${c.signetShape}` : '';
  return `ring-${c.profile}${shapeTag}${textTag}-${usApprox}${shrinkTag}${splitTag}${sprueTag}.stl`;
}

function rebuildCreatorRing(fitCamera = false) {
  const c = state.creator;
  const targetDiam = getTargetInnerDiameterMm();
  const printedDiam = getPrintedInnerDiameterMm();
  const usDisplay = c.useCustomDiameter ? diameterMmToUsSize(targetDiam) : c.usSize;

  // Update size readouts
  els.usSizeReadout.textContent = `US ${formatUsSize(c.usSize)}`;
  els.convDiam.textContent = `${targetDiam.toFixed(2)} mm`;
  els.convEu.textContent = `${diameterMmToEuSize(targetDiam).toFixed(1)}`;
  els.convUk.textContent = diameterMmToUkSize(targetDiam);
  els.printedDiamBadge.textContent = `Print Ø ${printedDiam.toFixed(2)} mm`;
  els.shrinkageReadout.textContent = `${c.shrinkagePct.toFixed(1)}%`;

  // Update slider readouts
  els.bandWidthVal.textContent = `${c.bandWidthMm.toFixed(2)} mm`;
  const taperedBottomMm = computeBottomShankWidthMm(c.bandWidthMm, c.bottomTaperPct);
  els.bottomTaperVal.textContent =
    c.bottomTaperPct > 0
      ? `${c.bottomTaperPct.toFixed(0)}% (${taperedBottomMm.toFixed(2)} mm)`
      : `0% (${c.bandWidthMm.toFixed(2)} mm)`;
  els.wallThickVal.textContent = `${c.wallThicknessMm.toFixed(1)} mm`;
  els.thinWallWarn.classList.toggle('hidden', c.wallThicknessMm >= 1.5);
  els.comfortFitVal.textContent = `${c.comfortFitMm.toFixed(2)} mm`;
  els.edgeRoundVal.textContent = `${c.edgeRoundingMm.toFixed(2)} mm`;
  els.draftAngleVal.textContent = `${c.draftAngleDeg.toFixed(1)}°`;
  els.signetFaceWidthVal.textContent = `${c.signetFaceWidthMm.toFixed(1)} mm`;
  els.signetTopThickVal.textContent = `${c.signetTopThicknessMm.toFixed(1)} mm`;
  els.signetTextControls.classList.toggle('hidden', !String(c.signetText || '').trim());
  els.signetTextScaleVal.textContent = `${c.signetTextScalePct.toFixed(0)}%`;
  els.signetTextHeightVal.textContent = `${c.signetTextHeightMm.toFixed(2)} mm`;
  const spruePct = Math.round((c.sprueDiameterMm / taperedBottomMm) * 100);
  els.sprueDiamVal.textContent = `${c.sprueDiameterMm.toFixed(2)} mm (${spruePct}%)`;
  els.sprueLenVal.textContent = `${c.sprueLengthMm.toFixed(0)} mm`;

  els.signetOptions.classList.toggle('hidden', c.profile !== 'signet');
  els.sprueOptions.classList.toggle('hidden', !c.includeSprue);
  els.creatorSprueDesc.textContent = SPRUE_STYLE_NOTES[c.sprueStyle] || '';
  els.exportFilenamePreview.textContent = buildExportFilename();

  const splitHints = {
    full: '1-piece pattern pressed halfway into drag sand, then cope packed on top.',
    split_half: 'Single flat-backed half (Z = 0) — prints support-free on FDM. Print 2 copies for cope & drag.',
    split_pair: 'Both flat-backed side halves on Z = 0 — ready to slice & print with zero supports.',
    split_crown_shank:
      'Splits across 3 & 9 o’clock (Y = 0): entire Signet Face & raised letter stay intact facing straight UP on the Crown half!',
    split_face_lr:
      'Splits vertically across the face (12 & 6 o’clock, X = 0): Left & Right halves rest flat on their cut faces.',
  };
  els.splitModeHint.textContent = splitHints[c.patternMode] || splitHints.full;

  const isSplitMode = c.patternMode !== 'full';
  const effectiveOrient = isSplitMode ? 'flat' : c.printOrientation;
  for (const b of els.orientationGroup.querySelectorAll('.seg-btn')) {
    b.classList.toggle('active', b.dataset.orient === effectiveOrient);
    if (b.dataset.orient === 'upright') {
      b.disabled = isSplitMode;
    }
  }
  els.orientationHint.textContent = isSplitMode
    ? 'Split halves always lie flat on their cut faces (Z = 0) for crisp, support-free printing.'
    : effectiveOrient === 'upright'
      ? c.includeSprue
        ? 'Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).'
        : 'Ring stands upright on the bottom shank (Z = 0).'
      : 'Ring lies flat on the build plate (Z = 0).';

  // Rebuild geometry
  if (creatorGeometry) {
    creatorGeometry.dispose();
  }

  creatorGeometry = generateRingPatternGeometry({
    profile: c.profile,
    innerDiameterMm: targetDiam,
    shrinkagePct: c.shrinkagePct,
    bandWidthMm: c.bandWidthMm,
    bottomTaperPct: c.bottomTaperPct,
    wallThicknessMm: c.wallThicknessMm,
    comfortFitMm: c.comfortFitMm,
    edgeRoundingMm: c.edgeRoundingMm,
    draftAngleDeg: c.draftAngleDeg,
    signetFaceWidthMm: Math.max(c.signetFaceWidthMm, c.bandWidthMm + 1.0),
    signetTopThicknessMm: Math.max(c.signetTopThicknessMm, c.wallThicknessMm + 0.8),
    signetShape: c.signetShape,
    signetText: c.signetText,
    signetFont: c.signetFont,
    signetTextScalePct: c.signetTextScalePct,
    signetTextHeightMm: c.signetTextHeightMm,
    signetTextRotationDeg: c.signetTextRotationDeg,
    patternMode: c.patternMode,
    printOrientation: effectiveOrient,
    includeSprue: c.includeSprue,
    includeVents: c.includeVents,
    sprueStyle: c.sprueStyle,
    sprueDiameterMm: c.sprueDiameterMm,
    sprueLengthMm: c.sprueLengthMm,
  });

  if (state.mode === 'creator') {
    setPullAxisUI(!isSplitMode && effectiveOrient === 'upright' ? 'y' : 'z');
    updateDisplayMesh(fitCamera);
  }
}

// ---------------------------------------------------------------------------
// Pendant Pattern Creator Logic
// ---------------------------------------------------------------------------
function buildPendantFilename() {
  const p = state.pendant;
  const bailTag =
    p.bailStyle === 'none' ? '' : `-${p.bailStyle}${p.bailRotate90 ? '-rot90' : ''}`;
  const shrinkTag = p.shrinkagePct > 0 ? `-shrink${p.shrinkagePct.toFixed(1)}pct` : '';
  const sprueTag = p.includeSprue
    ? `-sprue-${p.sprueStyle}${p.includeVents ? '-vents' : ''}`
    : '';
  const letterTag =
    p.shape === 'letter'
      ? `-${(String(p.letterChar || 'A').trim().replace(/[^a-zA-Z0-9]/g, '') || 'A')}-${p.letterFont}`
      : `-${p.profile}`;
  const sizeTag =
    p.shape === 'letter'
      ? `${p.letterSizeMm.toFixed(0)}mm`
      : `${p.widthMm.toFixed(0)}x${p.heightMm.toFixed(0)}mm`;
  return `pendant-${p.shape}${letterTag}-${sizeTag}${bailTag}${shrinkTag}${sprueTag}.stl`;
}

function rebuildPendant(fitCamera = false) {
  const p = state.pendant;
  const isLetter = p.shape === 'letter';
  els.pendantLetterOptions.classList.toggle('hidden', !isLetter);
  els.pendantReliefSection.classList.toggle('hidden', isLetter);
  els.pendantBailCard.classList.toggle('mt-10', !isLetter);
  els.pendantLetterNudgeWrap.classList.toggle('hidden', !isLetter || p.letterBailLayout !== 'single');
  els.pendantLetterNudgeVal.textContent = `${p.letterBailOffsetPct > 0 ? '+' : ''}${p.letterBailOffsetPct}%`;

  els.pendantXyDimsWrap.classList.toggle('hidden', isLetter);
  els.pendantLetterScaleWrap.classList.toggle('hidden', !isLetter);
  els.pendantLetterScaleVal.textContent = `${p.letterSizeMm.toFixed(1)} mm`;
  els.pendantWidthVal.textContent = `${p.widthMm.toFixed(1)} mm`;
  els.pendantHeightVal.textContent = `${p.heightMm.toFixed(1)} mm`;
  els.pendantThickVal.textContent = `${p.thicknessMm.toFixed(1)} mm`;
  els.pendantThinWarn.classList.toggle('hidden', p.thicknessMm >= 2.0);
  els.pendantBevelVal.textContent = `${p.edgeBevelMm.toFixed(2)} mm`;
  els.pendantDraftVal.textContent = `${p.draftAngleDeg.toFixed(1)}°`;
  els.pendantBailHoleVal.textContent = `${p.bailHoleDiamMm.toFixed(1)} mm`;
  els.pendantBailSizeWrap.classList.toggle('hidden', p.bailStyle === 'none');
  els.pendantBailRotate90.checked = Boolean(p.bailRotate90);
  const isMultiPendantText = p.shape === 'letter' && String(p.letterChar || '').trim().length >= 2;
  els.pendantLetterWeldWrap.classList.toggle('hidden', !isMultiPendantText);
  els.pendantLetterWeldVal.textContent = `${p.letterWeldMm.toFixed(1)} mm`;
  els.pendantShrinkVal.textContent = `${p.shrinkagePct.toFixed(1)}%`;
  els.pendantSprueOptions.classList.toggle('hidden', !p.includeSprue);
  els.pendantSprueDiamVal.textContent = `${p.sprueDiameterMm.toFixed(2)} mm`;
  els.pendantSprueLenVal.textContent = `${p.sprueLengthMm.toFixed(0)} mm`;
  els.pendantFilenamePreview.textContent = buildPendantFilename();

  if (pendantGeometry) {
    pendantGeometry.dispose();
  }

  pendantGeometry = generatePendantPatternGeometry({
    shape: p.shape,
    letterChar: p.letterChar,
    letterFont: p.letterFont,
    letterWeldMm: p.letterWeldMm,
    letterBailLayout: p.letterBailLayout,
    letterBailOffsetPct: p.letterBailOffsetPct,
    profile: p.profile,
    bailStyle: p.bailStyle,
    bailHoleDiamMm: p.bailHoleDiamMm,
    bailRotate90: p.bailRotate90,
    widthMm: isLetter ? p.letterSizeMm : p.widthMm,
    heightMm: isLetter ? p.letterSizeMm : p.heightMm,
    thicknessMm: p.thicknessMm,
    edgeBevelMm: p.edgeBevelMm,
    draftAngleDeg: p.draftAngleDeg,
    shrinkagePct: p.shrinkagePct,
    includeSprue: p.includeSprue,
    includeVents: p.includeVents,
    sprueStyle: p.sprueStyle,
    sprueDiameterMm: p.sprueDiameterMm,
    sprueLengthMm: p.sprueLengthMm,
    printOrientation: p.printOrientation,
  });

  els.pendantBalanceNote.textContent = pendantGeometry.userData?.balanceInfo?.note || '';

  if (state.mode === 'pendant') {
    setPullAxisUI(p.includeSprue && p.printOrientation === 'upright' ? 'y' : 'z');
    updateDisplayMesh(fitCamera);
  }
}

// ---------------------------------------------------------------------------
// STL Viewer & Inspector Logic
// ---------------------------------------------------------------------------
let nextFileId = 1;

async function loadStlFiles(fileList) {
  const arr = Array.from(fileList).filter((f) => f.name.toLowerCase().endsWith('.stl'));
  if (!arr.length) return;

  for (const file of arr) {
    try {
      const buffer = await file.arrayBuffer();
      addStlBuffer(file.name, buffer, file.size);
    } catch (err) {
      console.error('Failed to parse STL:', file.name, err);
      alert(`Could not read "${file.name}": ${err.message}`);
    }
  }

  setMode('viewer');
}

function addStlBuffer(name, arrayBuffer, sizeBytes = arrayBuffer.byteLength) {
  const geometry = parseStlArrayBuffer(arrayBuffer);
  const boreInfo = detectRingBore(geometry, 'auto');
  const existingSprue = detectExistingSprue(geometry, boreInfo);
  const id = `stl-${nextFileId++}`;
  state.viewer.files.push({ id, name, geometry, sizeBytes, boreInfo, existingSprue });
  state.viewer.activeFileId = id;
  resetViewerAdjustments();
  clearCaliper();
  renderFileList();
}

function selectViewerFile(id) {
  state.viewer.activeFileId = id;
  resetViewerAdjustments();
  clearCaliper();
  renderFileList();
  if (state.mode === 'viewer') {
    updateDisplayMesh(true);
  }
}

function removeViewerFile(id) {
  const idx = state.viewer.files.findIndex((f) => f.id === id);
  if (idx === -1) return;
  state.viewer.files[idx].geometry.dispose();
  state.viewer.files.splice(idx, 1);

  if (state.viewer.activeFileId === id) {
    state.viewer.activeFileId = state.viewer.files[0]?.id || null;
    resetViewerAdjustments();
    clearCaliper();
  }
  renderFileList();
  if (state.mode === 'viewer') {
    updateDisplayMesh(true);
  }
}

function renderFileList() {
  const count = state.viewer.files.length;
  els.loadedCountBadge.textContent = String(count);
  els.loadedCountBadge.classList.toggle('hidden', count === 0);
  els.viewerExportBtn.disabled = !state.viewer.activeFileId;

  els.stlFileList.innerHTML = '';
  for (const item of state.viewer.files) {
    const li = document.createElement('li');
    li.className = `file-item${item.id === state.viewer.activeFileId ? ' active' : ''}`;

    const left = document.createElement('div');
    left.style.minWidth = '0';

    const nameEl = document.createElement('div');
    nameEl.className = 'file-item-name';
    nameEl.textContent = item.name;
    nameEl.title = item.name;

    const kb = Math.max(1, Math.round(item.sizeBytes / 1024));
    const metaEl = document.createElement('div');
    metaEl.className = 'file-item-meta';
    metaEl.textContent = `${kb.toLocaleString()} KB`;

    left.append(nameEl, metaEl);

    const rmBtn = document.createElement('button');
    rmBtn.type = 'button';
    rmBtn.className = 'file-remove-btn';
    rmBtn.title = 'Remove from list';
    rmBtn.textContent = '×';
    rmBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeViewerFile(item.id);
    });

    li.append(left, rmBtn);
    li.addEventListener('click', () => selectViewerFile(item.id));
    els.stlFileList.appendChild(li);
  }
}

function setPullAxisUI(axis) {
  state.viewport.pullAxis = axis;
  for (const b of els.pullAxisGroup.querySelectorAll('.seg-btn')) {
    b.classList.toggle('active', b.dataset.pull === axis);
  }
}

/**
 * Picks the cleanest sand-casting pull axis ('z' | 'y' | 'x') for an imported STL.
 * Prefers the detected ring bore axis (since rings always pull cleanly along their bore axis),
 * otherwise evaluates all 3 axes and selects the one with the lowest undercut percentage.
 */
function pickBestPullAxisForViewerFile(file) {
  if (!file) return 'z';
  if (file.boreInfo?.detected) {
    return file.boreInfo.boreAxis;
  }
  let bestAxis = 'z';
  let bestPct = Infinity;
  for (const ax of ['z', 'y', 'x']) {
    const res = auditMeshUndercuts(file.geometry, { pullAxis: ax, singleSided: false });
    if (res.undercutPct < bestPct) {
      bestPct = res.undercutPct;
      bestAxis = ax;
    }
  }
  return bestAxis;
}

function rotateActiveViewerFile(rotFn) {
  const f = getActiveViewerFile();
  if (!f) return;
  rotFn(f.geometry);
  f.geometry.computeBoundingBox();
  const b = f.geometry.boundingBox;
  const cx = 0.5 * (b.min.x + b.max.x);
  const cy = 0.5 * (b.min.y + b.max.y);
  f.geometry.translate(-cx, -cy, -b.min.z);
  f.geometry.computeBoundingBox();
  f.geometry.computeBoundingSphere();
  f.geometry.computeVertexNormals();

  // Re-detect bore, sprue, and cleanest pull axis in the new orientation
  f.boreInfo = detectRingBore(f.geometry, 'auto');
  f.existingSprue = detectExistingSprue(f.geometry, f.boreInfo);
  state.viewer.deform.forcedBoreAxis = 'auto';
  for (const btn of els.boreAxisGroup.querySelectorAll('.seg-btn')) {
    btn.classList.toggle('active', btn.dataset.baxis === 'auto');
  }
  setPullAxisUI(pickBestPullAxisForViewerFile(f));
  syncViewerSprueLock();
  clearCaliper();
  rebuildViewerWorkingGeometry();
  updateViewerAdjustReadouts();
  updateDisplayMesh(false);
}

function resetViewerAdjustments() {
  state.viewer.scaleFactor = 1.0;
  els.viewerScaleSlider.value = '100';

  const f = getActiveViewerFile();
  const d = state.viewer.deform;
  state.viewer.overrideSprueLock = false;
  els.viewerSprueOverride.checked = false;
  d.forcedBoreAxis = 'auto';
  d.sizeTouched = false;
  d.shrinkPct = 0.0;
  d.widthScalePct = 100;
  d.wallDeltaMm = 0.0;
  d.bottomTaperPct = 0;
  d.flipTopBottom = false;
  d.comfortFitMm = 0.0;
  d.draftDeg = 0.0;

  if (f) {
    f.boreInfo = detectRingBore(f.geometry, 'auto');
    f.existingSprue = detectExistingSprue(f.geometry, f.boreInfo);
    setPullAxisUI(pickBestPullAxisForViewerFile(f));
    const approxUs = clampUsSize(diameterMmToUsSize(f.boreInfo.innerDiameterMm));
    d.targetUsSize = approxUs;
    els.deformUsSize.value = String(approxUs);
  }

  for (const b of els.boreAxisGroup.querySelectorAll('.seg-btn')) {
    b.classList.toggle('active', b.dataset.baxis === 'auto');
  }
  els.deformShrinkPct.value = '0';
  els.deformWidthPct.value = '100';
  els.deformWallMm.value = '0';
  els.deformTaperPct.value = '0';
  els.deformFlipTop.checked = false;
  els.deformComfortMm.value = '0';
  els.deformDraftDeg.value = '0';

  syncViewerSprueLock();
  rebuildViewerWorkingGeometry();
  updateViewerAdjustReadouts();
}

function syncViewerSprueLock() {
  const f = getActiveViewerFile();
  const sp = f?.existingSprue;
  const detected = Boolean(sp?.detected);
  const locked = detected && !state.viewer.overrideSprueLock;

  els.viewerSprueDetectedBanner.classList.toggle('hidden', !detected);
  if (detected) {
    els.viewerSprueDetectedMsg.textContent = state.viewer.overrideSprueLock
      ? `${sp.reason} (manual override enabled).`
      : `${sp.reason} — adding an extra sprue is disabled.`;
  }

  els.viewerIncludeSprue.disabled = locked;
  els.viewerSprueToggleRow.classList.toggle('disabled', locked);

  if (locked) {
    state.viewer.includeSprue = false;
    els.viewerIncludeSprue.checked = false;
    els.viewerSprueOptions.classList.add('hidden');
  }
}

function clampUsSize(us) {
  const snapped = Math.round(us * 4) / 4;
  return Math.max(3, Math.min(15, snapped));
}

function updateViewerAdjustReadouts() {
  const pct = state.viewer.scaleFactor * 100;
  els.viewerScaleVal.textContent = `${pct.toFixed(1)}%`;

  const f = getActiveViewerFile();
  const d = state.viewer.deform;

  if (!f) {
    els.boreDetectedVal.textContent = '—';
    els.deformUsVal.textContent = '—';
  } else {
    const bi = f.boreInfo;
    const approxUs = diameterMmToUsSize(bi.innerDiameterMm);
    const axisLabel = bi.boreAxis.toUpperCase();
    els.boreDetectedVal.textContent = bi.detected
      ? `Ø ${bi.innerDiameterMm.toFixed(2)} mm · US ${formatUsSize(approxUs)} (${axisLabel})`
      : `No bore found (${axisLabel} fallback)`;
    els.boreDetectedVal.style.color = bi.detected ? 'var(--good)' : 'var(--warn)';

    const effDiam = getEffectiveTargetInnerDiamMm(bi);
    if (!d.sizeTouched && d.shrinkPct === 0) {
      els.deformUsVal.textContent = `Original (${bi.innerDiameterMm.toFixed(2)} mm)`;
    } else if (d.sizeTouched) {
      els.deformUsVal.textContent = `US ${formatUsSize(d.targetUsSize)} → Ø ${effDiam.toFixed(2)} mm`;
    } else {
      els.deformUsVal.textContent = `Ø ${effDiam.toFixed(2)} mm (+${d.shrinkPct.toFixed(1)}%)`;
    }
  }

  els.deformShrinkVal.textContent = `${d.shrinkPct.toFixed(1)}%`;
  els.deformWidthVal.textContent = `${d.widthScalePct.toFixed(0)}%`;
  const wallPrefix = d.wallDeltaMm > 0 ? '+' : '';
  els.deformWallVal.textContent = `${wallPrefix}${d.wallDeltaMm.toFixed(2)} mm`;
  els.deformTaperVal.textContent = `${d.bottomTaperPct.toFixed(0)}%`;
  els.deformComfortVal.textContent = `${d.comfortFitMm.toFixed(2)} mm`;
  els.deformDraftVal.textContent = `${d.draftDeg.toFixed(1)}°`;
}

// ---------------------------------------------------------------------------
// 2-Point Caliper Tool
// ---------------------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();
let pointerDownPos = null;

function setCaliperActive(active) {
  state.viewer.caliperActive = active;
  els.caliperToggleBtn.textContent = active ? 'Disable Caliper' : 'Enable Caliper';
  els.caliperToggleBtn.classList.toggle('btn-primary', active);
  els.caliperToggleBtn.classList.toggle('btn-secondary', !active);
  els.caliperBanner.classList.toggle('hidden', !active);
  els.viewport.style.cursor = active ? 'crosshair' : 'default';
}

function clearCaliper() {
  state.viewer.caliperPoints = [];
  state.viewer.lastCaliperMm = null;
  while (caliperGroup.children.length) {
    const child = caliperGroup.children.pop();
    child.geometry?.dispose();
    child.material?.dispose();
  }
  els.caliperResult.classList.add('hidden');
}

function addCaliperPoint(worldPoint) {
  if (state.viewer.caliperPoints.length >= 2) {
    clearCaliper();
  }
  state.viewer.caliperPoints.push(worldPoint.clone());

  const dotGeo = new THREE.SphereGeometry(0.45, 16, 16);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xffc857, depthTest: false });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  dot.position.copy(worldPoint);
  dot.renderOrder = 999;
  caliperGroup.add(dot);

  if (state.viewer.caliperPoints.length === 2) {
    const [p1, p2] = state.viewer.caliperPoints;
    const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xffc857, depthTest: false });
    const line = new THREE.Line(lineGeo, lineMat);
    line.renderOrder = 998;
    caliperGroup.add(line);

    const distMm = p1.distanceTo(p2);
    state.viewer.lastCaliperMm = distMm;
    els.caliperDistMm.textContent = `${distMm.toFixed(2)} mm`;

    if (distMm >= 12.5 && distMm <= 26.0) {
      const approxUs = diameterMmToUsSize(distMm);
      els.caliperUsSize.textContent = `US ${formatUsSize(approxUs)}`;
    } else {
      els.caliperUsSize.textContent = 'n/a';
    }
    els.caliperResult.classList.remove('hidden');
  }
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (!state.viewer.caliperActive || !activeMesh || !pointerDownPos) return;
  const move = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (move > 4) return; // user was orbiting

  const rect = renderer.domElement.getBoundingClientRect();
  pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);
  const hits = raycaster.intersectObject(activeMesh, false);
  if (hits.length > 0) {
    addCaliperPoint(hits[0].point);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.viewer.caliperActive) {
    setCaliperActive(false);
  }
});

// ---------------------------------------------------------------------------
// Metrics, Weight Calculator & Foundry Checklist
// ---------------------------------------------------------------------------
function updateMetricsUI(geometry, scale) {
  if (!geometry) {
    els.activeSourceBadge.textContent = 'Empty';
    els.statX.textContent = '—';
    els.statY.textContent = '—';
    els.statZ.textContent = '—';
    els.statVol.textContent = '—';
    els.statTris.textContent = '—';
    els.statNormals.textContent = '—';
    els.weightTbody.innerHTML = '';
    els.foundryChecklist.innerHTML =
      '<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';
    return;
  }

  const stats = analyzeGeometry(geometry, scale);

  const activeSourceName =
    state.mode === 'creator'
      ? 'Ring Creator'
      : state.mode === 'pendant'
        ? 'Pendant Creator'
        : state.viewer.files.find((f) => f.id === state.viewer.activeFileId)?.name || 'STL';
  els.activeSourceBadge.textContent = activeSourceName;
  els.activeSourceBadge.title = activeSourceName;

  els.statX.textContent = `${stats.sizeX.toFixed(2)} mm`;
  els.statY.textContent = `${stats.sizeY.toFixed(2)} mm`;
  els.statZ.textContent = `${stats.sizeZ.toFixed(2)} mm`;
  els.statVol.textContent = `${stats.volumeCm3.toFixed(3)} cm³`;
  els.statTris.textContent = stats.triangleCount.toLocaleString();
  els.statNormals.textContent = stats.invertedNormals ? 'Check normals' : 'Outward ✓';
  els.statNormals.style.color = stats.invertedNormals ? 'var(--warn)' : 'var(--good)';

  // Flask Fit Check (supports Rectangular or Round Delft-clay flask!)
  const margin = state.flask.safeMarginMm;
  const isRoundFlask = state.flask.shape === 'round';
  const flaskLenMm = Math.max(25, (Number(state.flask.lengthIn) || 4.25) * 25.4);
  const flaskWidMm = Math.max(25, (Number(state.flask.widthIn) || 2.75) * 25.4);
  const flaskDiamMm = Math.max(25, (Number(state.flask.diameterIn) || 2.5) * 25.4);
  const flaskLong = Math.max(flaskLenMm, flaskWidMm);
  const flaskShort = Math.min(flaskLenMm, flaskWidMm);

  // When pressing into a horizontal flask, the pattern lays across its two largest spans
  const sortedDims = [stats.sizeX, stats.sizeY, stats.sizeZ].sort((a, b) => b - a);
  const patLong = sortedDims[0];
  const patShort = sortedDims[1];

  // For a round flask, compute exact 2D bounding-circle diameter across the two largest pattern axes
  let patCircleDiam = patLong;
  if (isRoundFlask) {
    geometry.computeBoundingBox();
    const bb = geometry.boundingBox;
    const axisSpans = [
      { idx: 0, span: bb.max.x - bb.min.x, mid: 0.5 * (bb.min.x + bb.max.x) },
      { idx: 1, span: bb.max.y - bb.min.y, mid: 0.5 * (bb.min.y + bb.max.y) },
      { idx: 2, span: bb.max.z - bb.min.z, mid: 0.5 * (bb.min.z + bb.max.z) },
    ].sort((a, b) => b.span - a.span);
    const a0 = axisSpans[0];
    const a1 = axisSpans[1];
    const pos = geometry.getAttribute('position');
    let maxR2 = 0;
    for (let i = 0; i < pos.count; i++) {
      const du = (pos.array[i * 3 + a0.idx] - a0.mid) * scale;
      const dv = (pos.array[i * 3 + a1.idx] - a1.mid) * scale;
      const r2 = du * du + dv * dv;
      if (r2 > maxR2) maxR2 = r2;
    }
    patCircleDiam = 2 * Math.sqrt(maxR2);
  }

  const fitsInsideWall = isRoundFlask
    ? patCircleDiam <= flaskDiamMm
    : patLong <= flaskLong && patShort <= flaskShort;
  const fitsSafeMargin = isRoundFlask
    ? patCircleDiam <= Math.max(0, flaskDiamMm - margin * 2)
    : patLong <= flaskLong - margin * 2 && patShort <= flaskShort - margin * 2;

  els.flaskFitBadge.classList.remove('good-pill', 'warn-pill', 'bad-pill');
  if (fitsSafeMargin) {
    els.flaskFitBadge.textContent = 'Safe Fit ✓';
    els.flaskFitBadge.classList.add('good-pill');
  } else if (fitsInsideWall) {
    els.flaskFitBadge.textContent = 'Tight Wall';
    els.flaskFitBadge.classList.add('warn-pill');
  } else {
    els.flaskFitBadge.textContent = 'Too Large!';
    els.flaskFitBadge.classList.add('bad-pill');
  }

  // Separate pure finished cast piece volume (excluding shrinkage oversize & sprues)
  // from attached sprue/vent volume so Metal Weight never double-counts the sprue!
  let pieceVolCm3;
  let sprueVolCm3 = 0;
  if (typeof geometry.userData?.pieceVolumeCm3 === 'number') {
    pieceVolCm3 = geometry.userData.pieceVolumeCm3;
    sprueVolCm3 = geometry.userData.sprueVolumeCm3 || 0;
  } else {
    // STL Inspector: imported mesh is separate from viewerSprueGeometry
    pieceVolCm3 = stats.volumeCm3;
    if (state.mode === 'viewer' && state.viewer.scaleMode === 'deform' && state.viewer.deform.shrinkPct > 0) {
      const sm = shrinkageScaleFactor(state.viewer.deform.shrinkPct);
      pieceVolCm3 = stats.volumeCm3 / sm;
    }
    if (state.mode === 'viewer' && viewerSprueGeometry) {
      sprueVolCm3 = computeGeometryVolumeCm3(viewerSprueGeometry);
    }
  }

  if (els.weightPieceCol) {
    els.weightPieceCol.textContent =
      state.mode === 'pendant' ? 'Pendant (g)' : state.mode === 'creator' ? 'Ring (g)' : 'Piece (g)';
  }
  if (els.weightNote) {
    if (sprueVolCm3 > 0) {
      els.weightNote.innerHTML =
        'Piece weight excludes sprue &amp; shrinkage. Melt includes your attached sprue + <strong>20%</strong> button head.';
    } else {
      els.weightNote.innerHTML =
        'Finished cast piece weight (excludes shrinkage). Melt adds <strong>+40%</strong> for sprue &amp; button head.';
    }
  }

  const activeAlloyId =
    state.mode === 'pendant' ? state.pendant.alloyId : state.mode === 'creator' ? state.creator.alloyId : null;

  els.weightTbody.innerHTML = '';
  for (const alloy of WEIGHT_ALLOYS) {
    const pieceG = pieceVolCm3 * alloy.densityGcm3;
    const meltG =
      sprueVolCm3 > 0
        ? (pieceVolCm3 + sprueVolCm3) * alloy.densityGcm3 + pieceG * 0.2
        : pieceG * 1.4;
    const tr = document.createElement('tr');
    if (activeAlloyId && activeAlloyId === alloy.id) {
      tr.className = 'highlight';
    }
    tr.innerHTML = `
      <td>${alloy.shortName}</td>
      <td class="num">${pieceG.toFixed(1)} g</td>
      <td class="num">${meltG.toFixed(1)} g</td>
    `;
    els.weightTbody.appendChild(tr);
  }

  // Dynamic Sand-Casting Checklist (including live Undercut Audit + Flask Fit!)
  const checks = [];

  // 1. Live Undercut Audit along active mold pull axis
  let auditAxis = state.viewport.pullAxis;
  let auditSingleSided = false;
  if (state.mode === 'creator') {
    auditAxis = state.creator.patternMode === 'full' && state.creator.printOrientation === 'upright' ? 'y' : 'z';
    auditSingleSided = state.creator.patternMode !== 'full';
  } else if (state.mode === 'pendant') {
    auditAxis = state.pendant.includeSprue && state.pendant.printOrientation === 'upright' ? 'y' : 'z';
    auditSingleSided =
      (state.pendant.shape === 'letter' || state.pendant.profile !== 'double_sided') &&
      auditAxis === 'z';
  }
  const undercut = auditMeshUndercuts(geometry, { pullAxis: auditAxis, singleSided: auditSingleSided });
  if (undercut.cleanRelease) {
    checks.push({
      cls: 'ok',
      text: `Undercut audit: ${undercut.undercutPct.toFixed(1)}% along ${auditAxis.toUpperCase()} — clean sand pull ✓`,
    });
  } else {
    // Also check if another pull axis is cleaner and hint the user directly
    let altHint = '';
    if (state.mode === 'viewer') {
      let bestAltAx = auditAxis;
      let bestAltPct = undercut.undercutPct;
      for (const ax of ['z', 'y', 'x']) {
        if (ax === auditAxis) continue;
        const alt = auditMeshUndercuts(geometry, { pullAxis: ax, singleSided: false });
        if (alt.undercutPct < bestAltPct - 1.0) {
          bestAltPct = alt.undercutPct;
          bestAltAx = ax;
        }
      }
      if (bestAltAx !== auditAxis) {
        altHint = ` (${bestAltAx.toUpperCase()} axis is cleaner at ${bestAltPct.toFixed(1)}%)`;
      }
    }
    checks.push({
      cls: 'warn',
      text: `Undercut audit: ${undercut.undercutPct.toFixed(1)}% overhang along ${auditAxis.toUpperCase()}${altHint} — inspect with “Draft Check” or rotate pull axis.`,
    });
  }

  // 2. Flask Fit Check
  if (isRoundFlask) {
    if (!fitsInsideWall) {
      checks.push({
        cls: 'warn',
        text: `Pattern span (Ø ${patCircleDiam.toFixed(1)} mm) exceeds your ${state.flask.diameterIn}" round flask interior (Ø ${flaskDiamMm.toFixed(1)} mm).`,
      });
    } else if (!fitsSafeMargin) {
      checks.push({
        cls: 'warn',
        text: `Fits inside your ${state.flask.diameterIn}" round flask (Ø ${flaskDiamMm.toFixed(1)} mm), but leaves < ${margin} mm of packed sand clearance near the wall.`,
      });
    } else {
      checks.push({
        cls: 'ok',
        text: `Fits inside your ${state.flask.diameterIn}" round flask (Ø ${flaskDiamMm.toFixed(1)} mm) with ≥ ${margin} mm safe sand wall clearance.`,
      });
    }
  } else if (!fitsInsideWall) {
    checks.push({
      cls: 'warn',
      text: `Pattern footprint (${patLong.toFixed(1)} × ${patShort.toFixed(1)} mm) exceeds your ${state.flask.lengthIn}" × ${state.flask.widthIn}" flask interior (${flaskLong.toFixed(1)} × ${flaskShort.toFixed(1)} mm).`,
    });
  } else if (!fitsSafeMargin) {
    checks.push({
      cls: 'warn',
      text: `Fits inside ${state.flask.lengthIn}" × ${state.flask.widthIn}" flask, but leaves < ${margin} mm of packed sand clearance near the wall.`,
    });
  } else {
    checks.push({
      cls: 'ok',
      text: `Fits inside your ${state.flask.lengthIn}" × ${state.flask.widthIn}" flask with ≥ ${margin} mm safe sand wall clearance.`,
    });
  }

  if (state.mode === 'creator') {
    const c = state.creator;
    if (c.wallThicknessMm < 1.5) {
      checks.push({
        cls: 'warn',
        text: `Wall thickness (${c.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`,
      });
    } else {
      checks.push({
        cls: 'ok',
        text: `Wall thickness (${c.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`,
      });
    }

    if (c.draftAngleDeg >= 1.5) {
      checks.push({
        cls: 'ok',
        text: `Draft taper (${c.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`,
      });
    } else {
      checks.push({
        cls: 'warn',
        text: `Draft taper is ${c.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`,
      });
    }

    if (c.patternMode === 'full') {
      checks.push({
        cls: 'tip',
        text: 'Using an FDM printer? Try “Split Pair ×2” (flat halves) or “Split Crown / Shank” (intact Signet face facing straight up) to print without supports.',
      });
    } else if (c.patternMode === 'split_crown_shank') {
      checks.push({
        cls: 'ok',
        text: 'Crown / Shank split (Y = 0) keeps the Signet face & raised lettering intact facing straight up (+Z). For sand casting, pack a cylindrical finger-hole core/dowel or glue both flat-printed halves into a master pattern.',
      });
    } else if (c.patternMode === 'split_face_lr') {
      checks.push({
        cls: 'ok',
        text: 'Split Across Face (L / R ×2, X = 0) lays both cut faces flush on Z = 0 for support-free printing. Use a cylindrical sand core/dowel for the inner finger arch or glue the halves before ramming.',
      });
    } else {
      checks.push({
        cls: 'ok',
        text: 'Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line.',
      });
    }

    if (c.shrinkagePct > 0) {
      checks.push({
        cls: 'ok',
        text: `Oversized +${c.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`,
      });
    } else {
      checks.push({
        cls: 'tip',
        text: 'Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling.',
      });
    }
  } else if (state.mode === 'pendant') {
    const p = state.pendant;
    if (p.shape === 'letter' && pendantGeometry?.userData?.balanceInfo?.note) {
      checks.push({
        cls: 'ok',
        text: pendantGeometry.userData.balanceInfo.note,
      });
    }
    if (p.thicknessMm < 2.0) {
      checks.push({
        cls: 'warn',
        text: `Thickness (${p.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`,
      });
    } else {
      checks.push({
        cls: 'ok',
        text: `Thickness (${p.thicknessMm.toFixed(1)} mm) & ${p.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`,
      });
    }
    if (p.shape !== 'letter' && p.profile === 'double_sided') {
      checks.push({
        cls: 'tip',
        text: 'Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope.',
      });
    } else {
      checks.push({
        cls: 'ok',
        text: 'Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression.',
      });
    }
    if (p.bailStyle === 'solid_tab') {
      checks.push({
        cls: 'ok',
        text: p.bailRotate90
          ? '90° Rotated Solid Bail Tab avoids fragile horizontal sand cores — drill sideways for a direct chain pass-through after casting.'
          : 'Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting.',
      });
    } else if (p.bailStyle === 'drilled_tab' && p.bailRotate90) {
      checks.push({
        cls: 'warn',
        text: '90° Rotated Open Bail Hole runs horizontally (chain-through-side): great for lost-wax/resin casting, but creates an undercut hole in 2-part sand — switch to Solid Bail Tab and drill after casting for Delft clay.',
      });
    }
  } else {
    const activeFile = getActiveViewerFile();
    if (activeFile?.existingSprue?.detected) {
      checks.push({
        cls: 'ok',
        text: `Existing pouring sprue detected (${activeFile.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`,
      });
    }
    if (state.viewer.includeSprue) {
      const styleLabel = els.viewerSprueStyle.selectedOptions[0]?.textContent || state.viewer.sprueStyle;
      checks.push({
        cls: 'ok',
        text: `${styleLabel} (${state.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${state.viewer.sprueLengthMm.toFixed(0)} mm long${state.viewer.includeVents ? ' + 2 air vents' : ''}) attached on ${state.viewer.sprueSide.toUpperCase()} side and included in STL export.`,
      });
    }
    checks.push({
      cls: 'tip',
      text: 'Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand.',
    });
    checks.push({
      cls: 'tip',
      text: 'Tip: Use Cross-Section Slicer (Inspection Tools → Z/Y/X) to slice the STL open and confirm it is solid inside — some jeweler files have hollowed-out backs or thin walls (< 1.5 mm) made for lost-wax casting.',
    });
    if (Math.max(stats.sizeX, stats.sizeY, stats.sizeZ) > 90) {
      checks.push({
        cls: 'warn',
        text: 'Model exceeds 90 mm — check if it was exported in inches/meters or verify scale before slicing.',
      });
    } else if (Math.max(stats.sizeX, stats.sizeY, stats.sizeZ) < 5) {
      checks.push({
        cls: 'warn',
        text: 'Model is smaller than 5 mm — it may have been exported in cm or inches (try 2540% for inches → mm).',
      });
    } else {
      checks.push({
        cls: 'ok',
        text: `Dimensions (${stats.sizeX.toFixed(1)} × ${stats.sizeY.toFixed(1)} × ${stats.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`,
      });
    }
  }

  els.foundryChecklist.innerHTML = checks
    .map((item) => `<li class="${item.cls}">${item.text}</li>`)
    .join('');
}

// ---------------------------------------------------------------------------
// Mode Switching & Export
// ---------------------------------------------------------------------------
function setMode(mode) {
  state.mode = mode;
  const isCreator = mode === 'creator';
  const isPendant = mode === 'pendant';
  const isViewer = mode === 'viewer';

  els.tabCreator.classList.toggle('active', isCreator);
  els.tabPendant.classList.toggle('active', isPendant);
  els.tabViewer.classList.toggle('active', isViewer);
  els.tabCreator.setAttribute('aria-selected', String(isCreator));
  els.tabPendant.setAttribute('aria-selected', String(isPendant));
  els.tabViewer.setAttribute('aria-selected', String(isViewer));

  els.panelCreator.classList.toggle('hidden', !isCreator);
  els.panelPendant.classList.toggle('hidden', !isPendant);
  els.panelViewer.classList.toggle('hidden', !isViewer);

  if (!isViewer && state.viewer.caliperActive) {
    setCaliperActive(false);
  }
  clearCaliper();

  if (isPendant && !pendantGeometry) {
    rebuildPendant(false);
  }

  els.headerExportBtn.textContent = isCreator
    ? 'Export Ring STL'
    : isPendant
      ? 'Export Pendant STL'
      : 'Export STL';
  els.headerExportBtn.disabled = isViewer && !state.viewer.activeFileId;

  // Sync pull axis cleanly when switching modes so Draft Check & Undercut Audit match orientation
  if (isViewer) {
    const f = getActiveViewerFile();
    if (f) setPullAxisUI(pickBestPullAxisForViewerFile(f));
  } else if (isCreator) {
    setPullAxisUI(state.creator.patternMode === 'full' && state.creator.printOrientation === 'upright' ? 'y' : 'z');
  } else if (isPendant) {
    setPullAxisUI(state.pendant.includeSprue && state.pendant.printOrientation === 'upright' ? 'y' : 'z');
  }

  // Preserve the user's current viewing angle & zoom when switching between tabs!
  updateDisplayMesh(false);
}

function activeModelHasSprue() {
  if (state.mode === 'creator') return Boolean(state.creator.includeSprue);
  if (state.mode === 'pendant') return Boolean(state.pendant.includeSprue);
  const f = getActiveViewerFile();
  return Boolean(state.viewer.includeSprue || f?.existingSprue?.detected);
}

function closeNoSprueModal() {
  els.noSprueModal.classList.add('hidden');
}

let isExportingStl = false;

async function buildFusedStlBuffer(geometry, { scale = 1.0, headerText } = {}) {
  const unionRes = await booleanUnionGeometry(geometry, { scale });
  try {
    const exportScale = unionRes.fused ? 1.0 : scale;
    return exportGeometryToBinaryStl(unionRes.geometry, {
      scale: exportScale,
      headerText,
    });
  } finally {
    if (unionRes.fused && unionRes.geometry && unionRes.geometry !== geometry) {
      unionRes.geometry.dispose();
    }
  }
}

async function exportActiveStl(bypassSprueAlert = false) {
  if (isExportingStl) return;
  const { geometry, scale } = getActiveGeometryAndScale();
  if (!geometry) return;

  if (!bypassSprueAlert && !activeModelHasSprue()) {
    els.noSprueModal.classList.remove('hidden');
    return;
  }

  isExportingStl = true;
  try {
    if (state.mode === 'creator') {
      const filename = buildExportFilename();
      const buf = await buildFusedStlBuffer(geometry, {
        scale: 1.0,
        headerText: `Ring Foundry Studio ${APP_STL_VERSION} | ${filename}`,
      });
      triggerBinaryDownload(buf, filename);
    } else if (state.mode === 'pendant') {
      const filename = buildPendantFilename();
      const buf = await buildFusedStlBuffer(geometry, {
        scale: 1.0,
        headerText: `Ring Foundry Studio ${APP_STL_VERSION} | ${filename}`,
      });
      triggerBinaryDownload(buf, filename);
    } else {
      const f = getActiveViewerFile();
      const baseName = (f?.name || 'model.stl').replace(/\.stl$/i, '');
      let modTag = '';
      if (state.viewer.scaleMode === 'percent') {
        if (Math.abs(scale - 1) > 0.0005) modTag += `-scale${(scale * 100).toFixed(1)}pct`;
      } else {
        const d = state.viewer.deform;
        if (d.sizeTouched) modTag += `-US${d.targetUsSize}`;
        if (d.shrinkPct > 0) modTag += `-shrink${d.shrinkPct.toFixed(1)}pct`;
        if (d.widthScalePct !== 100) modTag += `-w${d.widthScalePct}pct`;
        if (Math.abs(d.wallDeltaMm) > 0.01) modTag += `-wall${d.wallDeltaMm > 0 ? '+' : ''}${d.wallDeltaMm.toFixed(2)}`;
        if (d.bottomTaperPct > 0) modTag += `-taper${d.bottomTaperPct}pct`;
        if (d.draftDeg > 0) modTag += `-draft${d.draftDeg}deg`;
      }
      const sprueTag = state.viewer.includeSprue
        ? `-sprue-${state.viewer.sprueStyle}${state.viewer.includeVents ? '-vents' : ''}`
        : '';
      const filename = `${baseName}${modTag}${sprueTag}.stl`;

      if (state.viewer.includeSprue && viewerSprueGeometry) {
        const scaledClone = geometry.clone();
        scaledClone.scale(scale, scale, scale);
        const combined = mergeGeometries([scaledClone, viewerSprueGeometry]);
        if (state.viewer.standOnSprueBase) {
          combined.applyQuaternion(getSprueBaseQuaternion(state.viewer.sprueSide));
        }
        combined.computeBoundingBox();
        const cx = 0.5 * (combined.boundingBox.min.x + combined.boundingBox.max.x);
        const cy = 0.5 * (combined.boundingBox.min.y + combined.boundingBox.max.y);
        combined.translate(-cx, -cy, -combined.boundingBox.min.z);

        const buf = await buildFusedStlBuffer(combined, {
          scale: 1.0,
          headerText: `Ring Foundry Studio ${APP_STL_VERSION} | ${filename}`,
        });
        scaledClone.dispose();
        combined.dispose();
        triggerBinaryDownload(buf, filename);
      } else {
        const buf = await buildFusedStlBuffer(geometry, {
          scale,
          headerText: `Ring Foundry Studio ${APP_STL_VERSION} | ${filename}`,
        });
        triggerBinaryDownload(buf, filename);
      }
    }
  } finally {
    isExportingStl = false;
  }
}

// ---------------------------------------------------------------------------
// Mobile Touch-Safe Sliders (Scroll-Intent Lock + Fine-Nudge - / + Steppers)
// ---------------------------------------------------------------------------
function initMobileRangeGuards() {
  const touchState = new WeakMap();

  const nudgeSlider = (slider, dir) => {
    if (slider.disabled) return;
    const stepAttr = slider.step && slider.step !== 'any' ? slider.step : '1';
    const step = parseFloat(stepAttr) || 1;
    const min = slider.min !== '' ? parseFloat(slider.min) : -Infinity;
    const max = slider.max !== '' ? parseFloat(slider.max) : Infinity;
    const current = parseFloat(slider.value);
    if (!Number.isFinite(current)) return;

    const decimals = (stepAttr.split('.')[1] || '').length;
    const next = Math.min(max, Math.max(min, current + dir * step));
    const formatted = decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next);

    if (formatted !== current) {
      touchState.delete(slider);
      slider.value = String(formatted);
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  // Wrap every range slider with compact mobile-only - / + fine-nudge buttons
  document.querySelectorAll('input[type="range"]').forEach((slider) => {
    if (slider.parentElement?.classList.contains('range-touch-wrap')) return;
    const labelEl = slider.id ? document.querySelector(`label[for="${CSS.escape(slider.id)}"]`) : null;
    const labelText = labelEl ? labelEl.textContent.trim() : 'value';

    const wrap = document.createElement('div');
    wrap.className = 'range-touch-wrap';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'range-step-btn';
    decBtn.textContent = '−';
    decBtn.setAttribute('aria-label', `Decrease ${labelText}`);
    decBtn.addEventListener('click', () => nudgeSlider(slider, -1));

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'range-step-btn';
    incBtn.textContent = '+';
    incBtn.setAttribute('aria-label', `Increase ${labelText}`);
    incBtn.addEventListener('click', () => nudgeSlider(slider, 1));

    slider.parentNode.insertBefore(wrap, slider);
    wrap.appendChild(decBtn);
    wrap.appendChild(slider);
    wrap.appendChild(incBtn);
  });

  // Scroll-intent lock: even if a touch lands directly on the slider thumb,
  // suppress accidental value jumps during vertical scrolling or stray brushes.
  const isRange = (el) => el instanceof HTMLInputElement && el.type === 'range';

  document.addEventListener(
    'touchstart',
    (e) => {
      if (!isRange(e.target) || e.touches.length !== 1) return;
      const t = e.touches[0];
      touchState.set(e.target, {
        startX: t.clientX,
        startY: t.clientY,
        startVal: e.target.value,
        mode: 'pending',
        active: true,
      });
    },
    { capture: true, passive: true }
  );

  document.addEventListener(
    'touchmove',
    (e) => {
      if (!isRange(e.target) || e.touches.length !== 1) return;
      const st = touchState.get(e.target);
      if (!st || !st.active || st.mode !== 'pending') return;
      const t = e.touches[0];
      const dx = Math.abs(t.clientX - st.startX);
      const dy = Math.abs(t.clientY - st.startY);

      if (dy >= 6 && dy >= dx * 1.1) {
        st.mode = 'scrolling';
        e.target.value = st.startVal;
      } else if (dx >= 7 && dx > dy * 1.25) {
        st.mode = 'sliding';
      }
    },
    { capture: true, passive: true }
  );

  document.addEventListener(
    'input',
    (e) => {
      if (!isRange(e.target)) return;
      const st = touchState.get(e.target);
      if (st && st.active && st.mode !== 'sliding') {
        e.target.value = st.startVal;
        e.stopImmediatePropagation();
      }
    },
    { capture: true }
  );

  document.addEventListener(
    'change',
    (e) => {
      if (!isRange(e.target)) return;
      const st = touchState.get(e.target);
      if (st && st.mode !== 'sliding') {
        e.target.value = st.startVal;
        e.stopImmediatePropagation();
      }
    },
    { capture: true }
  );

  const endTouch = (e) => {
    if (!isRange(e.target)) return;
    const slider = e.target;
    const st = touchState.get(slider);
    if (!st) return;
    if (st.mode !== 'sliding') {
      slider.value = st.startVal;
    }
    st.active = false;
    setTimeout(() => {
      if (touchState.get(slider) === st) {
        touchState.delete(slider);
      }
    }, 80);
  };

  document.addEventListener('touchend', endTouch, { capture: true, passive: true });
  document.addEventListener('touchcancel', endTouch, { capture: true, passive: true });
}

// ---------------------------------------------------------------------------
// UI Initialization & Event Binding
// ---------------------------------------------------------------------------
function initVersionDisplay() {
  const badge = $('app-version-badge');
  const devVer = $('dev-banner-version');
  const detailParts = [APP_VERSION_TAG];
  if (APP_COMMIT) detailParts.push(`commit ${APP_COMMIT}`);
  if (APP_BUILD_DATE) detailParts.push(`built ${APP_BUILD_DATE}`);
  const tooltip = `Ring Foundry Studio ${detailParts.join(' • ')}`;

  if (badge) {
    badge.textContent = APP_VERSION_TAG;
    badge.title = tooltip;
  }
  if (devVer) {
    devVer.textContent = APP_COMMIT ? `${APP_VERSION_TAG} · ${APP_COMMIT}` : APP_VERSION_TAG;
    devVer.title = tooltip;
  }
}

function initUi() {
  initVersionDisplay();
  initMobileRangeGuards();

  // Sync all DOM inputs from fresh JS state on boot (prevents browser F5 refresh from leaving stale checked boxes)
  els.customDiamToggle.checked = state.creator.useCustomDiameter;
  els.usSizeSlider.value = String(state.creator.usSize);
  els.shrinkageSlider.value = String(state.creator.shrinkagePct);
  els.bandWidth.value = String(state.creator.bandWidthMm);
  els.bottomTaper.value = String(state.creator.bottomTaperPct);
  els.wallThick.value = String(state.creator.wallThicknessMm);
  els.comfortFit.value = String(state.creator.comfortFitMm);
  els.edgeRound.value = String(state.creator.edgeRoundingMm);
  els.draftAngle.value = String(state.creator.draftAngleDeg);
  els.signetFaceWidth.value = String(state.creator.signetFaceWidthMm);
  els.signetTopThick.value = String(state.creator.signetTopThicknessMm);
  els.signetTextInput.value = state.creator.signetText;
  els.signetTextScale.value = String(state.creator.signetTextScalePct);
  els.signetTextHeight.value = String(state.creator.signetTextHeightMm);
  els.includeSprue.checked = state.creator.includeSprue;
  els.includeVents.checked = state.creator.includeVents;
  els.creatorSprueStyle.value = state.creator.sprueStyle;
  if (els.sprueAutoDiam) els.sprueAutoDiam.checked = state.creator.autoSprueDiameter;
  els.sprueDiam.value = String(state.creator.sprueDiameterMm);
  els.sprueLen.value = String(state.creator.sprueLengthMm);

  const syncAutoRingSprueDiameter = () => {
    if (!state.creator.autoSprueDiameter) return;
    const autoDiam = computeAutoRingSprueDiameterMm(
      state.creator.bandWidthMm,
      state.creator.bottomTaperPct
    );
    state.creator.sprueDiameterMm = autoDiam;
    els.sprueDiam.value = String(autoDiam);
  };

  els.pendantLetterInput.value = state.pendant.letterChar;
  els.pendantLetterWeld.value = String(state.pendant.letterWeldMm);
  els.pendantLetterNudge.value = String(state.pendant.letterBailOffsetPct);
  els.pendantLetterScale.value = String(state.pendant.letterSizeMm);
  els.pendantWidth.value = String(state.pendant.widthMm);
  els.pendantHeight.value = String(state.pendant.heightMm);
  els.pendantThick.value = String(state.pendant.thicknessMm);
  els.pendantBevel.value = String(state.pendant.edgeBevelMm);
  els.pendantDraft.value = String(state.pendant.draftAngleDeg);
  els.pendantBailHole.value = String(state.pendant.bailHoleDiamMm);
  els.pendantBailRotate90.checked = state.pendant.bailRotate90;
  els.pendantShrinkSlider.value = String(state.pendant.shrinkagePct);
  els.pendantIncludeSprue.checked = state.pendant.includeSprue;
  els.pendantSprueStyle.value = state.pendant.sprueStyle;
  els.pendantSprueDiam.value = String(state.pendant.sprueDiameterMm);
  els.pendantSprueLen.value = String(state.pendant.sprueLengthMm);
  els.pendantSprueUpright.checked = state.pendant.printOrientation === 'upright';
  els.pendantIncludeVents.checked = state.pendant.includeVents;

  els.showBoreGuide.checked = state.viewer.deform.showBoreGuide;
  els.viewerIncludeSprue.checked = state.viewer.includeSprue;
  els.viewerSprueOverride.checked = state.viewer.overrideSprueLock;
  els.viewerSprueStyle.value = state.viewer.sprueStyle;
  els.viewerSprueDiam.value = String(state.viewer.sprueDiameterMm);
  els.viewerSprueLen.value = String(state.viewer.sprueLengthMm);
  els.viewerSprueEmbed.value = String(state.viewer.sprueEmbedMm);
  els.viewerStandOnSprue.checked = state.viewer.standOnSprueBase;
  els.viewerIncludeVents.checked = state.viewer.includeVents;
  els.flaskLenIn.value = String(state.flask.lengthIn);
  els.flaskWidIn.value = String(state.flask.widthIn);
  els.flaskDiamIn.value = state.flask.diameterIn.toFixed(2);
  for (const b of els.flaskShapeGroup.querySelectorAll('.seg-btn')) {
    b.classList.toggle('active', b.dataset.fshape === state.flask.shape);
  }

  // Populate Alloy dropdowns (Ring & Pendant)
  for (const alloy of ALLOYS) {
    const opt = document.createElement('option');
    opt.value = alloy.id;
    opt.textContent = `${alloy.name} (${alloy.shrinkagePct.toFixed(1)}%)`;
    els.alloyPreset.appendChild(opt);
    els.pendantAlloyPreset.appendChild(opt.cloneNode(true));
  }
  els.alloyPreset.value = state.creator.alloyId;
  els.pendantAlloyPreset.value = state.pendant.alloyId;
  els.alloyNote.textContent = ALLOYS.find((a) => a.id === state.creator.alloyId)?.notes || '';

  // Populate Jewelry Font dropdowns (Signet & Letter Pendant) grouped by style
  const fontGroups = new Map();
  for (const font of JEWELRY_FONTS) {
    const cat = font.category || 'Fonts';
    if (!fontGroups.has(cat)) fontGroups.set(cat, []);
    fontGroups.get(cat).push(font);
  }
  for (const [cat, list] of fontGroups) {
    const grp = document.createElement('optgroup');
    grp.label = cat;
    for (const font of list) {
      const opt = document.createElement('option');
      opt.value = font.id;
      opt.textContent = font.name;
      grp.appendChild(opt);
    }
    els.signetFontSelect.appendChild(grp);
    els.pendantLetterFont.appendChild(grp.cloneNode(true));
  }
  els.signetFontSelect.value = state.creator.signetFont;
  els.pendantLetterFont.value = state.pendant.letterFont;

  // Keep Tapered Band's taper (default 35%) independent from non-tapered profiles' taper (default 0%),
  // so browsing into Tapered Band always uses its own setting and clicking away restores yours.
  let taperedProfileTaperPct = 35;
  let otherProfileTaperPct = state.creator.bottomTaperPct;
  let autoComfortPrevVal = null;

  // Populate Band Profile buttons
  for (const prof of RING_PROFILES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `profile-btn${prof.id === state.creator.profile ? ' active' : ''}`;
    btn.dataset.profile = prof.id;
    btn.textContent = prof.name;
    btn.addEventListener('click', () => {
      const prevProfile = state.creator.profile;
      state.creator.profile = prof.id;
      for (const b of els.profileGrid.querySelectorAll('.profile-btn')) {
        b.classList.toggle('active', b.dataset.profile === prof.id);
      }
      els.profileDesc.textContent = prof.description;

      if (prof.id === 'tapered' && prevProfile !== 'tapered') {
        otherProfileTaperPct = state.creator.bottomTaperPct;
        state.creator.bottomTaperPct = taperedProfileTaperPct;
        els.bottomTaper.value = String(taperedProfileTaperPct);
        syncAutoRingSprueDiameter();
      } else if (prof.id !== 'tapered' && prevProfile === 'tapered') {
        taperedProfileTaperPct = state.creator.bottomTaperPct;
        state.creator.bottomTaperPct = otherProfileTaperPct;
        els.bottomTaper.value = String(otherProfileTaperPct);
        syncAutoRingSprueDiameter();
      }

      if (prof.id === 'comfort') {
        if (autoComfortPrevVal === null && state.creator.comfortFitMm < 0.25) {
          autoComfortPrevVal = state.creator.comfortFitMm;
          state.creator.comfortFitMm = 0.45;
          els.comfortFit.value = '0.45';
        }
      } else if (autoComfortPrevVal !== null) {
        state.creator.comfortFitMm = autoComfortPrevVal;
        els.comfortFit.value = String(autoComfortPrevVal);
        autoComfortPrevVal = null;
      }

      rebuildCreatorRing(false);
    });
    els.profileGrid.appendChild(btn);
  }
  els.profileDesc.textContent = RING_PROFILES[0].description;

  // Populate Signet Face Shape buttons
  for (const sh of SIGNET_SHAPES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `shape-btn${sh.id === state.creator.signetShape ? ' active' : ''}`;
    btn.dataset.shape = sh.id;
    btn.textContent = sh.name;
    btn.addEventListener('click', () => {
      state.creator.signetShape = sh.id;
      for (const b of els.signetShapeGrid.querySelectorAll('.shape-btn')) {
        b.classList.toggle('active', b.dataset.shape === sh.id);
      }
      els.signetShapeDesc.textContent = sh.description;
      rebuildCreatorRing(false);
    });
    els.signetShapeGrid.appendChild(btn);
  }
  els.signetShapeDesc.textContent = SIGNET_SHAPES[0].description;

  // Populate Pendant Shapes, Profiles & Bail Styles
  for (const sh of PENDANT_SHAPES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `profile-btn${sh.id === state.pendant.shape ? ' active' : ''}`;
    btn.dataset.pshape = sh.id;
    btn.textContent = sh.name;
    btn.addEventListener('click', () => {
      state.pendant.shape = sh.id;
      for (const b of els.pendantShapeGrid.querySelectorAll('.profile-btn')) {
        b.classList.toggle('active', b.dataset.pshape === sh.id);
      }
      els.pendantShapeDesc.textContent = sh.description;
      if (sh.id === 'coin' && Math.abs(state.pendant.widthMm - state.pendant.heightMm) > 0.5) {
        const d = Math.round(0.5 * (state.pendant.widthMm + state.pendant.heightMm));
        state.pendant.widthMm = d;
        state.pendant.heightMm = d;
        els.pendantWidth.value = String(d);
        els.pendantHeight.value = String(d);
      }
      rebuildPendant(false);
    });
    els.pendantShapeGrid.appendChild(btn);
  }
  els.pendantShapeDesc.textContent = PENDANT_SHAPES[0].description;

  for (const prof of PENDANT_PROFILES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `profile-btn${prof.id === state.pendant.profile ? ' active' : ''}`;
    btn.dataset.pprof = prof.id;
    btn.textContent = prof.name;
    btn.addEventListener('click', () => {
      state.pendant.profile = prof.id;
      for (const b of els.pendantProfileGrid.querySelectorAll('.profile-btn')) {
        b.classList.toggle('active', b.dataset.pprof === prof.id);
      }
      els.pendantProfileDesc.textContent = prof.description;
      rebuildPendant(false);
    });
    els.pendantProfileGrid.appendChild(btn);
  }
  els.pendantProfileDesc.textContent = PENDANT_PROFILES[0].description;

  for (const bail of PENDANT_BAILS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `seg-btn${bail.id === state.pendant.bailStyle ? ' active' : ''}`;
    btn.dataset.pbail = bail.id;
    btn.textContent = bail.id === 'solid_tab' ? 'Solid Tab' : bail.id === 'drilled_tab' ? 'Drafted Hole' : 'None';
    btn.addEventListener('click', () => {
      state.pendant.bailStyle = bail.id;
      for (const b of els.pendantBailGroup.querySelectorAll('.seg-btn')) {
        b.classList.toggle('active', b.dataset.pbail === bail.id);
      }
      els.pendantBailDesc.textContent = bail.description;
      rebuildPendant(false);
    });
    els.pendantBailGroup.appendChild(btn);
  }
  els.pendantBailDesc.textContent = PENDANT_BAILS[0].description;

  // Mobile Drawer Tabs & Fullscreen 3D Toggle
  els.mobileDrawerTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mpanel]');
    if (!btn) return;
    const showSpecs = btn.dataset.mpanel === 'specs';
    els.workspace.classList.toggle('mobile-show-specs', showSpecs);
    for (const b of els.mobileDrawerTabs.querySelectorAll('.mobile-drawer-tab')) {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    }
  });

  els.mobileExpand3dBtn.addEventListener('click', () => {
    const expanded = els.workspace.classList.toggle('mobile-3d-expanded');
    els.mobileExpand3dBtn.textContent = expanded ? '⤡ Controls' : '⤢ Full 3D';
    // Let grid reflow cleanly without resetting the user's viewing angle
    requestAnimationFrame(() => {
      resizeViewport();
      recenterCameraPreservingAngle();
    });
  });

  // Translucent Navigation Legend & One-Thumb Quick-Nav Controls
  updateNavLegendVisibility();
  els.navLegendClose.addEventListener('click', () => {
    navLegendDismissed = true;
    updateNavLegendVisibility();
  });
  els.qnavHelp.addEventListener('click', () => {
    navLegendDismissed = false;
    updateNavLegendVisibility();
  });
  els.qnavZoomIn.addEventListener('click', () => zoomCameraByFactor(0.8));
  els.qnavZoomOut.addEventListener('click', () => zoomCameraByFactor(1.25));
  els.qnavCenter.addEventListener('click', () => fitCameraToActiveMesh('iso'));
  els.qnavSpin.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    els.qnavSpin.classList.toggle('active', controls.autoRotate);
  });

  // Double-tap / double-click on 3D canvas re-centers & snaps cleanly to preferred perspective
  let lastTapTime = 0;
  let lastTapPos = null;
  let touchStartPos = null;
  renderer.domElement.addEventListener('dblclick', () => {
    if (!state.viewer.caliperActive) fitCameraToActiveMesh('iso');
  });
  renderer.domElement.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        touchStartPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else {
        touchStartPos = null;
      }
    },
    { passive: true }
  );
  renderer.domElement.addEventListener(
    'touchend',
    (e) => {
      if (state.viewer.caliperActive || e.touches.length > 0 || e.changedTouches.length !== 1 || !touchStartPos) {
        return;
      }
      const t = e.changedTouches[0];
      const dragDist = Math.hypot(t.clientX - touchStartPos.x, t.clientY - touchStartPos.y);
      if (dragDist > 16) return; // Ignore drags/rotations

      const now = Date.now();
      const tapSpread = lastTapPos ? Math.hypot(t.clientX - lastTapPos.x, t.clientY - lastTapPos.y) : 0;
      if (now - lastTapTime < 340 && tapSpread < 44) {
        e.preventDefault();
        fitCameraToActiveMesh('iso');
        requestAnimationFrame(() => fitCameraToActiveMesh('iso'));
        lastTapTime = 0;
        lastTapPos = null;
      } else {
        lastTapTime = now;
        lastTapPos = { x: t.clientX, y: t.clientY };
      }
    },
    { passive: false }
  );

  // Mode Tabs
  els.tabCreator.addEventListener('click', () => setMode('creator'));
  els.tabPendant.addEventListener('click', () => setMode('pendant'));
  els.tabViewer.addEventListener('click', () => setMode('viewer'));

  // File Inputs
  const onFileChange = (e) => {
    if (e.target.files?.length) {
      loadStlFiles(e.target.files);
      e.target.value = '';
    }
  };
  els.globalStlInput.addEventListener('change', onFileChange);
  els.viewerStlInput.addEventListener('change', onFileChange);
  els.emptyStlInput.addEventListener('change', onFileChange);

  // Global Drag & Drop
  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    els.dragOverlay.classList.remove('hidden');
    els.stlDropBox.classList.add('drag-active');
  });
  window.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  window.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      els.dragOverlay.classList.add('hidden');
      els.stlDropBox.classList.remove('drag-active');
    }
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    els.dragOverlay.classList.add('hidden');
    els.stlDropBox.classList.remove('drag-active');
    if (e.dataTransfer?.files?.length) {
      loadStlFiles(e.dataTransfer.files);
    }
  });

  // Creator Controls
  els.customDiamToggle.addEventListener('change', () => {
    state.creator.useCustomDiameter = els.customDiamToggle.checked;
    els.usSizeControls.classList.toggle('hidden', state.creator.useCustomDiameter);
    els.customDiamControls.classList.toggle('hidden', !state.creator.useCustomDiameter);
    if (state.creator.useCustomDiameter) {
      const d = usSizeToDiameterMm(state.creator.usSize);
      state.creator.customDiameterMm = Number(d.toFixed(2));
      els.customDiamInput.value = d.toFixed(2);
    }
    rebuildCreatorRing(false);
  });

  els.usSizeSlider.addEventListener('input', () => {
    state.creator.usSize = parseFloat(els.usSizeSlider.value);
    rebuildCreatorRing(false);
  });

  els.customDiamInput.addEventListener('input', () => {
    state.creator.customDiameterMm = parseFloat(els.customDiamInput.value) || 18.95;
    rebuildCreatorRing(false);
  });

  els.alloyPreset.addEventListener('change', () => {
    const alloy = ALLOYS.find((a) => a.id === els.alloyPreset.value);
    if (!alloy) return;
    state.creator.alloyId = alloy.id;
    state.creator.shrinkagePct = alloy.shrinkagePct;
    els.shrinkageSlider.value = String(alloy.shrinkagePct);
    els.alloyNote.textContent = alloy.notes;
    rebuildCreatorRing(false);
  });

  els.shrinkageSlider.addEventListener('input', () => {
    state.creator.shrinkagePct = parseFloat(els.shrinkageSlider.value);
    rebuildCreatorRing(false);
  });

  els.signetFaceWidth.addEventListener('input', () => {
    state.creator.signetFaceWidthMm = parseFloat(els.signetFaceWidth.value);
    rebuildCreatorRing(false);
  });

  els.signetTopThick.addEventListener('input', () => {
    state.creator.signetTopThicknessMm = parseFloat(els.signetTopThick.value);
    rebuildCreatorRing(false);
  });

  els.signetTextInput.addEventListener('input', () => {
    const raw = els.signetTextInput.value;
    const clean = sanitizeJewelryText(raw, state.creator.signetFont, 3);
    if (clean !== raw) {
      els.signetTextInput.value = clean;
      if (clean !== raw.toUpperCase()) {
        const hint = $('signet-text-hint');
        if (hint) {
          hint.textContent = 'Unsupported symbol blocked — uppercase A–Z, 0–9, & + - . ! ?';
          hint.style.color = '#fbbf24';
          clearTimeout(hint._t);
          hint._t = setTimeout(() => {
            hint.textContent = 'Uppercase only: A–Z, 0–9, & + - . ! ?';
            hint.style.color = '';
          }, 2800);
        }
      }
    }
    state.creator.signetText = clean;
    rebuildCreatorRing(false);
  });

  els.signetTextClear.addEventListener('click', () => {
    state.creator.signetText = '';
    els.signetTextInput.value = '';
    rebuildCreatorRing(false);
  });

  els.signetFontSelect.addEventListener('change', () => {
    state.creator.signetFont = els.signetFontSelect.value;
    const clean = sanitizeJewelryText(els.signetTextInput.value, state.creator.signetFont, 3);
    if (clean !== els.signetTextInput.value) els.signetTextInput.value = clean;
    state.creator.signetText = clean;
    rebuildCreatorRing(false);
  });

  els.signetTextScale.addEventListener('input', () => {
    state.creator.signetTextScalePct = parseFloat(els.signetTextScale.value);
    rebuildCreatorRing(false);
  });

  els.signetTextHeight.addEventListener('input', () => {
    state.creator.signetTextHeightMm = parseFloat(els.signetTextHeight.value);
    rebuildCreatorRing(false);
  });

  els.signetTextRotGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-trot]');
    if (!btn) return;
    state.creator.signetTextRotationDeg = parseFloat(btn.dataset.trot);
    for (const b of els.signetTextRotGroup.querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    rebuildCreatorRing(false);
  });

  els.bandWidth.addEventListener('input', () => {
    state.creator.bandWidthMm = parseFloat(els.bandWidth.value);
    syncAutoRingSprueDiameter();
    rebuildCreatorRing(false);
  });

  els.bottomTaper.addEventListener('input', () => {
    const val = parseFloat(els.bottomTaper.value);
    state.creator.bottomTaperPct = val;
    if (state.creator.profile === 'tapered') {
      taperedProfileTaperPct = val;
    } else {
      otherProfileTaperPct = val;
    }
    syncAutoRingSprueDiameter();
    rebuildCreatorRing(false);
  });

  els.wallThick.addEventListener('input', () => {
    state.creator.wallThicknessMm = parseFloat(els.wallThick.value);
    rebuildCreatorRing(false);
  });

  els.comfortFit.addEventListener('input', () => {
    autoComfortPrevVal = null;
    state.creator.comfortFitMm = parseFloat(els.comfortFit.value);
    rebuildCreatorRing(false);
  });

  els.edgeRound.addEventListener('input', () => {
    state.creator.edgeRoundingMm = parseFloat(els.edgeRound.value);
    rebuildCreatorRing(false);
  });

  els.draftAngle.addEventListener('input', () => {
    state.creator.draftAngleDeg = parseFloat(els.draftAngle.value);
    rebuildCreatorRing(false);
  });

  els.resetDimsBtn.addEventListener('click', () => {
    taperedProfileTaperPct = 35;
    otherProfileTaperPct = DEFAULT_DIMENSIONS.bottomTaperPct;
    autoComfortPrevVal = null;
    Object.assign(state.creator, DEFAULT_DIMENSIONS);
    if (state.creator.profile === 'tapered') {
      state.creator.bottomTaperPct = taperedProfileTaperPct;
    }
    els.bandWidth.value = String(DEFAULT_DIMENSIONS.bandWidthMm);
    els.bottomTaper.value = String(state.creator.bottomTaperPct);
    els.wallThick.value = String(DEFAULT_DIMENSIONS.wallThicknessMm);
    els.comfortFit.value = String(DEFAULT_DIMENSIONS.comfortFitMm);
    els.edgeRound.value = String(DEFAULT_DIMENSIONS.edgeRoundingMm);
    els.draftAngle.value = String(DEFAULT_DIMENSIONS.draftAngleDeg);
    state.creator.autoSprueDiameter = true;
    if (els.sprueAutoDiam) els.sprueAutoDiam.checked = true;
    syncAutoRingSprueDiameter();
    rebuildCreatorRing(false);
  });

  els.patternModeGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mode]');
    if (!btn) return;
    state.creator.patternMode = btn.dataset.mode;
    for (const b of els.patternModeGroup.querySelectorAll('[data-mode]')) {
      b.classList.toggle('active', b === btn);
    }
    rebuildCreatorRing(false);
  });

  els.orientationGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-orient]');
    if (!btn || btn.disabled) return;
    state.creator.printOrientation = btn.dataset.orient;
    rebuildCreatorRing(true);
  });

  els.includeSprue.addEventListener('change', () => {
    state.creator.includeSprue = els.includeSprue.checked;
    // Automatically stand full ring upright on the flat sprue base when adding a sprue
    if (state.creator.patternMode === 'full') {
      state.creator.printOrientation = state.creator.includeSprue ? 'upright' : 'flat';
    }
    rebuildCreatorRing(true);
  });

  els.creatorSprueStyle.addEventListener('change', () => {
    state.creator.sprueStyle = els.creatorSprueStyle.value;
    rebuildCreatorRing(false);
  });

  els.includeVents.addEventListener('change', () => {
    state.creator.includeVents = els.includeVents.checked;
    rebuildCreatorRing(false);
  });

  if (els.sprueAutoDiam) {
    els.sprueAutoDiam.addEventListener('change', () => {
      state.creator.autoSprueDiameter = els.sprueAutoDiam.checked;
      syncAutoRingSprueDiameter();
      rebuildCreatorRing(false);
    });
  }

  els.sprueDiam.addEventListener('input', () => {
    state.creator.sprueDiameterMm = parseFloat(els.sprueDiam.value);
    if (state.creator.autoSprueDiameter) {
      state.creator.autoSprueDiameter = false;
      if (els.sprueAutoDiam) els.sprueAutoDiam.checked = false;
    }
    rebuildCreatorRing(false);
  });

  els.sprueLen.addEventListener('input', () => {
    state.creator.sprueLengthMm = parseFloat(els.sprueLen.value);
    rebuildCreatorRing(false);
  });

  // Export & No-Sprue Confirmation Modal
  els.headerExportBtn.addEventListener('click', () => exportActiveStl(false));
  els.creatorExportBtn.addEventListener('click', () => exportActiveStl(false));
  els.pendantExportBtn.addEventListener('click', () => exportActiveStl(false));
  els.viewerExportBtn.addEventListener('click', () => exportActiveStl(false));

  els.noSprueExportAnywayBtn.addEventListener('click', () => {
    closeNoSprueModal();
    exportActiveStl(true);
  });
  els.noSprueCancelBtn.addEventListener('click', closeNoSprueModal);
  els.noSprueModal.addEventListener('click', (e) => {
    if (e.target === els.noSprueModal) closeNoSprueModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.noSprueModal.classList.contains('hidden')) closeNoSprueModal();
      if (els.channelSwitchModal && !els.channelSwitchModal.classList.contains('hidden')) {
        els.channelSwitchModal.classList.add('hidden');
      }
    }
  });
  if (els.channelSwitchModal) {
    const closeChannelModal = () => els.channelSwitchModal.classList.add('hidden');
    for (const link of document.querySelectorAll('a.channel-toggle, a.js-switch-stable')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        els.channelSwitchModal.classList.remove('hidden');
      });
    }
    els.channelCancelBtn?.addEventListener('click', closeChannelModal);
    els.channelSwitchModal.addEventListener('click', (e) => {
      if (e.target === els.channelSwitchModal) closeChannelModal();
    });
  }
  els.noSprueAddBtn.addEventListener('click', () => {
    closeNoSprueModal();
    // Switch mobile drawer back to Design Controls if user was on Specs
    els.workspace.classList.remove('mobile-show-specs');
    for (const b of els.mobileDrawerTabs.querySelectorAll('.mobile-drawer-tab')) {
      b.classList.toggle('active', b.dataset.mpanel === 'controls');
    }
    if (state.mode === 'creator') {
      state.creator.includeSprue = true;
      els.includeSprue.checked = true;
      if (state.creator.patternMode === 'full') {
        state.creator.printOrientation = 'upright';
      }
      rebuildCreatorRing(false);
      els.includeSprue.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (state.mode === 'pendant') {
      state.pendant.includeSprue = true;
      els.pendantIncludeSprue.checked = true;
      rebuildPendant(false);
      els.pendantIncludeSprue.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (state.mode === 'viewer' && !els.viewerIncludeSprue.disabled) {
      state.viewer.includeSprue = true;
      els.viewerIncludeSprue.checked = true;
      els.viewerSprueOptions.classList.remove('hidden');
      updateDisplayMesh(false);
      els.viewerIncludeSprue.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  const sendCurrentPatternToViewer = async () => {
    if (!creatorGeometry) return;
    const filename = buildExportFilename();
    const buf = await buildFusedStlBuffer(creatorGeometry, { scale: 1.0 });
    addStlBuffer(filename, buf, buf.byteLength);
    setMode('viewer');
  };
  els.sendToViewerBtn.addEventListener('click', sendCurrentPatternToViewer);
  els.loadPatternIntoViewer.addEventListener('click', sendCurrentPatternToViewer);

  els.pendantToViewerBtn.addEventListener('click', async () => {
    if (!pendantGeometry) rebuildPendant(false);
    if (!pendantGeometry) return;
    const filename = buildPendantFilename();
    const buf = await buildFusedStlBuffer(pendantGeometry, { scale: 1.0 });
    addStlBuffer(filename, buf, buf.byteLength);
    setMode('viewer');
  });

  // Pendant Creator Controls
  els.pendantLetterInput.addEventListener('input', () => {
    const raw = els.pendantLetterInput.value;
    const clean = sanitizeJewelryText(raw, state.pendant.letterFont, 3, { pendantSafe: true });
    if (clean !== raw) {
      els.pendantLetterInput.value = clean;
      if (clean !== raw.toUpperCase()) {
        const hint = $('pendant-letter-hint');
        if (hint) {
          hint.textContent = 'Blocked symbol/space — uppercase A–Z, 0–9, & + - only';
          hint.style.color = '#fbbf24';
          clearTimeout(hint._t);
          hint._t = setTimeout(() => {
            hint.textContent = 'Uppercase only: A–Z, 0–9, & + - (2–3 chars auto-weld)';
            hint.style.color = '';
          }, 2800);
        }
      }
    }
    state.pendant.letterChar = clean.trim() || 'A';
    rebuildPendant(false);
  });

  els.pendantLetterFont.addEventListener('change', () => {
    state.pendant.letterFont = els.pendantLetterFont.value;
    const clean = sanitizeJewelryText(els.pendantLetterInput.value, state.pendant.letterFont, 3, { pendantSafe: true });
    if (clean !== els.pendantLetterInput.value) els.pendantLetterInput.value = clean;
    state.pendant.letterChar = clean.trim() || 'A';
    rebuildPendant(false);
  });

  els.pendantLetterWeld.addEventListener('input', () => {
    state.pendant.letterWeldMm = parseFloat(els.pendantLetterWeld.value);
    rebuildPendant(false);
  });

  els.pendantLetterBailLayout.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lblayout]');
    if (!btn) return;
    state.pendant.letterBailLayout = btn.dataset.lblayout;
    for (const b of els.pendantLetterBailLayout.querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    rebuildPendant(false);
  });

  els.pendantLetterNudge.addEventListener('input', () => {
    state.pendant.letterBailOffsetPct = parseFloat(els.pendantLetterNudge.value);
    rebuildPendant(false);
  });

  els.pendantBailHole.addEventListener('input', () => {
    state.pendant.bailHoleDiamMm = parseFloat(els.pendantBailHole.value);
    rebuildPendant(false);
  });

  els.pendantBailRotate90.addEventListener('change', () => {
    state.pendant.bailRotate90 = els.pendantBailRotate90.checked;
    rebuildPendant(false);
  });

  els.pendantLetterScale.addEventListener('input', () => {
    state.pendant.letterSizeMm = parseFloat(els.pendantLetterScale.value);
    rebuildPendant(false);
  });

  els.pendantWidth.addEventListener('input', () => {
    state.pendant.widthMm = parseFloat(els.pendantWidth.value);
    if (state.pendant.shape === 'coin') {
      state.pendant.heightMm = state.pendant.widthMm;
      els.pendantHeight.value = String(state.pendant.heightMm);
    }
    rebuildPendant(false);
  });

  els.pendantHeight.addEventListener('input', () => {
    state.pendant.heightMm = parseFloat(els.pendantHeight.value);
    if (state.pendant.shape === 'coin') {
      state.pendant.widthMm = state.pendant.heightMm;
      els.pendantWidth.value = String(state.pendant.widthMm);
    }
    rebuildPendant(false);
  });

  els.pendantThick.addEventListener('input', () => {
    state.pendant.thicknessMm = parseFloat(els.pendantThick.value);
    rebuildPendant(false);
  });

  els.pendantBevel.addEventListener('input', () => {
    state.pendant.edgeBevelMm = parseFloat(els.pendantBevel.value);
    rebuildPendant(false);
  });

  els.pendantDraft.addEventListener('input', () => {
    state.pendant.draftAngleDeg = parseFloat(els.pendantDraft.value);
    rebuildPendant(false);
  });

  els.pendantResetDimsBtn.addEventListener('click', () => {
    Object.assign(state.pendant, DEFAULT_PENDANT_DIMENSIONS);
    els.pendantWidth.value = String(DEFAULT_PENDANT_DIMENSIONS.widthMm);
    els.pendantHeight.value = String(DEFAULT_PENDANT_DIMENSIONS.heightMm);
    els.pendantLetterScale.value = String(DEFAULT_PENDANT_DIMENSIONS.letterSizeMm);
    els.pendantThick.value = String(DEFAULT_PENDANT_DIMENSIONS.thicknessMm);
    els.pendantBevel.value = String(DEFAULT_PENDANT_DIMENSIONS.edgeBevelMm);
    els.pendantDraft.value = String(DEFAULT_PENDANT_DIMENSIONS.draftAngleDeg);
    rebuildPendant(false);
  });

  els.pendantAlloyPreset.addEventListener('change', () => {
    const alloy = ALLOYS.find((a) => a.id === els.pendantAlloyPreset.value);
    if (!alloy) return;
    state.pendant.alloyId = alloy.id;
    state.pendant.shrinkagePct = alloy.shrinkagePct;
    els.pendantShrinkSlider.value = String(alloy.shrinkagePct);
    rebuildPendant(false);
  });

  els.pendantShrinkSlider.addEventListener('input', () => {
    state.pendant.shrinkagePct = parseFloat(els.pendantShrinkSlider.value);
    rebuildPendant(false);
  });

  els.pendantIncludeSprue.addEventListener('change', () => {
    state.pendant.includeSprue = els.pendantIncludeSprue.checked;
    rebuildPendant(true);
  });

  els.pendantSprueStyle.addEventListener('change', () => {
    state.pendant.sprueStyle = els.pendantSprueStyle.value;
    rebuildPendant(false);
  });

  els.pendantSprueDiam.addEventListener('input', () => {
    state.pendant.sprueDiameterMm = parseFloat(els.pendantSprueDiam.value);
    rebuildPendant(false);
  });

  els.pendantSprueLen.addEventListener('input', () => {
    state.pendant.sprueLengthMm = parseFloat(els.pendantSprueLen.value);
    rebuildPendant(false);
  });

  els.pendantSprueUpright.addEventListener('change', () => {
    state.pendant.printOrientation = els.pendantSprueUpright.checked ? 'upright' : 'flat';
    rebuildPendant(true);
  });

  els.pendantIncludeVents.addEventListener('change', () => {
    state.pendant.includeVents = els.pendantIncludeVents.checked;
    rebuildPendant(false);
  });

  // Flask Controls
  const onFlaskChange = () => {
    state.flask.lengthIn = Math.max(1.5, parseFloat(els.flaskLenIn.value) || 4.25);
    state.flask.widthIn = Math.max(1.5, parseFloat(els.flaskWidIn.value) || 2.75);
    state.flask.diameterIn = Math.max(1.25, parseFloat(els.flaskDiamIn.value) || 2.5);
    rebuildFlaskOverlay();
    const { geometry, scale } = getActiveGeometryAndScale();
    if (geometry) updateMetricsUI(geometry, scale);
  };
  els.flaskShapeGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fshape]');
    if (!btn) return;
    state.flask.shape = btn.dataset.fshape;
    for (const b of els.flaskShapeGroup.querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    rebuildFlaskOverlay();
    const { geometry, scale } = getActiveGeometryAndScale();
    if (geometry) updateMetricsUI(geometry, scale);
  });
  els.flaskLenIn.addEventListener('input', onFlaskChange);
  els.flaskWidIn.addEventListener('input', onFlaskChange);
  els.flaskDiamIn.addEventListener('input', onFlaskChange);
  els.flaskRotateBtn.addEventListener('click', () => {
    state.flask.rotated = !state.flask.rotated;
    rebuildFlaskOverlay();
    const { geometry, scale } = getActiveGeometryAndScale();
    if (geometry) updateMetricsUI(geometry, scale);
  });

  // Viewer Inspection Tools
  els.caliperToggleBtn.addEventListener('click', () => {
    setCaliperActive(!state.viewer.caliperActive);
  });
  els.caliperClearBtn.addEventListener('click', clearCaliper);

  els.clipAxisGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-axis]');
    if (!btn) return;
    state.viewer.clipAxis = btn.dataset.axis;
    for (const b of els.clipAxisGroup.querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    els.clipSliderWrap.classList.toggle('hidden', state.viewer.clipAxis === 'off');
    updateClippingPlane();
  });

  els.clipSlider.addEventListener('input', () => {
    const v = parseFloat(els.clipSlider.value);
    state.viewer.clipFraction = v / 100;
    els.clipVal.textContent = `${v.toFixed(0)}%`;
    updateClippingPlane();
  });

  // Viewer Model Rotation (90° steps + Lay Flat / Stand Upright)
  els.viewerRotateGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rot]');
    if (!btn) return;
    const ax = btn.dataset.rot;
    rotateActiveViewerFile((geo) => {
      if (ax === 'x') geo.rotateX(Math.PI / 2);
      else if (ax === 'y') geo.rotateY(Math.PI / 2);
      else geo.rotateZ(Math.PI / 2);
    });
  });

  els.viewerLayFlatBtn.addEventListener('click', () => {
    const f = getActiveViewerFile();
    if (!f) return;
    const bore = f.boreInfo?.boreAxis || 'z';
    if (bore === 'z') return;
    rotateActiveViewerFile((geo) => {
      if (bore === 'y') geo.rotateX(-Math.PI / 2);
      else if (bore === 'x') geo.rotateY(Math.PI / 2);
    });
  });

  els.viewerStandUpBtn.addEventListener('click', () => {
    const f = getActiveViewerFile();
    if (!f) return;
    const bore = f.boreInfo?.boreAxis || 'z';
    if (bore === 'y') return;
    rotateActiveViewerFile((geo) => {
      if (bore === 'z') geo.rotateX(Math.PI / 2);
      else if (bore === 'x') geo.rotateZ(Math.PI / 2);
    });
  });

  // Viewer Ring-Aware Adjustment & Uniform Scale Controls
  const applyViewerDeformUpdate = () => {
    rebuildViewerWorkingGeometry();
    updateViewerAdjustReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  };

  els.viewerResetAdjBtn.addEventListener('click', () => {
    resetViewerAdjustments();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.scaleModeGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-smode]');
    if (!btn) return;
    state.viewer.scaleMode = btn.dataset.smode;
    for (const b of els.scaleModeGroup.querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    const isDeform = state.viewer.scaleMode === 'deform';
    els.scaleDeformPanel.classList.toggle('hidden', !isDeform);
    els.scalePercentPanel.classList.toggle('hidden', isDeform);
    if (isDeform) {
      rebuildViewerWorkingGeometry();
    }
    updateViewerAdjustReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.boreAxisGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-baxis]');
    if (!btn) return;
    state.viewer.deform.forcedBoreAxis = btn.dataset.baxis;
    for (const b of els.boreAxisGroup.querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    const f = getActiveViewerFile();
    if (f) {
      f.boreInfo = detectRingBore(f.geometry, state.viewer.deform.forcedBoreAxis);
      f.existingSprue = detectExistingSprue(f.geometry, f.boreInfo);
      syncViewerSprueLock();
      if (!state.viewer.deform.sizeTouched) {
        const approxUs = clampUsSize(diameterMmToUsSize(f.boreInfo.innerDiameterMm));
        state.viewer.deform.targetUsSize = approxUs;
        els.deformUsSize.value = String(approxUs);
      }
      applyViewerDeformUpdate();
    }
  });

  els.showBoreGuide.addEventListener('change', () => {
    state.viewer.deform.showBoreGuide = els.showBoreGuide.checked;
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.deformUsSize.addEventListener('input', () => {
    state.viewer.deform.sizeTouched = true;
    state.viewer.deform.targetUsSize = parseFloat(els.deformUsSize.value);
    applyViewerDeformUpdate();
  });

  els.deformShrinkPct.addEventListener('input', () => {
    state.viewer.deform.shrinkPct = parseFloat(els.deformShrinkPct.value);
    applyViewerDeformUpdate();
  });

  document.querySelectorAll('[data-deform-shrink]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pct = parseFloat(btn.dataset.deformShrink);
      els.deformShrinkPct.value = String(pct);
      state.viewer.deform.shrinkPct = pct;
      applyViewerDeformUpdate();
    });
  });

  els.deformWidthPct.addEventListener('input', () => {
    state.viewer.deform.widthScalePct = parseFloat(els.deformWidthPct.value);
    applyViewerDeformUpdate();
  });

  els.deformWallMm.addEventListener('input', () => {
    state.viewer.deform.wallDeltaMm = parseFloat(els.deformWallMm.value);
    applyViewerDeformUpdate();
  });

  els.deformTaperPct.addEventListener('input', () => {
    state.viewer.deform.bottomTaperPct = parseFloat(els.deformTaperPct.value);
    applyViewerDeformUpdate();
  });

  els.deformFlipTop.addEventListener('change', () => {
    state.viewer.deform.flipTopBottom = els.deformFlipTop.checked;
    applyViewerDeformUpdate();
  });

  els.deformComfortMm.addEventListener('input', () => {
    state.viewer.deform.comfortFitMm = parseFloat(els.deformComfortMm.value);
    applyViewerDeformUpdate();
  });

  els.deformDraftDeg.addEventListener('input', () => {
    state.viewer.deform.draftDeg = parseFloat(els.deformDraftDeg.value);
    applyViewerDeformUpdate();
  });

  els.viewerScaleSlider.addEventListener('input', () => {
    state.viewer.scaleFactor = parseFloat(els.viewerScaleSlider.value) / 100;
    updateViewerAdjustReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  document.querySelectorAll('[data-quick-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pct = parseFloat(btn.dataset.quickScale);
      els.viewerScaleSlider.value = String(pct);
      state.viewer.scaleFactor = pct / 100;
      updateViewerAdjustReadouts();
      if (state.mode === 'viewer') updateDisplayMesh(false);
    });
  });

  // Viewer Attached Sprue & Vents
  const updateViewerSprueReadouts = () => {
    els.viewerSprueOptions.classList.toggle('hidden', !state.viewer.includeSprue);
    els.viewerSprueDesc.textContent = SPRUE_STYLE_NOTES[state.viewer.sprueStyle] || '';
    els.viewerSprueDiamVal.textContent = `${state.viewer.sprueDiameterMm.toFixed(2)} mm`;
    els.viewerSprueLenVal.textContent = `${state.viewer.sprueLengthMm.toFixed(0)} mm`;
    els.viewerSprueEmbedVal.textContent = `${state.viewer.sprueEmbedMm.toFixed(1)} mm`;
  };
  updateViewerSprueReadouts();

  els.viewerSprueOverride.addEventListener('change', () => {
    state.viewer.overrideSprueLock = els.viewerSprueOverride.checked;
    syncViewerSprueLock();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.viewerIncludeSprue.addEventListener('change', () => {
    if (els.viewerIncludeSprue.disabled) return;
    state.viewer.includeSprue = els.viewerIncludeSprue.checked;
    updateViewerSprueReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.viewerSprueStyle.addEventListener('change', () => {
    state.viewer.sprueStyle = els.viewerSprueStyle.value;
    updateViewerSprueReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.viewerSprueSideGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-side]');
    if (!btn) return;
    state.viewer.sprueSide = btn.dataset.side;
    for (const b of els.viewerSprueSideGroup.querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    if (state.mode === 'viewer') updateDisplayMesh(true);
  });

  els.viewerSprueDiam.addEventListener('input', () => {
    state.viewer.sprueDiameterMm = parseFloat(els.viewerSprueDiam.value);
    updateViewerSprueReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.viewerSprueLen.addEventListener('input', () => {
    state.viewer.sprueLengthMm = parseFloat(els.viewerSprueLen.value);
    updateViewerSprueReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.viewerSprueEmbed.addEventListener('input', () => {
    state.viewer.sprueEmbedMm = parseFloat(els.viewerSprueEmbed.value);
    updateViewerSprueReadouts();
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  els.viewerStandOnSprue.addEventListener('change', () => {
    state.viewer.standOnSprueBase = els.viewerStandOnSprue.checked;
    if (state.mode === 'viewer') updateDisplayMesh(true);
  });

  els.viewerIncludeVents.addEventListener('change', () => {
    state.viewer.includeVents = els.viewerIncludeVents.checked;
    if (state.mode === 'viewer') updateDisplayMesh(false);
  });

  // Bottom Viewport Toolbar
  els.materialGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mat]');
    if (!btn) return;
    state.viewport.materialPreset = btn.dataset.mat;
    for (const b of els.materialGroup.querySelectorAll('.tb-btn')) {
      b.classList.toggle('active', b === btn);
    }
    const isDraft = state.viewport.materialPreset === 'draft';
    els.draftLegend.classList.toggle('hidden', !isDraft);
    updateNavLegendVisibility();
    updateDisplayMesh(false);
  });

  els.pullAxisGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pull]');
    if (!btn) return;
    setPullAxisUI(btn.dataset.pull);
    const { geometry, scale } = getActiveGeometryAndScale();
    if (geometry) {
      updatePartingAndDraftUniforms(geometry, scale);
      updateMetricsUI(geometry, scale);
    }
  });

  els.toggleWireframe.addEventListener('click', () => {
    state.viewport.wireframe = !state.viewport.wireframe;
    els.toggleWireframe.classList.toggle('active', state.viewport.wireframe);
    updateDisplayMesh(false);
  });

  els.toggleParting.addEventListener('click', () => {
    state.viewport.showPartingPlane = !state.viewport.showPartingPlane;
    els.toggleParting.classList.toggle('active', state.viewport.showPartingPlane);
    partingPlaneMesh.visible = state.viewport.showPartingPlane;
  });

  els.toggleFlask.addEventListener('click', () => {
    state.flask.showFlask = !state.flask.showFlask;
    els.toggleFlask.classList.toggle('active', state.flask.showFlask);
    flaskGroup.visible = state.flask.showFlask;
  });

  els.toggleGrid.addEventListener('click', () => {
    state.viewport.showGrid = !state.viewport.showGrid;
    els.toggleGrid.classList.toggle('active', state.viewport.showGrid);
    gridGroup.visible = state.viewport.showGrid;
  });

  els.cameraGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cam]');
    if (!btn) return;
    fitCameraToActiveMesh(btn.dataset.cam);
  });
}

// ---------------------------------------------------------------------------
// Load any CLI-preloaded STL files from server.mjs (if present)
// ---------------------------------------------------------------------------
async function checkPreloadedFiles() {
  // Only query the local Node server endpoint when running locally
  const host = window.location.hostname;
  if (host !== '127.0.0.1' && host !== 'localhost') return;
  try {
    const res = await fetch('/api/preloaded');
    if (!res.ok) return;
    const list = await res.json();
    if (!Array.isArray(list) || list.length === 0) return;

    for (const entry of list) {
      const fileRes = await fetch(`/api/preloaded/${entry.index}`);
      if (!fileRes.ok) continue;
      const buf = await fileRes.arrayBuffer();
      addStlBuffer(entry.name, buf, buf.byteLength);
    }
    if (state.viewer.files.length > 0) {
      setMode('viewer');
    }
  } catch {
    // Running without CLI preloaded files (e.g., plain static hosting)
  }
}

// ---------------------------------------------------------------------------
// Resize & Render Loop
// ---------------------------------------------------------------------------
function resizeViewport() {
  const w = els.viewport.clientWidth;
  const h = els.viewport.clientHeight;
  if (w === 0 || h === 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, true);
  updateNavLegendVisibility();
}

const resizeObserver = new ResizeObserver(resizeViewport);
resizeObserver.observe(els.viewport);

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

// Boot
initUi();
rebuildFlaskOverlay();
updateViewerAdjustReadouts();
resizeViewport();
rebuildCreatorRing(true);
animate();
checkPreloadedFiles();
// Pre-warm Manifold-3D WASM kernel in background so Export STL is instantaneous
setTimeout(() => getManifoldModule().catch(() => {}), 800);
