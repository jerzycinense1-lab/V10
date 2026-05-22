<p align="center">
  <img src="https://img.shields.io/badge/Version-5.0.0-blue?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Version">
  <img src="https://img.shields.io/badge/Platform-Chrome_%26_Edge-green?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Platform">
  <img src="https://img.shields.io/badge/Manifest-V3-orange?style=for-the-badge" alt="Manifest V3">
  <img src="https://img.shields.io/badge/Tools-90+-red?style=for-the-badge" alt="90+ Tools">
  <img src="https://img.shields.io/badge/AI-Gemini_%7C_Groq_%7C_Ollama-purple?style=for-the-badge&logo=googlegemini&logoColor=white" alt="AI Powered">
</p>

<br>

<div align="center">
  <h1>🛠️ SEO Tools Pro</h1>
  <h3>The Ultimate Search Marketing Powerhouse — 90+ Tools. One Extension. Zero Limits.</h3>
</div>

<br>

<p align="center">
  <img src="https://raw.githubusercontent.com/yourusername/seo-tools-pro/main/assets/demo-banner.gif" alt="SEO Tools Pro Demo" width="800">
</p>

<br>

<p align="center">
  <i><b>Stop juggling 20 tabs. Stop copy-pasting between tools. Start dominating search.</b></i><br>
  <i><b>SEO Tools Pro</b> consolidates your entire SEO workflow into a single, beautiful, keyboard-driven interface — supercharged by Generative AI and built on a lightning-fast, zero-bloat architecture.</i>
</p>

<br>

---

## 🌟 What's New in Version 5.0.0?

We completely rebuilt SEO Tools Pro from the ground up to be faster, smarter, and infinitely customizable.

* 🚀 **Perfect Zero-Bloat Architecture:** Achieved a perfect 10/10 performance score. Tools are now strictly lazy-loaded via dynamic injection. The extension uses **0MB of background memory** during your normal browsing.
* 🎛️ **Global Settings Workspace:** A brand-new, full-page settings dashboard to configure your entire SEO environment.
* 🎭 **Sender Personas:** Create infinite outreach identities (Name, Email, Phone, LinkedIn) and switch between them. The active persona automatically populates your AI pitch writers and contact form fillers.
* 🔌 **Custom LLM Endpoints:** Bring your own API keys for Gemini, Anthropic (Claude), Groq, or even route local models via Ollama and LM Studio for completely free, private AI analysis.
* 🎈 **Advanced Widget Control:** You can now scale the floating widget (85% to 115%), set idle opacity, enable smart auto-hide on scroll, and blacklist specific domains (like your CRM) where it should never inject.

---

## 🎯 The SEO Tools Pro Difference

<table align="center">
  <tr>
    <td width="50%" align="center">
      <h3>😫 The Old Way</h3>
      <br>
      ❌ 10+ browser tabs open at once<br>
      ❌ Manual copy/paste chaos<br>
      ❌ Disconnected, resource-heavy extensions<br>
      ❌ Generic, easily-ignored outreach emails<br>
      ❌ Storing target domains in messy spreadsheets
    </td>
    <td width="50%" align="center">
      <h3>😎 The SEO Tools Pro Way</h3>
      <br>
      ✅ <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> — Everything in one popup<br>
      ✅ AI reads the live page & writes personalized emails<br>
      ✅ Built-in encrypted Database & Password Vault<br>
      ✅ Role-based UI: Link Builder vs Senior SEO<br>
      ✅ Floating mini-widget for live page intelligence
    </td>
  </tr>
</table>

<br>

---

## 🚀 Quick Start & Installation

Because this tool utilizes powerful scraping and local database capabilities, it requires developer mode for installation.

```bash
# 1. Clone or download the repository
git clone [https://github.com/yourusername/seo-tools-pro.git](https://github.com/yourusername/seo-tools-pro.git)

# 2. Navigate to your browser's extension manager
#    Chrome: chrome://extensions/
#    Edge: edge://extensions/

# 3. Enable "Developer mode" (toggle in top-right corner)

# 4. Click "Load unpacked" and select the downloaded 'V10' directory

# 5. Pin the SEO Tools Pro icon to your toolbar and click it to begin! 🎉

```

