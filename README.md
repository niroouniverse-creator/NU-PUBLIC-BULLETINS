# N.U Public Bulletins — Content Source

This repository is a machine-readable, content-only source for the single N.U public website: N.U Library.

It is not a website, application, visitor entry point, or independent user experience. The canonical visitor experience is:

https://niroouniverse-creator.github.io/NU_LIBRARY/

## Content
- Machine-readable catalogue: index.json
- Featured notices and discovery banners: banners/
- Public boards: boards/
- Public policies: policies/
- Public guides: guides/
- Public records and approved assets: records/ and assets/
- Data contracts: schemas/

The N.U Library runtime reads the approved public index and renders these materials inside its single page, shared navigation, translation layer, accessibility preferences and document reader.

## Boundaries
- Do not add index.html, an app shell, site CSS, site JavaScript, a second translation engine, a second service worker or a competing public website here.
- Keep this repository as canonical public content only. The separate private operational archive remains private.
- Do not add unpublished, private, confidential, NUGS-only or unapproved data.
- Preserve attribution, publication status, provenance and rights notes.
- A public listing does not amend Canon, transfer ownership or grant reproduction/adaptation rights.
- The root N.U Library is the only supported visitor entry point.

## Automation and refresh
The N.U Library reads the public index on visit, so approved content updates become visible on subsequent visits without copying data or rebuilding a second site. Scheduled maintenance audits are managed separately; they do not publish drafts automatically.
