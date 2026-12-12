/* Single catalog for launcher, Settings and loader. Stable legacy identifiers. */
(function(g){if(g.ToolRegistry)return;const entries={
  "https://task-tracker.searchworks.ph/": {
    "id": "https://task-tracker.searchworks.ph/",
    "name": "Task Tracker",
    "description": "",
    "kind": "external",
    "group": "Internal Applications",
    "settingsName": "📋 Task Tracker",
    "settingsGroup": "📱 Internal Applications",
    "engine": "external"
  },
  "https://gdi-profiler.searchworks.ph/dashboard": {
    "id": "https://gdi-profiler.searchworks.ph/dashboard",
    "name": "GDI Profiler",
    "description": "",
    "kind": "external",
    "group": "Internal Applications",
    "settingsName": "📊 GDI Profiler",
    "settingsGroup": "📱 Internal Applications",
    "engine": "external"
  },
  "https://link-tool.searchworks.ph/dashboard": {
    "id": "https://link-tool.searchworks.ph/dashboard",
    "name": "Link Tool",
    "description": "",
    "kind": "external",
    "group": "Internal Applications",
    "settingsName": "🔗 Link Tool",
    "settingsGroup": "📱 Internal Applications",
    "engine": "external"
  },
  "https://pbn-buster.searchworks.ph/": {
    "id": "https://pbn-buster.searchworks.ph/",
    "name": "PBN Buster",
    "description": "",
    "kind": "external",
    "group": "Internal Applications",
    "settingsName": "🛡️ PBN Buster",
    "settingsGroup": "📱 Internal Applications",
    "engine": "external"
  },
  "https://searchworks.ph/blog/": {
    "id": "https://searchworks.ph/blog/",
    "name": "SearchWorks Blog",
    "description": "",
    "kind": "external",
    "group": "SEO Resources",
    "settingsName": "📖 SearchWorks Blog",
    "settingsGroup": "📚 SEO Resources",
    "engine": "external"
  },
  "https://www.youtube.com/@searchworksph": {
    "id": "https://www.youtube.com/@searchworksph",
    "name": "YouTube Channel",
    "description": "",
    "kind": "external",
    "group": "SEO Resources",
    "settingsName": "🎥 YouTube Channel",
    "settingsGroup": "📚 SEO Resources",
    "engine": "external"
  },
  "https://www.seroundtable.com/": {
    "id": "https://www.seroundtable.com/",
    "name": "Search Engine Roundtable",
    "description": "",
    "kind": "external",
    "group": "SEO Resources",
    "settingsName": "📰 Search Engine Roundtable",
    "settingsGroup": "📚 SEO Resources",
    "engine": "external"
  },
  "auto-prospect-scraper": {
    "id": "auto-prospect-scraper",
    "name": "Auto Prospect Scraper",
    "description": "",
    "kind": "action",
    "group": "Target Discovery",
    "settingsName": "🤖 Auto Prospect Scraper",
    "settingsGroup": "🎯 Target Discovery",
    "engine": "advanced"
  },
  "guestpost": {
    "id": "guestpost",
    "name": "Guest Post Pages",
    "description": "Find 'Write for us' pages",
    "kind": "action",
    "group": "Target Discovery",
    "settingsName": "✍️ Guest Post Pages",
    "settingsGroup": "🎯 Target Discovery",
    "engine": "core"
  },
  "blogs": {
    "id": "blogs",
    "name": "Find Blog Page",
    "description": "Find blog section",
    "kind": "action",
    "group": "Target Discovery",
    "settingsName": "📰 Find Blog Page",
    "settingsGroup": "🎯 Target Discovery",
    "engine": "core"
  },
  "link-prospects": {
    "id": "link-prospects",
    "name": "Link Prospect Finder",
    "description": "Find link building targets",
    "kind": "action",
    "group": "Target Discovery",
    "settingsName": "🎯 Link Prospect Finder",
    "settingsGroup": "🎯 Target Discovery",
    "engine": "core"
  },
  "resource-pages": {
    "id": "resource-pages",
    "name": "Resource Page Finder",
    "description": "Find niche resource pages",
    "kind": "action",
    "group": "Target Discovery",
    "settingsName": "📚 Resource Page Finder",
    "settingsGroup": "🎯 Target Discovery",
    "engine": "core"
  },
  "searchoperators": {
    "id": "searchoperators",
    "name": "Search Operators",
    "description": "Use advanced Google operators",
    "kind": "action",
    "group": "Target Discovery",
    "settingsName": "🔤 Search Operators",
    "settingsGroup": "🎯 Target Discovery",
    "engine": "core"
  },
  "bulk-google-domains": {
    "id": "bulk-google-domains",
    "name": "Deep SERP Scraper",
    "description": "Scrape domains from SERPs",
    "kind": "action",
    "group": "Target Discovery",
    "settingsName": "🌐 Deep SERP Scraper",
    "settingsGroup": "🎯 Target Discovery",
    "engine": "core"
  },
  "metrics": {
    "id": "metrics",
    "name": "All Metrics (DA/DR)",
    "description": "Open Ahrefs, Moz, and Semrush",
    "kind": "action",
    "group": "Quality Check (The Eye Test)",
    "settingsName": "🎯 Open All Metrics (DA/DR)",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "core"
  },
  "authority": {
    "id": "authority",
    "name": "Authority Score (AS)",
    "description": "",
    "kind": "action",
    "group": "Quality Check (The Eye Test)",
    "settingsName": "💪 Authority Score (AS)",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "core"
  },
  "spamscore": {
    "id": "spamscore",
    "name": "Spam Score (SS)",
    "description": "",
    "kind": "action",
    "group": "Quality Check (The Eye Test)",
    "settingsName": "⚠️ Spam Score (SS)",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "core"
  },
  "domainrating": {
    "id": "domainrating",
    "name": "Domain Rating (DR)",
    "description": "",
    "kind": "action",
    "group": "Quality Check (The Eye Test)",
    "settingsName": "📊 Domain Rating (DR)",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "core"
  },
  "traffic": {
    "id": "traffic",
    "name": "Organic Traffic (OT)",
    "description": "",
    "kind": "action",
    "group": "Quality Check (The Eye Test)",
    "settingsName": "📈 Organic Traffic (OT)",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "core"
  },
  "advanced-text-compare": {
    "id": "advanced-text-compare",
    "name": "Advanced Text Compare",
    "description": "",
    "kind": "action",
    "group": "Quality Check (The Eye Test)",
    "settingsName": "✨ 🔍 Advanced Text Compare",
    "settingsGroup": "📝 On-Page SEO Analysis",
    "engine": "advanced"
  },
  "email-extract": {
    "id": "email-extract",
    "name": "Email Extractor",
    "description": "Scrape emails from page",
    "kind": "action",
    "group": "Contact Finding",
    "settingsName": "📧 Email Extractor",
    "settingsGroup": "📫 Contact Finding",
    "engine": "core"
  },
  "social-extract": {
    "id": "social-extract",
    "name": "Social Media Finder",
    "description": "Find social profiles for DM outreach",
    "kind": "action",
    "group": "Contact Finding",
    "settingsName": "📱 Social Media Finder",
    "settingsGroup": "📫 Contact Finding",
    "engine": "core"
  },
  "contact-form": {
    "id": "contact-form",
    "name": "Contact Form Auto-Filler",
    "description": "Auto-fill website contact forms",
    "kind": "action",
    "group": "Contact Finding",
    "settingsName": "📝 Contact Form Auto-Filler",
    "settingsGroup": "📫 Contact Finding",
    "engine": "core"
  },
  "email-outreach": {
    "id": "email-outreach",
    "name": "Initial Pitch Templates",
    "description": "",
    "kind": "action",
    "group": "Outreach & Negotiation",
    "settingsName": "📧 Initial Pitch Templates",
    "settingsGroup": "🤝 Outreach & Negotiation",
    "engine": "core"
  },
  "nego": {
    "id": "nego",
    "name": "Price Negotiation Templates",
    "description": "",
    "kind": "action",
    "group": "Outreach & Negotiation",
    "settingsName": "💬 Price Negotiation Templates",
    "settingsGroup": "🤝 Outreach & Negotiation",
    "engine": "core"
  },
  "article-followup": {
    "id": "article-followup",
    "name": "1st Follow-up",
    "description": "",
    "kind": "action",
    "group": "Outreach & Negotiation",
    "settingsName": "📞 1st Follow-up",
    "settingsGroup": "🤝 Outreach & Negotiation",
    "engine": "core"
  },
  "second-followup": {
    "id": "second-followup",
    "name": "2nd Follow-up",
    "description": "",
    "kind": "action",
    "group": "Outreach & Negotiation",
    "settingsName": "📞 2nd Follow-up",
    "settingsGroup": "🤝 Outreach & Negotiation",
    "engine": "core"
  },
  "final-notice": {
    "id": "final-notice",
    "name": "Final Notice",
    "description": "",
    "kind": "action",
    "group": "Outreach & Negotiation",
    "settingsName": "⚠️ Final Notice",
    "settingsGroup": "🤝 Outreach & Negotiation",
    "engine": "core"
  },
  "declined": {
    "id": "declined",
    "name": "Declined / Ask for Referrals",
    "description": "",
    "kind": "action",
    "group": "Outreach & Negotiation",
    "settingsName": "🙏 Declined / Ask for Referrals",
    "settingsGroup": "🤝 Outreach & Negotiation",
    "engine": "core"
  },
  "social-scheduler": {
    "id": "social-scheduler",
    "name": "Social Post Scheduler",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "🗓️ Social Post Scheduler",
    "settingsGroup": "📝 Content Prep & Submission",
    "engine": "advanced"
  },
  "generate-topics": {
    "id": "generate-topics",
    "name": "Pitch Topic Generator",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "💡 Pitch Topic Generator",
    "settingsGroup": "📝 Content Prep & Submission",
    "engine": "core"
  },
  "title-generator": {
    "id": "title-generator",
    "name": "SEO Title Generator",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "📝 SEO Title Generator",
    "settingsGroup": "📝 Content Prep & Submission",
    "engine": "core"
  },
  "html-cleaner": {
    "id": "html-cleaner",
    "name": "HTML Cleaner & Preview",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "🧹 HTML Cleaner & Preview",
    "settingsGroup": "⚙️ Technical Fixes",
    "engine": "core"
  },
  "auto-featured-image": {
    "id": "auto-featured-image",
    "name": "Auto Featured Image",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "✨ Auto Featured Image",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "inline-article-images": {
    "id": "inline-article-images",
    "name": "Auto H2 Article Images",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "🖼️ Auto H2 Images",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "send-article": {
    "id": "send-article",
    "name": "Submit Article (Detailed)",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "📤 Submit Article (Detailed)",
    "settingsGroup": "📝 Content Prep & Submission",
    "engine": "core"
  },
  "send-quick-article": {
    "id": "send-quick-article",
    "name": "Submit Article (Quick)",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "⚡ Submit Article (Quick)",
    "settingsGroup": "📝 Content Prep & Submission",
    "engine": "core"
  },
  "cancel": {
    "id": "cancel",
    "name": "Withdraw Submission",
    "description": "",
    "kind": "action",
    "group": "Content Prep & Submission",
    "settingsName": "❌ Withdraw Submission",
    "settingsGroup": "📝 Content Prep & Submission",
    "engine": "core"
  },
  "link-building-checklist": {
    "id": "link-building-checklist",
    "name": "SOP Process Checklist",
    "description": "",
    "kind": "action",
    "group": "Campaign Tracking",
    "settingsName": "📋 SOP Process Checklist",
    "settingsGroup": "📊 Campaign Tracking",
    "engine": "core"
  },
  "keyword-rank-tracker": {
    "id": "keyword-rank-tracker",
    "name": "Keyword Rank Tracker",
    "description": "",
    "kind": "action",
    "group": "Campaign Tracking",
    "settingsName": "🎯 Keyword Rank Tracker",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "advanced"
  },
  "highlight-dofollow": {
    "id": "highlight-dofollow",
    "name": "Highlight Do-Follow",
    "description": "",
    "kind": "action",
    "group": "Campaign Tracking",
    "settingsName": "✅ Highlight Do-Follow",
    "settingsGroup": "⚙️ Technical Fixes",
    "engine": "core"
  },
  "remove-highlights": {
    "id": "remove-highlights",
    "name": "Remove Highlights",
    "description": "",
    "kind": "action",
    "group": "Campaign Tracking",
    "settingsName": "🗑️ Remove Highlights",
    "settingsGroup": "⚙️ Technical Fixes",
    "engine": "core"
  },
  "advance-payment": {
    "id": "advance-payment",
    "name": "Request Advance (PayPal)",
    "description": "",
    "kind": "action",
    "group": "Finance & Utilities",
    "settingsName": "💵 Request Advance (PayPal)",
    "settingsGroup": "💰 Finance & Utilities",
    "engine": "core"
  },
  "payment-paypal": {
    "id": "payment-paypal",
    "name": "Request Payment (PayPal)",
    "description": "",
    "kind": "action",
    "group": "Finance & Utilities",
    "settingsName": "📬 Request Payment (PayPal)",
    "settingsGroup": "💰 Finance & Utilities",
    "engine": "core"
  },
  "payment-gcash": {
    "id": "payment-gcash",
    "name": "Request Payment (GCash)",
    "description": "",
    "kind": "action",
    "group": "Finance & Utilities",
    "settingsName": "📱 Request Payment (GCash)",
    "settingsGroup": "💰 Finance & Utilities",
    "engine": "core"
  },
  "send-invoice": {
    "id": "send-invoice",
    "name": "Send Invoice to Webmaster",
    "description": "",
    "kind": "action",
    "group": "Finance & Utilities",
    "settingsName": "📄 Send Invoice to Webmaster",
    "settingsGroup": "💰 Finance & Utilities",
    "engine": "core"
  },
  "bulk-currency": {
    "id": "bulk-currency",
    "name": "Bulk Currency Converter",
    "description": "",
    "kind": "action",
    "group": "Finance & Utilities",
    "settingsName": "💱 Bulk Currency Converter",
    "settingsGroup": "💰 Finance & Utilities",
    "engine": "core"
  },
  "currency-copier": {
    "id": "currency-copier",
    "name": "Currency Symbol Copier",
    "description": "",
    "kind": "action",
    "group": "Finance & Utilities",
    "settingsName": "💰 Currency Symbol Copier",
    "settingsGroup": "💰 Finance & Utilities",
    "engine": "core"
  },
  "bulk-url": {
    "id": "bulk-url",
    "name": "Bulk URL Opener",
    "description": "",
    "kind": "action",
    "group": "Quick Actions",
    "settingsName": "📂 Bulk URL Opener",
    "settingsGroup": "⚡ Quick Actions",
    "engine": "page",
    "page": "bulk-url-opener.html"
  },
  "urlslug": {
    "id": "urlslug",
    "name": "URL Slug Generator",
    "description": "",
    "kind": "action",
    "group": "Quick Actions",
    "settingsName": "🔗 URL Slug Generator",
    "settingsGroup": "⚡ Quick Actions",
    "engine": "core"
  },
  "whatsapp-link": {
    "id": "whatsapp-link",
    "name": "WhatsApp Link Generator",
    "description": "",
    "kind": "action",
    "group": "Quick Actions",
    "settingsName": "💬 WhatsApp Link Generator",
    "settingsGroup": "⚡ Quick Actions",
    "engine": "core"
  },
  "copy-url": {
    "id": "copy-url",
    "name": "Copy Current URL",
    "description": "",
    "kind": "action",
    "group": "Quick Actions",
    "settingsName": "📋 Copy Current URL",
    "settingsGroup": "⚡ Quick Actions",
    "engine": "core"
  },
  "copy-domain": {
    "id": "copy-domain",
    "name": "Copy Domain",
    "description": "",
    "kind": "action",
    "group": "Quick Actions",
    "settingsName": "🌐 Copy Domain",
    "settingsGroup": "⚡ Quick Actions",
    "engine": "core"
  },
  "scroll": {
    "id": "scroll",
    "name": "Scroll to Bottom",
    "description": "",
    "kind": "action",
    "group": "Quick Actions",
    "settingsName": "⬇️ Scroll to Bottom",
    "settingsGroup": "🛠️ Extension Tools",
    "engine": "core"
  },
  "nextpage": {
    "id": "nextpage",
    "name": "Go to Next Page",
    "description": "",
    "kind": "action",
    "group": "Quick Actions",
    "settingsName": "➡️ Go to Next Page",
    "settingsGroup": "🛠️ Extension Tools",
    "engine": "core"
  },
  "core-audits": {
    "id": "core-audits",
    "name": "1-Click Core Audits",
    "description": "",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "⚡ 1-Click Core Audits",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "linkextract": {
    "id": "linkextract",
    "name": "Advanced Link Extractor",
    "description": "Extract all links on page",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "🔗 Advanced Link Extractor",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "domainextract": {
    "id": "domainextract",
    "name": "Outbound Domain Extractor",
    "description": "Find all external domains",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "🌐 Outbound Domain Extractor",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "wayback": {
    "id": "wayback",
    "name": "Wayback Machine",
    "description": "",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "📜 Wayback Machine",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "whois": {
    "id": "whois",
    "name": "WHOIS Lookup",
    "description": "",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "🔎 WHOIS Lookup",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "pingdom": {
    "id": "pingdom",
    "name": "Pingdom Speed Test",
    "description": "",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "⚡ Pingdom Speed Test",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "mobile-usability": {
    "id": "mobile-usability",
    "name": "Mobile Usability Test",
    "description": "",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "📱 Mobile Usability Test",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "amp": {
    "id": "amp",
    "name": "AMP Test",
    "description": "",
    "kind": "action",
    "group": "Core Website Analysis",
    "settingsName": "📱 AMP Test",
    "settingsGroup": "🌐 Core Website Analysis",
    "engine": "core"
  },
  "hreflang-generator": {
    "id": "hreflang-generator",
    "name": "Hreflang Generator",
    "description": "",
    "kind": "action",
    "group": "Technical Fixes",
    "settingsName": "🌐 Hreflang Generator",
    "settingsGroup": "⚙️ Technical Fixes",
    "engine": "core"
  },
  "url-optimizer": {
    "id": "url-optimizer",
    "name": "URL Optimizer",
    "description": "",
    "kind": "action",
    "group": "Technical Fixes",
    "settingsName": "🔗 URL Optimizer",
    "settingsGroup": "⚙️ Technical Fixes",
    "engine": "core"
  },
  "broken-links": {
    "id": "broken-links",
    "name": "Broken Link Checker",
    "description": "",
    "kind": "action",
    "group": "Technical Fixes",
    "settingsName": "🚨 Broken Link Checker",
    "settingsGroup": "⚙️ Technical Fixes",
    "engine": "core"
  },
  "audit-checklist": {
    "id": "audit-checklist",
    "name": "Manual Audit Checklist",
    "description": "",
    "kind": "action",
    "group": "Reporting & Dashboards",
    "settingsName": "📋 Manual Audit Checklist",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "core"
  },
  "site-structure": {
    "id": "site-structure",
    "name": "Site Structure Visualizer",
    "description": "",
    "kind": "action",
    "group": "Reporting & Dashboards",
    "settingsName": "✨ 🏗️ Site Structure Visualizer",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "advanced"
  },
  "report-builder": {
    "id": "report-builder",
    "name": "Client Report Builder",
    "description": "",
    "kind": "action",
    "group": "Reporting & Dashboards",
    "settingsName": "📄 Client Report Builder",
    "settingsGroup": "📊 Reporting & Dashboards",
    "engine": "core"
  },
  "keyword-density": {
    "id": "keyword-density",
    "name": "Keyword Density",
    "description": "",
    "kind": "action",
    "group": "On-Page SEO Analysis",
    "settingsName": "🔤 Keyword Density",
    "settingsGroup": "📝 On-Page SEO Analysis",
    "engine": "core"
  },
  "pubdate-checker": {
    "id": "pubdate-checker",
    "name": "Check Publication Date",
    "description": "",
    "kind": "action",
    "group": "On-Page SEO Analysis",
    "settingsName": "📅 Check Publication Date",
    "settingsGroup": "📝 On-Page SEO Analysis",
    "engine": "core"
  },
  "image-creator": {
    "id": "image-creator",
    "name": "Design Studio",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🎨 Design Studio",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-resizer": {
    "id": "image-resizer",
    "name": "Image Resizer",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "📐 Image Resizer",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-cropper": {
    "id": "image-cropper",
    "name": "Smart Cropper",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "✂️ Smart Cropper",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-filters": {
    "id": "image-filters",
    "name": "Image Filters",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🪄 Image Filters",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-watermark": {
    "id": "image-watermark",
    "name": "Watermark Engine",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "©️ Watermark Engine",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-converter": {
    "id": "image-converter",
    "name": "Image Converter",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🔄 Image Converter",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-optimizer": {
    "id": "image-optimizer",
    "name": "WebP Optimizer",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "⚡ WebP Optimizer",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-exif": {
    "id": "image-exif",
    "name": "EXIF Stripper",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🕵️ EXIF Stripper",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-base64": {
    "id": "image-base64",
    "name": "Base64 Encoder",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "💻 Base64 Encoder",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-analyzer": {
    "id": "image-analyzer",
    "name": "On-Page Image Audit",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🔍 On-Page Image Audit",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-sources": {
    "id": "image-sources",
    "name": "Free Image Sources",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "📷 Free Image Sources",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "alt-generator": {
    "id": "alt-generator",
    "name": "AI Alt Text Generator",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🤖 AI Alt Text Generator",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "core"
  },
  "image-ocr": {
    "id": "image-ocr",
    "name": "Image OCR Extractor Pro",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "👁️ Image OCR Extractor Pro",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "advanced"
  },
  "image-downloader": {
    "id": "image-downloader",
    "name": "Bulk Image Downloader",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "⬇️ Bulk Image Downloader",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "core"
  },
  "extract-colors": {
    "id": "extract-colors",
    "name": "Color Theme Extractor",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🎨 Color Theme Extractor",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "core"
  },
  "extract-fonts": {
    "id": "extract-fonts",
    "name": "Typography Inspector",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "🔤 Typography Inspector",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "core"
  },
  "multi-device": {
    "id": "multi-device",
    "name": "Multi-Device Emulator",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "📱 Multi-Device Emulator",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "core"
  },
  "social-preview": {
    "id": "social-preview",
    "name": "Social Card Preview",
    "description": "",
    "kind": "action",
    "group": "Image SEO & UI Inspection",
    "settingsName": "📱 Social Card Preview",
    "settingsGroup": "🖼️ Image SEO & UI Inspection",
    "engine": "core"
  },
  "maps-scraper": {
    "id": "maps-scraper",
    "name": "Google Maps Scraper",
    "description": "",
    "kind": "action",
    "group": "Deep Utilities",
    "settingsName": "✨ 🗺️ Google Maps Scraper",
    "settingsGroup": "⚡ Deep Utilities",
    "engine": "advanced"
  },
  "citation-finder": {
    "id": "citation-finder",
    "name": "Local Citation Finder",
    "description": "",
    "kind": "action",
    "group": "Deep Utilities",
    "settingsName": "📋 Local Citation Finder",
    "settingsGroup": "⚡ Deep Utilities",
    "engine": "core"
  },
  "local-keyword-finder": {
    "id": "local-keyword-finder",
    "name": "Local Keyword Finder",
    "description": "",
    "kind": "action",
    "group": "Deep Utilities",
    "settingsName": "📍 Local Keyword Finder",
    "settingsGroup": "⚡ Deep Utilities",
    "engine": "core"
  },
  "ai-meta-generator": {
    "id": "ai-meta-generator",
    "name": "AI Meta Generator",
    "description": "",
    "kind": "action",
    "group": "Deep Utilities",
    "settingsName": "🏷️ AI Meta Generator",
    "settingsGroup": "⚡ Deep Utilities",
    "engine": "core"
  },
  "serp-preview": {
    "id": "serp-preview",
    "name": "SERP Preview",
    "description": "",
    "kind": "action",
    "group": "Deep Utilities",
    "settingsName": "👁️ SERP Preview",
    "settingsGroup": "⚡ Deep Utilities",
    "engine": "core"
  },
  "password-manager": {
    "id": "password-manager",
    "name": "Password Vault",
    "description": "",
    "kind": "action",
    "group": "System & Database",
    "settingsName": "🔐 Password Vault",
    "settingsGroup": "🗄️ System & Database",
    "engine": "page",
    "page": "password-manager.html"
  },
  "database-importer": {
    "id": "database-importer",
    "name": "Linktool CRM Database",
    "description": "Open Linktool CRM workspace",
    "kind": "action",
    "group": "System & Database",
    "settingsName": "🗄️ Linktool CRM Database",
    "settingsGroup": "🗄️ System & Database",
    "engine": "page",
    "page": "database.html"
  },
  "cloudBackupBtn": {
    "id": "cloudBackupBtn",
    "name": "Cloud Backup to Sheets",
    "description": "",
    "kind": "special",
    "group": "System & Database",
    "settingsName": "☁️ Cloud Backup to Sheets",
    "settingsGroup": "🗄️ System & Database",
    "engine": "launcher"
  },
  "full-page-capture": {
    "id": "full-page-capture",
    "name": "Full Page Screenshot",
    "description": "",
    "kind": "action",
    "group": "Extension Tools",
    "settingsName": "📸 Full Page Screenshot",
    "settingsGroup": "🛠️ Extension Tools",
    "engine": "core"
  },
  "clear-site-data": {
    "id": "clear-site-data",
    "name": "Clear Site Data",
    "description": "",
    "kind": "action",
    "group": "Extension Tools",
    "settingsName": "🧹 Clear Site Data",
    "settingsGroup": "🛠️ Extension Tools",
    "engine": "core"
  },
  "smart-image-processing": {
    "id": "smart-image-processing",
    "name": "Smart Image Processing",
    "description": "Batch resize, crop, adjust, convert and optimize images",
    "kind": "action",
    "group": "Processing & Tasks",
    "engine": "page",
    "page": "image-batch.html",
    "settingsName": "Smart Image Processing",
    "settingsGroup": "Processing & Tasks"
  },
  "task-manager": {
    "id": "task-manager",
    "name": "Task Center",
    "description": "Track batch jobs, progress, cancellation and history",
    "kind": "action",
    "group": "Processing & Tasks",
    "engine": "page",
    "page": "image-batch.html?view=tasks",
    "settingsName": "Task Center",
    "settingsGroup": "Processing & Tasks"
  }
};const groups=[
  {
    "tab": "apps",
    "id": "grp-internal-apps",
    "name": "Internal Applications",
    "items": [
      "https://task-tracker.searchworks.ph/",
      "https://gdi-profiler.searchworks.ph/dashboard",
      "https://link-tool.searchworks.ph/dashboard",
      "https://pbn-buster.searchworks.ph/"
    ]
  },
  {
    "tab": "apps",
    "id": "grp-seo-resources",
    "name": "SEO Resources",
    "items": [
      "https://searchworks.ph/blog/",
      "https://www.youtube.com/@searchworksph",
      "https://www.seroundtable.com/"
    ]
  },
  {
    "tab": "prospect-outreach",
    "id": "grp-target-discovery",
    "name": "Target Discovery",
    "items": [
      "auto-prospect-scraper",
      "guestpost",
      "blogs",
      "link-prospects",
      "resource-pages",
      "searchoperators",
      "bulk-google-domains"
    ]
  },
  {
    "tab": "prospect-outreach",
    "id": "grp-quality-check",
    "name": "Quality Check (The Eye Test)",
    "items": [
      "metrics",
      "authority",
      "spamscore",
      "domainrating",
      "traffic",
      "advanced-text-compare"
    ]
  },
  {
    "tab": "prospect-outreach",
    "id": "grp-contact-finding",
    "name": "Contact Finding",
    "items": [
      "email-extract",
      "social-extract",
      "contact-form"
    ]
  },
  {
    "tab": "prospect-outreach",
    "id": "custom-templates-group",
    "name": "Custom Templates",
    "items": []
  },
  {
    "tab": "prospect-outreach",
    "id": "grp-outreach-nego",
    "name": "Outreach & Negotiation",
    "items": [
      "email-outreach",
      "nego",
      "article-followup",
      "second-followup",
      "final-notice",
      "declined"
    ]
  },
  {
    "tab": "content-manage",
    "id": "grp-content-prep",
    "name": "Content Prep & Submission",
    "items": [
      "social-scheduler",
      "generate-topics",
      "title-generator",
      "html-cleaner",
      "auto-featured-image",
      "inline-article-images",
      "send-article",
      "send-quick-article",
      "cancel"
    ]
  },
  {
    "tab": "content-manage",
    "id": "grp-campaign-tracking",
    "name": "Campaign Tracking",
    "items": [
      "link-building-checklist",
      "keyword-rank-tracker",
      "highlight-dofollow",
      "remove-highlights"
    ]
  },
  {
    "tab": "content-manage",
    "id": "grp-finance",
    "name": "Finance & Utilities",
    "items": [
      "advance-payment",
      "payment-paypal",
      "payment-gcash",
      "send-invoice",
      "bulk-currency",
      "currency-copier"
    ]
  },
  {
    "tab": "content-manage",
    "id": "grp-quick-actions",
    "name": "Quick Actions",
    "items": [
      "bulk-url",
      "urlslug",
      "whatsapp-link",
      "copy-url",
      "copy-domain",
      "scroll",
      "nextpage"
    ]
  },
  {
    "tab": "tech-audit",
    "id": "grp-core-analysis",
    "name": "Core Website Analysis",
    "items": [
      "core-audits",
      "linkextract",
      "domainextract",
      "wayback",
      "whois",
      "pingdom",
      "mobile-usability",
      "amp"
    ]
  },
  {
    "tab": "tech-audit",
    "id": "grp-tech-fixes",
    "name": "Technical Fixes",
    "items": [
      "html-cleaner",
      "hreflang-generator",
      "url-optimizer",
      "highlight-dofollow",
      "remove-highlights",
      "broken-links"
    ]
  },
  {
    "tab": "tech-audit",
    "id": "grp-reporting",
    "name": "Reporting & Dashboards",
    "items": [
      "audit-checklist",
      "site-structure",
      "metrics",
      "authority",
      "spamscore",
      "domainrating",
      "traffic",
      "keyword-rank-tracker",
      "report-builder"
    ]
  },
  {
    "tab": "tech-audit",
    "id": "grp-onpage",
    "name": "On-Page SEO Analysis",
    "items": [
      "keyword-density",
      "pubdate-checker",
      "advanced-text-compare"
    ]
  },
  {
    "tab": "media-utils",
    "id": "grp-image-ui",
    "name": "Image SEO & UI Inspection",
    "items": [
      "image-creator",
      "auto-featured-image",
      "inline-article-images",
      "image-resizer",
      "image-cropper",
      "image-filters",
      "image-watermark",
      "image-converter",
      "image-optimizer",
      "image-exif",
      "image-base64",
      "image-analyzer",
      "image-sources",
      "alt-generator",
      "image-ocr",
      "image-downloader",
      "extract-colors",
      "extract-fonts",
      "multi-device",
      "social-preview"
    ]
  },
  {
    "tab": "media-utils",
    "id": "grp-deep-utils",
    "name": "Deep Utilities",
    "items": [
      "maps-scraper",
      "citation-finder",
      "local-keyword-finder",
      "ai-meta-generator",
      "serp-preview"
    ]
  },
  {
    "tab": "media-utils",
    "id": "grp-system-db",
    "name": "System & Database",
    "items": [
      "password-manager",
      "database-importer",
      "cloudBackupBtn"
    ]
  },
  {
    "tab": "media-utils",
    "id": "grp-extension-tools",
    "name": "Extension Tools",
    "items": [
      "full-page-capture",
      "scroll",
      "nextpage",
      "clear-site-data"
    ]
  },
  {
    "tab": "content-manage",
    "id": "grp-batch-content-manage",
    "name": "Processing & Tasks",
    "items": [
      "smart-image-processing",
      "task-manager"
    ]
  },
  {
    "tab": "media-utils",
    "id": "grp-batch-media-utils",
    "name": "Processing & Tasks",
    "items": [
      "smart-image-processing",
      "task-manager"
    ]
  }
];const studios=[{"ids":["email-extract","social-extract","linkextract","domainextract"],"name":"Page Discovery Studio","description":"Links, external domains, email contacts & social links","keywords":"Email Extractor Social Media Finder Advanced Link Extractor Outbound Domain Extractor"},{"ids":["urlslug","url-optimizer"],"name":"URL Studio","description":"URL slug generator & URL optimizer","keywords":"URL Slug Generator URL Optimizer"}];const legacy={'schema':'Schema Validator','richresults':'Rich Results Test','pagespeed':'PageSpeed Insights','robots-txt':'Robots.txt','sitemap':'Find Sitemap','advsearch':'Advanced Search'};const get=id=>Object.hasOwn(entries,id)?entries[id]:Object.hasOwn(legacy,id)?{id,name:legacy[id],engine:'core',kind:'action'}:null;g.ToolRegistry=Object.freeze({get,engine:id=>get(id)?.engine||(id.startsWith('custom-')?'core':null),isAdvanced:id=>get(id)?.engine==='advanced'||["advanced-text-compare","image-toolkit","maps-scraper","site-structure","keyword-rank-tracker","image-ocr","auto-featured-image","inline-article-images","auto-prospect-scraper","image-creator","image-resizer","image-cropper","image-filters","image-watermark","image-converter","image-optimizer","image-exif","image-base64","image-analyzer","image-sources","social-scheduler"].includes(id),catalog:()=>groups.map(g=>({...g,items:g.items.map(id=>({...get(id)}))})),settings:()=>Object.values(entries).map(t=>({id:t.id,name:t.settingsName||t.name,group:t.settingsGroup||t.group||'Other tools'})),studios});})(globalThis);
