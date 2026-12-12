# SEO Tools Pro

**The all-in-one SEO intelligence and productivity workspace for Chrome and Microsoft Edge.**

![Upgrade label](https://img.shields.io/badge/Upgrade-v6.9-2563eb)
![CRM](https://img.shields.io/badge/Linktool_CRM-v5.3-0d9488)
![Platform](https://img.shields.io/badge/Platform-Chrome_%26_Edge-334155)
![Manifest](https://img.shields.io/badge/Manifest-V3-orange)

SEO Tools Pro brings website analysis, link-building research, outreach, media processing, client management and reporting into a configurable browser extension. Built for SEO specialists and agency teams, it connects day-to-day website research with a local CRM, reusable outreach templates and dedicated workspaces.

**Current cumulative upgrade:** v6.9 — Smart Processing & Unified Architecture. **CRM:** v5.3 — Agency Command Center. The original `manifest.json` still declares `5.0.0`; the newer labels refer to incremental upgrades, not a new Web Store release. This documentation assumes the relevant patches have been installed in order.

## Contents

- [Quick start](#quick-start)
- [What's new in v6.9](#whats-new-in-v69)
- [Workspaces and tools](#workspaces-and-tools)
- [Linktool CRM](#linktool-crm)
- [Smart Image Processing](#smart-image-processing)
- [Task Center](#task-center)
- [Settings and customization](#settings-and-customization)
- [Optional integrations](#optional-integrations)
- [Architecture](#architecture)
- [Data, privacy and permissions](#data-privacy-and-permissions)
- [Testing and release status](#testing-and-release-status)
- [Troubleshooting](#troubleshooting)
- [Release history](#release-history)

## Quick start

### Install the extension

1. Obtain the complete extension source folder, including `manifest.json`, the original `icons/` folder, HTML pages, scripts, stylesheets and local assets. The upgrade ZIPs are patches, not complete installation packages.
2. Open `chrome://extensions/` in Chrome or `edge://extensions/` in Edge.
3. Enable **Developer mode**.
4. Select **Load unpacked** and choose the extension root (the folder containing `manifest.json`, originally referred to as `V10`).
5. Pin **SEO Tools Pro** to the browser toolbar. Open a normal HTTP(S) website and click the extension icon.

The default shortcut is **Ctrl + Shift + G** (macOS: **Cmd + Shift + G**). Customize browser-level shortcuts at `chrome://extensions/shortcuts` or `edge://extensions/shortcuts`.

### Update an existing installation

1. Copy the existing extension folder to a safe location. Export CRM, vault and template backups separately, and export important URL queues and preferences as needed.
2. Close the CRM, vault, processing and other extension workspace tabs. Apply the required patches to the existing extension root, replacing matching files and adding new files and asset folders.
3. For v6.9, start from the v6.8 Core Studio installation, with the latest prerequisite Settings, popup, shared UI, advanced tools, widget and CRM upgrades. Read `ARCHITECTURE-UPDATE.md` from the v6.9 patch for the exact prerequisites and rollback instructions.
4. Reload the **same installed extension** from the browser extension manager. Refresh open website tabs to remove older injected scripts. Reopen the workspaces and verify existing records before using real data.

Do not uninstall to update, clear all extension storage, or load a second copy expecting it to share the same saved data. The extension ID and browser profile affect access to stored records. Do not downgrade an IndexedDB schema or encrypted vault format without a compatible backup and recovery procedure.

### Choose a workspace

| What you want to do | Where to go |
| --- | --- |
| Find or launch a tool | Popup search, favorites or category navigation |
| Discover prospects and contact details | Link Builder profile / Page Discovery Studio |
| Inspect a site's SEO | Senior SEO profile / Core Audit Center |
| Review websites, prices and client history | Linktool CRM → Master Database |
| Import agency spreadsheets | CRM → Import Center or Connected Sheets |
| Compare client allocations and expenses | CRM → Client Budgets |
| Process several images | Smart Image Processing |
| Check a running batch | Task Center (inside the image studio) |
| Edit outreach messages | Resources → Template manager |
| Manage browser credentials | Password Vault |
| Learn how to use the extension | Resources → User guide |
| Explore the product | Resources → Landing page |

The native popup is designed for 800 × 600 CSS pixels. Use **Expand Workspace** for a larger resizable launcher that retains the original website as the tool target. Actual window size depends on the browser and display. Switch between Link Builder and Senior SEO for different task groupings; profile prompts and tool visibility are convenience features, not access-control boundaries.

The landing page can also be opened directly from the extension folder using `landing.html` (keep `landing.css`, `landing.js` and `landing-assets/` together), or through `chrome-extension://<extension-id>/landing.html`. The Guide and Landing Page have their own documented static directories and may not list the newest tools yet; the popup is the current catalog.

## What's new in v6.9

| Improvement | Current implementation |
| --- | --- |
| Smart Image Processing | A standalone batch image editor with a reusable processing sequence and ZIP output |
| Central tool registry | 101 catalog identifiers, including tools, external apps, resources and utility actions; existing 99 identifiers retained |
| Shared lazy loader | Dependency-aware injection, reuse of loaded bundles, and serialized launch handshakes per tab |
| Web Worker | Dedicated worker for image decoding, transformation, encoding and ZIP creation |
| Task Center | Persistent summaries, progress, cancellation requests, failure counts and interrupted-task detection for image jobs |

This is an architectural foundation, not a full per-tool modularization or extension-wide worker migration. No new manifest permissions were introduced by v6.9. The main core and advanced JavaScript bundles remain intact.

## Workspaces and tools

The registry contains 101 catalog identifiers, **not 101 independent processing engines**. Related legacy actions remain recognized for compatibility, and the popup groups selected actions into consolidated workspaces. The following is an overview of the current catalog.

### Research, prospecting and outreach

- **Page Discovery Studio:** searchable links, unique outbound domains, email contacts and social destinations in one workspace. The original Email Extractor, Social Media Finder, Advanced Link Extractor and Outbound Domain Extractor actions open their corresponding views. Supports filtering, pagination, copying and CSV export. Scans the current rendered document, not the entire site; entered form values are excluded from email extraction.
- **Prospecting:** Auto Prospect Scraper, Guest Post Pages, Find Blog Page, Link Prospect Finder, Resource Page Finder, Search Operators, Deep SERP Scraper and Google Maps Result Capture. The Auto Prospect Scraper checks the five legacy CRM collections before adding eligible prospects.
- **Outreach:** contact-form filler, initial pitch and negotiation templates, first/second follow-ups, final notice, referral requests, article submission and withdrawal utilities. Review generated messages, destinations and form values before sending or submitting anything.
- **Finance:** advance and payment request templates (PayPal/GCash), webmaster invoice, bulk currency converter and currency symbols. These are productivity utilities, not automatic payment services.

### Technical and on-page SEO

- **SERP Preview & Meta Debugger Pro:** live title and meta-description editing, desktop/mobile search preview, keyword highlights, estimated text widths, canonical editing, observed-page audit and generated HTML/JSON. Draft checks are separate from actual page metadata. Search appearances are approximations, not a promise of how Google will display the page.
- **URL Studio:** Unicode-aware slug generator and URL optimizer. Optional stop-word removal, length guidance and numeric-word handling. Query parameters and fragments are preserved by default. Suggestions do not change site URLs or configure redirects.
- **Site Structure Visualizer / Architecture Explorer:** heading hierarchy, interactive path grouping, internal/external links, image and asset findings, metadata, semantic structure and DOM analysis. This is page-level analysis and linked-destination exploration, not a verified full-site crawler.
- **Core Audit Center:** select external checks such as PageSpeed Insights, Rich Results Test and schema validation; robots.txt and sitemap utilities. Deep sitemap search is retained.
- **Link Highlighter:** distinguish regular follow, nofollow, sponsored and UGC links with color and outline styles; filter internal/external links and track dynamic changes. Attribute detection does not guarantee ranking value.
- **Mobile Usability Inspector and Multi-Device Emulator:** viewport, font-size, target-size and overflow heuristics, plus responsive testing. These are not official Google usability results.
- **Additional utilities:** broken-link checker, hreflang generator, HTML Cleaner & Preview, Wayback Machine, WHOIS, Pingdom, AMP check, publication-date check, color and typography inspection, and social card preview.

### Content, design and reporting

- **Text Compare Pro:** side-by-side and unified word/line differences, case/whitespace options, change navigation, readability, topic gaps, structure and exports. The difference view has bounded comparison limits (up to 2,200 tokens or 1,500 lines); partial comparisons are flagged.
- **Content tools:** Keyword Density, SEO Title Generator, AI Meta Generator, AI Alt Text Generator, Pitch Topic Generator, local keyword and citation utilities, Social Post Scheduler and SOP/audit checklists. AI output requires review; scheduler functionality is not a promise of automatic social-network posting.
- **Design Studio Pro:** template-based featured image, logo and app icon editors with canvas presets, palettes, inspector tabs, undo/redo, zoom, safe-area guides and scaled PNG/JPEG/WebP export. It is not a freeform layer editor; editing history is session-only.
- **Media utilities:** Image Resizer, Smart Cropper, Image Filters, Watermark Engine, Image Converter, WebP Optimizer, EXIF Stripper, Base64 Encoder, Stock Media Explorer, Auto Featured Image, Auto H2 Article Images, Image OCR, Bulk Image Downloader and On-Page Image Audit. The individual tools remain available alongside the new batch studio.
- **Reporting:** Client Report Builder, Keyword Rank Tracker, domain metric shortcuts, manual audit checklists and screenshot utilities. Rank observations, estimated metrics and external provider results depend on their available data; they are not a proprietary backlink or keyword index.

### Standalone management workspaces

| Workspace | Highlights |
| --- | --- |
| Linktool CRM | Website inventory, client requirements, pricing history, outreach, placements, budgets and connected spreadsheets |
| Bulk URL Opener | Review URL/Domain columns, normalize duplicates, filter CRM matches, select entries, open in delayed batches and retry failed tabs |
| Options & Template Manager | 13 protected built-in templates, editable custom copies, searchable library, variable insertion, live preview and JSON import/export |
| Password Vault | Local encrypted credential storage, categories, generator, security-health review, auto-lock, backup and restore |
| Settings | Themes, fonts, density, presets, favorites, visibility, shortcuts, personas, widget preferences and API configuration |
| User Guide and Landing Page | Task-based documentation and a product tour with local demonstration screenshots |
| Smart Image Processing and Task Center | Batch media pipeline, worker processing, output download and task summaries |

### Floating Command Dock

The optional widget shows page and domain signals with a compact, centered dock, top/bottom positioning, scale, opacity, minimize/restore and theme-aware controls. Link Builder mode exposes qualification, pricing, outreach and link highlighting; Senior SEO mode exposes technical information and audit actions. The CRM inspector shows matching collections and recorded prices/accounts. Blacklist membership takes priority and blocks new outreach actions through the widget. A spreadsheet **Pass** means excluded, not necessarily a confirmed PBN. Indexability signals are browser-side observations, not confirmed Google indexing.

## Linktool CRM

**v5.3 — Agency Command Center** organizes website research, outreach and delivery, clients and finance, data connections, and administration. The Overview has Summary, Database Intelligence, Client Performance, Outreach & Tasks, and Backlink Health views.

### Website and client intelligence

- Unified Master Database navigation, advanced filters, customizable columns, saved views and website detail drawers. The original price-history editor remains available.
- Historical DA, DR, organic traffic, pricing, contact details, client usage and qualification observations. Extra connected-source fields (AS, TF, SS, Updated Price and BuzzStream) are retained in the latest source snapshot and exposed through the Price & Metrics drawer or source export.
- Client Prospect Matching with configurable SEO thresholds, niche, country, historical price, client-specific exclusions, approval requirements and previous-use checks. Blacklisted and Pass-qualified sites are excluded from recommendations.
- Negotiations, campaigns, follow-up tasks, contacts, activity history, duplicate review, trash/recovery and versioned backups. The campaign board and legacy outreach collections remain distinct.
- Backlink Manager records the actual published URL, destination, anchor, expected link attributes, date and recorded cost. On-demand HTML verification reports found, changed, not found, unavailable or unverified results. A missing HTML link is not conclusive evidence that a backlink is permanently lost.

### Spreadsheet imports

Use **CRM → Import Center** for CSV, TSV, TXT, pasted cells or direct `.xlsx` upload. For Excel, select a worksheet, preview the field mappings, review validation and choose an import mode. The original 16 meaningful Master Database fields are supported, including Account Name, Country, Niche, Domain, DA, DR, OT, Contact Details, Note, original price, USD Conversion, Status, Remarks, SEO, Email Account and Date Checked/USED.

Every valid domain is retained in Master Database history. Secondary routing follows these rules:

| Account Name | Status | Destination |
| --- | --- | --- |
| Closed Deal | Approved | Master Database + Closed Deals |
| Closed Deal | Pass | Master Database + Blacklist |
| Named client | Approved | Master Database + client usage history |
| Any account | Pass | Master Database + Blacklist |

Pass takes priority for the same row. A domain can retain historical Closed Deal entries from other rows while being blocked by the blacklist. Named-client placements do not automatically become Closed Deal rows. Smart Merge skips unchanged observations and retains legitimate repeat prices and transactions. Format changes can create additional observations; preview before switching sources. Existing records are not deleted simply because a source row is removed.

Excel files are parsed locally. Standard unencrypted OOXML `.xlsx` is supported up to 32 MB compressed, 50,000 nonempty data rows and 256 columns, subject to archive limits. Formulas are not recalculated; cached values are used where available. Legacy `.xls`, `.xlsm`, encrypted workbooks and exact custom display formatting are not supported.

### Connected Sheets

Open **CRM → Connected Sheets**. Three agency sources are preconfigured in the CRM v5.2+ integration:

| Source | What it contributes |
| --- | --- |
| Master Database | Website history, pricing, qualifications and extra source fields |
| Budget Tracker | Webmaster fee expense ledger, reporting periods and specialist details |
| Clients Tracker | Account metadata, target market, niche, deliverables, average link fee and required links |

1. Click **Pull & review** for one source or **Pull all & review** for all three.
2. Review source mappings, validation warnings and currency conventions.
3. Apply each source separately. A local CSV export can be uploaded if the public endpoint is unavailable.

Public CSV pulls do not require an OAuth token when anonymous access works. For private Master Database sheets, the authenticated Import Center uses a short-lived Google Sheets read-only OAuth access token entered locally and an explicit A1 range. Tokens are not saved by that connector. No automatic sign-in, token renewal, scheduled sync or write-back is included. Keep sensitive sheets private and use organization-approved authorization. See `CRM-5.1-UPDATE.md`, `CRM-5.2-UPDATE.md` and `CRM-5.3-UPDATE.md` for detailed setup and recovery behavior.

The Master Database preserves historical observations; expense and client source snapshots reflect the latest applied data. Client matching normalizes case and whitespace, not arbitrary aliases. Unmatched names, ambiguous periods and unknown costs require review. Repeated expense rows are retained because the source has no transaction IDs. CSV exports may not retain embedded hyperlink destinations or formulas.

### Client budgets

Create manual allocations by client, reporting month and currency in **Client Budgets**. Estimated client budgets from the Clients Tracker (average fee × required links) are planning references, not approved allocations.

- Use the synced expense ledger or manually recorded backlink costs as the selected cost source, never both automatically. The Overview uses the synced ledger when available, otherwise manual placement costs.
- Keep currencies separate; no automatic FX conversion. Manual placement costs are grouped by publication month, and source expenses by their recognized reporting period. Ambiguous periods are unassigned.
- Review utilization, remaining allocation, over-budget groups, unbudgeted costs and unknown fees; export a monthly CSV report. Imported quotes do not count as actual expenses. The ledger alone does not prove a payment was completed.

### Backup and recovery

Export a complete CRM JSON backup (encrypted export recommended) before imports or upgrades. The Backup Center includes existing legacy collections and IndexedDB records. Import snapshots are recoverable, but restoring can also undo subsequent changes. Close other editing tabs during imports or restoration. The CRM still uses a staged hybrid architecture; a complete single-source-of-truth IndexedDB migration and independently verified cross-store atomicity are not implemented.

## Smart Image Processing

Open **Smart Image Processing** from popup search or **Processing & Tasks** in either profile. This standalone workspace supports JPEG, PNG and WebP inputs.

1. Add files by selecting or dropping them into the workspace.
2. Choose original size, custom dimensions or presets (including 625 × 445, 1200 × 630 and 1080 × 1080). Select fill/center crop, contain or stretch.
3. Optionally adjust brightness, contrast, saturation, grayscale and a text watermark.
4. Choose WebP, JPEG or PNG; set quality and optional target KB for supported formats. Enable SEO-friendly filenames if needed.
5. Save the configuration as your default, then select **Process images**. Review original/result previews and file sizes.
6. Download individual files or the combined ZIP. Cancel or retry incomplete images if necessary.

Outputs are new files; original files are never overwritten. Re-encoding does not copy original EXIF metadata and may flatten animations or omit source color profiles. Target file size is best effort, not a guarantee. PNG does not use the lossy quality or target-size controls. Keep the studio open until processing is complete and download results before closing it.

| Processing limit | Value |
| --- | ---: |
| Files per batch | 100 |
| File size | 20 MB each |
| Total input | 200 MB |
| Decoded source image | 40 megapixels (checked after decode) |
| Output image | 16 megapixels |
| Maximum output dimension | 8,192 px |
| Output queue / ZIP | 200 MB |
| Operation timeout | 90 seconds |

A dedicated Web Worker uses `createImageBitmap` and `OffscreenCanvas` to process one image at a time, reducing main-thread work. The browser must support those APIs. Worker separation is not a measured claim of faster overall processing or zero memory usage.

## Task Center

Available through popup search or the image studio, the Task Center shows task IDs, status, progress counts and timestamps for participating batch jobs. States include running, completed, partial, failed, cancelled and interrupted. Tasks report a heartbeat every 15 seconds; an active summary without a heartbeat for two minutes is treated as interrupted, including possible browser suspension.

- Cancellation terminates the image worker while retaining completed outputs; retry incomplete files using the currently selected options.
- Job summaries persist in `chrome.storage.local`. Images, filenames and output blobs are not persisted in the task ledger. The image queue itself is session-only.
- Closing or reloading the owning page interrupts the job. There is no automatic resume or service-worker background image processing.
- Finished history can be cleared. Legacy tools, CRM imports, crawlers and audits are not yet integrated into the Task Center.

## Settings and customization

Open **Settings** from the launcher or the browser's extension options. The eight sections cover Appearance, Popup & Navigation, Tool Library, Outreach Profiles, Floating Widget, Automation & Defaults, Integrations, and Backup & Preferences.

- Light/dark themes, ten base palettes, custom primary and accent colors, up to eight saved appearance presets, typography, compact/comfortable/spacious density and motion controls.
- Shared modal opacity, backdrop blur, notification duration and position; direct grid/list layout and theme controls in the popup.
- Searchable tool visibility, favorites and ordering, recent-history controls, contextual suggestions and keyboard shortcuts.
- Outreach personas, payment defaults, API provider configuration, widget positioning and excluded domains.

Save commits preferences. Settings and the launcher share schema defaults and react to storage changes; unrelated unsaved edits are retained and conflicting edits are flagged. Supported shared dialogs use the same preferences. Standalone pages and specialized interfaces may apply only a subset of global settings; the landing page has its own theme preference. Chrome sync quotas and account sync delays still apply. Tool hiding and profile selection are not security permissions.

Preference export/reset is intentionally separate from CRM, templates, vault, personas and API credentials. The preferences export is not encrypted; keep it private if it contains internal configuration.

## Optional integrations

Many tools work with local files and the current webpage. Other actions require an internet connection and may require provider credentials, account access or applicable quotas.

| Integration | Purpose |
| --- | --- |
| Gemini / Groq | AI-assisted outreach, metadata, topics and other supported text generation |
| Pexels / Pixabay | Stock media search and supported image workflows |
| Firecrawl / ScraperAPI | Supported external page retrieval and scraping tools |
| OCR.space | OCR requests in supported image extraction workflows |
| Google Sheets | Connected CRM sources, authenticated Master import and legacy optional backup integration |
| DNS and external SEO services | MX-record checks, audits, metrics and other external requests |
| Pwned Passwords | Explicit optional vault breach checks |

Configure required provider values under **Settings → Integrations**. Review the destination, data being sent, costs, terms and organizational policy before using external services. An MX record only indicates mail infrastructure, not that a specific mailbox exists. AI-generated content and provider estimates are not independently verified facts.

The legacy Google Sheets backup action does not capture the complete IndexedDB CRM. Use the CRM Backup Center for comprehensive CRM backup/export. Do not publish confidential sheets or deploy an unauthenticated public backup endpoint merely to enable synchronization.

## Architecture

A Manifest V3 extension built with HTML, CSS, vanilla JavaScript and browser APIs. There is no new required hosted backend for the local features.

```mermaid
flowchart TD
    P[Popup / Expanded Workspace] --> R[Tool Registry]
    S[Settings] --> R
    B[Background Service Worker] --> R
    R --> L[Shared Tool Loader]
    W[Floating Widget / Context Menu] --> L
    L --> C[Content Router]
    C --> U[Shared UI Utilities]
    C --> K[Core Tool Bundle]
    C --> A[Advanced Tool Bundle when required]
    P --> I[Smart Image Processing]
    I --> IW[Dedicated Image Worker]
    I --> T[Task Manager / Task Center]
    P --> D[Linktool CRM]
    D --> DS[IndexedDB + Legacy Chrome Storage]
```

### Source organization

| File or family | Responsibility |
| --- | --- |
| `manifest.json` | Manifest V3 configuration, entry points, browser permissions |
| `tool-registry.js` | Catalog IDs, labels, categories, studio aliases and routing metadata |
| `tool-loader.js` | Dependency-aware per-tab injection and launch handshakes |
| `background.js`, `content.js` | Service worker, tool dispatch, content routing and external service bridges |
| `popup.html`, `popup.js`, `popup-launcher.css`, `popup-catalog.js` | Native and expanded launcher; compatibility catalog adapter |
| `settings.html`, `settings.js`, `settings.css`, `settings-fields.js`, `settings-directory.js` | Settings, shared defaults and registry-backed directory adapter |
| `utils.js` | Shared Tool Studio UI, utilities and theme handling |
| `seo-tools.js`, `tools-advanced.js` | Core and advanced tool bundles |
| `widget.js` | Floating command dock and live page intelligence |
| `database.html`, `database.js`, `database-engine.js`, `database-*.js` / CSS | CRM engine, workflows, imports, budgets, connected sources and reporting |
| `workspace-studio.css`, `workspace-studio.js` | Shared standalone appearance layer |
| `image-batch.html`, `image-batch.css`, `image-batch.js` | Batch image editor and worker controller |
| `image-worker.js`, `task-manager.js` | Image processing, ZIP generation and task summary tracking |
| `bulk-url-opener.*`, `options.*`, `password-manager*` | URL queue, template editor and vault |
| `guide.*`, `guide-assets/`, `landing.*`, `landing-assets/` | Documentation and product presentation |
| `icons/` | Original extension icons referenced by the manifest |

The registry drives popup, Settings, context-menu labels and routing metadata; Guide and Landing Page still have static directories. The loader detects missing dependencies and loads the core bundle as needed, with the advanced bundle only for applicable actions. Individual legacy tools are not split into independent modules yet. The content scripts and shared utilities may already be present during ordinary browsing.

## Data, privacy and permissions

SEO Tools Pro is **local-first, not network-free**. It can inspect webpages, store browser data, and communicate with configured external services. Avoid storing or sending information your organization does not permit.

| Data | Storage / protection |
| --- | --- |
| Preferences, custom templates and API configuration | Existing `chrome.storage.sync`; browser-account synchronization may apply |
| CRM | Legacy `chrome.storage.local` collections plus IndexedDB (`linktool-crm-v3`, schema 6 in CRM v5.3); not encrypted at rest by default |
| CRM backup files | JSON or optional encrypted backup export; keep both confidential |
| URL queue | Extension-page localStorage, with saved URL and opening states |
| Password Vault | Encrypted extension-page localStorage; not synchronized to the cloud by the vault |
| Image jobs | Session-memory files and outputs; separate local task summaries |

### Password Vault security

The v4.8 vault uses AES-256-GCM, PBKDF2-SHA256 with 600,000 iterations, a random salt and fresh IVs for saves. New or changed master passwords require at least 12 characters. Legacy vaults migrate after successful unlock; the old vault version cannot read the newer format. Preserve an original encrypted backup before updating. Unlocked values exist in memory, and encryption is not protection from a compromised browser, extension or operating system. Clipboard contents may persist after locking. Breach checking is opt-in and sends a hash prefix to the external Pwned Passwords service; unchecked and negative results do not guarantee safety. There is no password recovery or independent security audit.

API keys are masked in Settings but are not encrypted by the Password Vault. Use appropriate restricted keys and an organization-approved browser profile. Avoid sensitive pages or disable the widget for excluded domains. Do not use hidden tools or the Senior SEO prompt as a security boundary.

### Manifest permissions

| Permission | Purpose |
| --- | --- |
| `activeTab` | Work with the current tab when authorized |
| `tabs` | Identify target tabs, open workspaces and manage URL opening |
| `clipboardWrite` | Copy generated content, values and code |
| `storage`, `unlimitedStorage` | Save preferences and local extension data; sync quotas still apply |
| `scripting` | Inject and execute supported tool scripts |
| `alarms` | Existing scheduled/keepalive-related extension operations |
| `contextMenus` | Right-click favorite tools |
| Host permission `<all_urls>` | Broad website and supported network access, including content scripts on matching pages |

The current permissions are broad. They should be reviewed before wider distribution. Website inspection, link checks, DNS queries, stock search, AI, OCR, public Sheets pulls, and other external operations can produce network traffic. Do not assume all activity is offline or that only explicitly generated content ever leaves the browser.

## Testing and release status

This is a cumulative development build distributed as incremental patches. The v6.9 upgrade includes `tests/registry-loader.test.cjs`; the CRM cumulative archive includes command-center, connected-source and budget/spreadsheet tests.

Run the v6.9 registry/loader regression test from the extension root if the test file is retained:

```sh
node tests/registry-loader.test.cjs
```

For CRM tests, use the supplied CRM update notes and original test fixtures/CSV exports where required. Keep agency data outside source control.

| Validation area | Status |
| --- | --- |
| Updated JavaScript syntax | Reported passing in patch tests |
| Registry and dependency routing | Simulated Chrome API tests passed |
| Image processing, WebP dimensions and ZIP integrity | Isolated Chromium worker tests passed with synthetic images |
| CRM import routing, duplicate prevention and budgets | Regression tests against provided exports and simulated storage passed |
| Representative interface, theme and navigation tests | Passed in isolated Chromium fixtures |
| Live installed Chrome/Edge end-to-end tests | Outstanding |
| Real IndexedDB upgrade/backup restoration and live Google Sheets access | Outstanding |
| Installed worker CSP, actual cross-window cancellation and external APIs | Outstanding |
| Independent security audit and performance benchmarks | Not performed |

Test with a disposable profile or backed-up data before production rollout. Verify that the full set of applied patches is compatible and that the original icon files and required assets exist. This README describes implemented features and reported patch-level testing; it is not a claim that every tool has passed a unified live-extension regression suite.

## Troubleshooting

| Issue | What to check |
| --- | --- |
| Extension will not load | Confirm `manifest.json`, original icons and every referenced script/CSS/asset are present in the selected folder. Check the extension manager's Errors panel. |
| A tool fails to open after an update | Reload the same extension, refresh the website tab, and retry on a supported HTTP(S) webpage. Restricted browser pages cannot be analyzed normally. |
| Popup appears clipped | Confirm the latest launcher stylesheet and popup files are installed; use Expand Workspace if more space is needed. |
| Shortcut does not work | Check the extension shortcuts page for conflicts and assigned key combinations. |
| Settings appear out of sync | Save changes, reopen the workspace, verify shared settings files and inspect storage errors. Some specialized pages honor only selected settings. |
| Widget obstructs a website | Minimize it, change position/scale, or exclude the domain in Settings → Floating Widget. |
| API key or request error | Check the provider configuration, network access, key restrictions, quotas and applicable authorization. |
| Google Sheets cannot pull | Verify public CSV access or authorized API access. Check the worksheet/range, use a fresh token if needed, or load a CSV locally. Review before applying. |
| Imported costs or client names appear wrong | Review month, currency, missing fees and unmatched account labels; do not merge uncertain values or guess allocations. |
| Bulk opener skips a website | Inspect CRM membership and selection. Known domains are skipped by default; blacklisted and invalid URLs remain blocked. Exact host matching treats different subdomains separately. |
| Image job interrupted | Keep the owner tab open, check limits and worker support, and retry incomplete files still in the queue. Task history cannot recover discarded image blobs. |
| CRM database upgrade is blocked | Close other CRM tabs, reopen the latest version and inspect errors. Never reset storage as a first troubleshooting step. |
| Vault will not unlock | Use the correct master password and compatible encrypted backup. There is no reset that recovers lost credentials. |

## Release history

Module version labels are independent. These entries summarize the cumulative upgrade line rather than listing every intermediate patch.

| Upgrade | Highlights |
| --- | --- |
| Original 5.0.0 manifest | Manifest V3 extension, SEO tools, widget, CRM, settings and standalone utilities |
| CRM 3.x–4.x | IndexedDB workspace additions, smart imports, duplicate prevention, analytics, history and campaign features |
| 4.4–4.9 | Unified tool UI, Template Manager, Guide, Bulk URL Opener, Password Vault and Landing Page redesigns |
| 5.0–5.8 | Settings customization, larger popup and expanded workspace, two-way preferences, Tool Studio and standalone workspace styling |
| 5.9–6.3 | Site Structure / Architecture Explorer, Text Compare, Design Studio and advanced image/SEO workspaces |
| 6.4–6.6 | Widget intelligence and floating command dock, Landing Page shortcut |
| CRM 5.0–5.3 | Client matching, backlink records, pricing/metrics, XLSX import, budgets, Connected Sheets and Agency Command Center |
| 6.7–6.8 | Search Appearance Studio, Core Studio, Page Discovery and URL Studio consolidation |
| **6.9** | **Smart Image Processing, shared registry, dependency loader, Web Worker and Task Center** |

### Planned / not yet implemented

Further per-tool code modularization, full transactional CRM migration, scheduled spreadsheet and backlink synchronization, client alias management, extension-wide task integration, verified website-wide crawling and team cloud collaboration. These are future work, not bundled features.

## Support and attribution

Created for **SearchWorks.ph** — [searchworks.ph](https://searchworks.ph). Original README attribution: **Jonathan Harris**.

When reporting an issue, include the browser/version, extension manifest version, applied patch labels, affected tool, reproduction steps and sanitized console errors. Do not include passwords, API keys, client spreadsheets or confidential CRM records.

The original README stated MIT licensing; verify the actual repository license before redistributing. No license file or confirmed public GitHub repository was supplied with the source material.

---

**SEO Tools Pro** · Local-first SEO productivity · v6.9 cumulative upgrade · Manifest V3