> 💡 **Pro Tip:** Press Ctrl+Shift+G (Mac: ⌘+⇧+G) to summon the popup instantly without using your mouse.

---

## 🧠 Core Features & Superpowers

### 🤖 Context-Aware AI Engine

SEO Tools Pro reads the live DOM (Document Object Model) of the page you are currently viewing before generating responses.

* **AI Outreach Writer:** Reads your prospect's entire blog post and crafts a hyper-personalized cold pitch that references specific details from their actual content.
* **AI Meta Tag Generator:** Analyzes on-page H1s and body text to generate 3 highly clickable Title Tags and Meta Descriptions calibrated for SERP CTR.
* **AI Alt Text Generator:** Reads the surrounding paragraph text of an image and generates contextually accurate, SEO-optimized `alt=""` attributes.
* **AI Topic Generator:** Audits the current page across 6 content categories (How-To, Listicles, Comparisons, Q&A) and surfaces content gaps.

### 🎭 Dual Role Profiles

Two distinct workflows. One seamless toggle. Switch between modes without breaking context to keep your UI clean.

* 🔗 **Link Builder Mode:** Focuses on Prospecting, Target Discovery, Email Extraction, Form Auto-Filling, Haggle Calculators, and Outreach Templates.
* 🧙‍♂️ **Senior SEO Mode:** Focuses on Technical Audits, Core Web Vitals, Schema Validation, Site Structure Visualization, Keyword Density, and Indexability Checks. *(Protected by an optional master password).*

### 🎈 The Intelligence Widget

A sleek, draggable, customizable floating bar that mounts to the top or bottom of your browser viewport, offering live page intelligence.

* **Linktool Memory Check:** Instantly alerts you if the current domain is a **Toxic PBN**, a **Closed Deal**, or if it exists in your pricing database.
* **Live Indexability Score:** Calculates a 0-100 score based on `robots.txt`, X-Robots HTTP headers, Meta tags, Canonicals, and JS redirects.
* **The Eye Test:** Instantly scans for "About", "Contact", and "Blog" pages, auto-extracts social media links, and detects the website's CMS/Tech Stack.

---

## 🏗️ 10/10 Performance Architecture

SEO Tools Pro utilizes an advanced **Strict Lazy Loading Engine**.

Unlike other heavy SEO extensions that inject thousands of lines of code into every webpage you visit (slowing down your browser), SEO Tools Pro injects **nothing but a tiny message router**.

The heavy processing scripts (`seo-tools.js` and `tools-advanced.js`) are stored safely in the background and are only dynamically injected into your active tab via `chrome.scripting.executeScript` *at the exact millisecond you click a tool button*.

```mermaid
graph TB
    A[Chrome Browser] -->|Zero Impact on Load| B[Tiny Router]
    B -->|User Clicks Tool| C[Service Worker]
    C -->|Dynamically Injects| D[Advanced SEO Tools]
    D -->|Executes Analysis| E[Page DOM]

```

---

## 📊 Comprehensive Tool Catalog

Below is the full index of all 90+ tools included in the extension.

### 🎯 Target Discovery & Prospecting

* **Guest Post Finder:** Deep scans domains for "Write for us", contribution guidelines, and submission forms with confidence scoring.
* **Resource Page Finder:** Uncovers high-authority `.edu`, `.gov`, and niche resource directories.
* **Advanced Search Operators:** Generates 20+ complex Google search strings to find indexation issues, exposed files, and PR opportunities.
* **Deep SERP Scraper:** Extracts bulk domains and URLs directly from Google Search result pages.
* **Local Keyword Multiplier:** Multiplies your core services across target cities with specific high-intent modifiers (e.g., emergency, commercial, price).

### 📫 Contact & Outreach

* **Email Extractor:** Scrapes hidden emails using RegEx, `mailto:` links, and hidden input fields.
* **Social Media Finder:** Maps all social profiles (LinkedIn, X, YouTube, Discord, TikTok) associated with a domain.
* **Smart Form Auto-Filler:** Detects the site's niche and automatically injects your active Persona details and a highly personalized pitch into their contact form.
* **Outreach & Negotiation Templates:** A library of battle-tested initial pitches, follow-ups, and price haggling scripts.

