# N.U Public Bulletins

A public discovery layer for Niroo Universe (N.U). This repository publishes concise, attributable notices and indexes—not private working material or full copies of third-party works.

## Featured notices
1. [N.U — Niroo Universe: Foundational Public Introduction](banners/featured-nu-introduction.md)
2. [N.U Discovery Atlas](banners/featured-nu-discovery-atlas.md)
3. [N.U Open Creation Standards & Seed to Product](banners/featured-nu-standards-and-seed-to-product.md)
4. [N.U Public Protocols for Models and Creators](banners/featured-public-protocols.md)
5. [N.U SEO Team: Public Production Protocol](banners/featured-seo-protocol.md)
6. [N.U Quarantine, Archive Identity and Conflict Control](banners/featured-quarantine-and-archive-protocol.md)
7. [N.U Public Team and Acknowledgments Chart](banners/public-team-chart.md)
8. [N.U Narrative & Creative Product Research](banners/featured-nu-narrative-creative-products.md)
9. [Latest Public N.U Works & Creator Resources](banners/featured-latest-publications-2026-11.md)

## Boards
1. [N.U Discovery Atlas](boards/discovery-atlas.md)
2. [Announcements](boards/announcements.md)
3. [Media Publications](boards/media-publications.md)
4. [Independent Stories and Creator Works](boards/independent-stories.md)
5. [Future & Development Proposals](boards/future-development-proposals.md)
6. [Creator Opportunities](boards/creator-opportunities.md)
7. [N.U Public References](boards/nu-public-references.md)
8. [Independent Publications](boards/independent-publications.md)
9. [Public Keyword and Discovery Index](boards/public-keyword-index.md)

## Creator and model protocols
- [N.U Public Protocol Registry](https://github.com/niroouniverse-creator/N.U-Protocol-Registry)
- [N.U Public Index](https://github.com/niroouniverse-creator/N.U-Public-Index)
- [SEO and Media Publication Protocol](https://github.com/niroouniverse-creator/N.U-Protocol-Registry/blob/main/protocols/NU-SEO-AND-MEDIA-PUBLICATION.md)
- [Quarantine and Conflict-Control Protocol](https://github.com/niroouniverse-creator/N.U-Protocol-Registry/blob/main/protocols/NU-QUARANTINE-AND-CONFLICT-CONTROL.md)
- [Creator Review and Recognition Protocol](https://github.com/niroouniverse-creator/N.U-Protocol-Registry/blob/main/protocols/NU-CREATOR-STATUS-AND-RECOGNITION.md)

## Rules
- Publication/listing on connected official N.U public network surfaces is team-approved for network inclusion. This does not by itself change Canon, ownership, licensing or reproduction rights, or imply blanket endorsement.
- Keep raw intake, personal data, credentials, confidential material, and unreviewed claims out of this public repository.
- Prefer metadata, short summaries, attribution, and links to authorized source locations.
- Preserve provenance and status history in the appropriate private infrastructure; publish only minimum necessary discovery metadata.
- Independent/community work remains independent as a work unless separately accepted as an N.U reference or official N.U production; listing it in the official network is team-approved for network inclusion only.
- A failed retrieval alone is not proof that a work was deleted; follow the [Link Availability and Reappearance Policy](policies/link-availability-and-reappearance.md).
- Git commit history persists. This repository is not a history-free or guaranteed short-memory store.

## Public/private boundary
The central Gateway and specialist processing repositories are not assumed public. This public bulletin repository and the public protocol/index repositories are the creator-facing discovery layer. No private repository content is mirrored here.

## Machine-readable index
See [index.json](index.json) and [CHANGELOG.md](CHANGELOG.md).

## Automation status
A daily scheduled audit is configured to inspect connected N.U sources and public discovery surfaces. It is not a continuous crawler or automatic restoration service; drafts are not published, and public changes remain evidence-gated and individually verified.


## GitHub Pages public gateway

The repository root contains the public-facing static gateway (`index.html`, `assets/site.css`, `assets/site.js`). It reads the bulletin boards, featured notices and policies from this repository, then reads the public machine-readable indexes from `N.U-Public-Index` and `N.U-Protocol-Registry`. It does not fetch private repositories or mirror complete third-party works.

To publish the gateway, enable **Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)`**. Save the setting. The site entry point is `index.html`; no build framework or dependency installation is required. GitHub Pages activation and the resulting live URL must be verified in repository settings after the owner enables it.
