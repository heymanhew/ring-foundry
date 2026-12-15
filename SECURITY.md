# Security Policy

## Privacy & Architecture

**Ring Foundry Studio** runs **100% client-side** in your browser:

- Imported `.stl` files are parsed and modified strictly in browser memory — nothing is uploaded to any server.
- The app uses no tracking cookies, analytics, external APIs, or user accounts.
- The optional local server ([`server.mjs`](./server.mjs)) binds strictly to `127.0.0.1` (localhost) and enforces directory-boundary checks (`DIST_DIR + path.sep`) when serving files.

## Supported Versions

| Channel / Branch | Supported |
|---|---|
| `stable` (live at `heymanhew.github.io/ring-foundry/`) | Yes |
| `main` (Dev Mode at `heymanhew.github.io/ring-foundry/dev/`) | Yes |
| Older tags (`v1.0`, `v2.0`) | No (please update to latest) |

## Reporting a Vulnerability

If you discover a security issue (for example, an XSS vector via crafted STL filenames/headers, path traversal in `server.mjs`, or a vulnerable dependency):

1. **Please do not open a public GitHub issue** with exploit details.
2. Report it privately using GitHub's **Security → Advisories → Report a vulnerability** feature on [heymanhew/ring-foundry](https://github.com/heymanhew/ring-foundry/security), or contact `@heymanhew` directly.
3. Include steps to reproduce and the affected file/branch.

We will acknowledge reports promptly and coordinate a fix before public disclosure.