### ⚙️ Technical Auditing

* **1-Click Core Audits:** Instantly opens PageSpeed Insights, Rich Results Test, Schema Validator, and `robots.txt` in staggered background tabs.
* **Advanced Text Compare:** Enterprise NLP diff tool that compares your content against competitors for Readability, Keyword Gaps, and Entity extraction.
* **Site Structure Visualizer:** Plots the entire DOM tree, Heading hierarchy (H1-H6), and internal/external link graphs visually.
* **Broken Link Checker:** Scans the page and highlights 404/500 errors in real-time.
* **Hreflang Generator:** Bulk generates internationalization HTML tags and CSV mapping files.

### 🖼️ Media & UI Inspection

* **Advanced Image Toolkit:** Resize, crop, convert (to WebP), and compress images directly in the browser.
* **Image OCR Extractor Pro:** Extracts text from images using high-contrast binarization filters and external APIs.
* **Social Card Preview:** Live debugger for Open Graph (`og:`) and Twitter card meta tags.
* **Color Theme & Typography Extractor:** Maps the visual dominance of colors and font families used across a domain.
* **Multi-Device Emulator:** Tests responsive design simultaneously on Mobile, Tablet, and Desktop breakpoints.

### 🗄️ Standalone Web Apps

* **Bulk URL Opener:** Paste hundreds of URLs and open them safely with staggered delay protection to prevent browser freezing.
* **Linktool Memory Database:** A fully offline CRM to track pricing history, approved domains, and toxic PBNs.
* **Password Vault:** A fully offline, AES-256 encrypted credential manager with built-in K-anonymity breach checking.
* **Agency Report Builder:** Generates white-label PDF reports with GA4-style charts and keyword rank tracking.

---

## 🔐 Privacy & Permissions Breakdown

**SEO Tools Pro is a local-first application.** No user data, passwords, or browsing histories are ever collected, stored externally, or transmitted to our servers.

| Permission | Justification |
| --- | --- |
| `activeTab` | Execute analysis tools only on your currently active tab. |
| `clipboardWrite` | Required to copy generated emails, CSV data, and code snippets. |
| `storage` & `unlimitedStorage` | Persist settings, custom templates, the CRM Database, and the encrypted Password Vault locally on your machine. |
| `scripting` | Required for the zero-bloat dynamic lazy-loading architecture. |
| `contextMenus` | Provide right-click access to your favorite pinned tools. |

*Note: The only external transmissions occur when you explicitly use third-party tools (e.g., generating text via Google Gemini, scanning images via OCR.space, or checking live currency exchange rates).*

---

## 🐛 Troubleshooting & FAQs

**Q: The popup won't open when I press the keyboard shortcut.**
A: Go to `chrome://extensions/shortcuts` and ensure Ctrl+Shift+G is bound to SEO Tools Pro.

**Q: The AI tools keep saying "API Key Missing".**
A: Open the Extension Settings (⚙️) -> "API Integrations". Add a Custom API node named "Gemini" and paste your free API key from Google AI Studio.

**Q: The Floating Widget is blocking something on my CRM/Web App.**
A: Open Settings (⚙️) -> "Floating Widget". Paste the domain of your CRM into the "Excluded Domains Blacklist" box. The widget will permanently ignore that site.

**Q: How do I backup my Linktool Database and Passwords?**
A: Open Settings (⚙️) -> "Backup & Data". Click "export_all_databases.json". Keep this file safe.

---

## 📞 Support & Community

Built by SEOs, for SEOs. If you encounter bugs or want to suggest new tools, we'd love to hear from you.

| Channel | Details |
| --- | --- |
| 🌐 **Website** | [searchworks.ph](https://searchworks.ph) |
| 📧 **Email** | jonathn.p.harris@gmail.com |
| 🐛 **Bug Reports** | [GitHub Issues](https://github.com/yourusername/seo-tools-pro/issues) |
| 💡 **Feature Requests** | [GitHub Discussions](https://github.com/yourusername/seo-tools-pro/discussions) |

---

**Built by Jonathan Harris**

*Version 5.0.0 · MIT License · Personal & Professional Use*