const SETTINGS_FIELDS = {
  "themePrimary": {
    "default": "#2563EB",
    "kind": "color"
  },
  "themeAccent": {
    "default": "#F59E0B",
    "kind": "color"
  },
  "darkMode": {
    "default": false,
    "kind": "checkbox"
  },
  "uiFont": {
    "default": "sans",
    "kind": "select",
    "options": [
      "sans",
      "mono",
      "serif",
      "rounded"
    ]
  },
  "uiDensity": {
    "default": "comfortable",
    "kind": "select",
    "options": [
      "compact",
      "comfortable",
      "spacious"
    ]
  },
  "uiAnimations": {
    "default": "standard",
    "kind": "select",
    "options": [
      "standard",
      "fast",
      "none"
    ]
  },
  "notifDuration": {
    "default": 3500,
    "kind": "range",
    "min": 1000,
    "max": 10000,
    "step": 500
  },
  "uiOpacity": {
    "default": 100,
    "kind": "range",
    "min": 30,
    "max": 100,
    "step": null
  },
  "uiBlur": {
    "default": 12,
    "kind": "range",
    "min": 0,
    "max": 24,
    "step": null
  },
  "enableSounds": {
    "default": false,
    "kind": "checkbox"
  },
  "compactMode": {
    "default": false,
    "kind": "checkbox"
  },
  "popupShowRecent": {
    "default": true,
    "kind": "checkbox"
  },
  "popupRecentLimit": {
    "default": 5,
    "kind": "range",
    "min": 1,
    "max": 10,
    "step": null
  },
  "popupContextSuggestions": {
    "default": true,
    "kind": "checkbox"
  },
  "defaultCurrency": {
    "default": "USD",
    "kind": "select",
    "options": [
      "USD",
      "GBP",
      "PHP",
      "EUR"
    ]
  },
  "defaultAmount": {
    "default": "50",
    "kind": "number",
    "min": 0,
    "max": 1000000,
    "step": 0.01
  },
  "enableWidget": {
    "default": false,
    "kind": "checkbox"
  },
  "widgetPosition": {
    "default": "top",
    "kind": "select",
    "options": [
      "top",
      "bottom"
    ]
  },
  "widgetScale": {
    "default": "1.0",
    "kind": "select",
    "options": [
      "0.85",
      "1.0",
      "1.15"
    ]
  },
  "widgetOpacity": {
    "default": 100,
    "kind": "range",
    "min": 30,
    "max": 100,
    "step": null
  },
  "widgetRole": {
    "default": "auto",
    "kind": "select",
    "options": [
      "auto",
      "link-builder",
      "senior-seo"
    ]
  },
  "widgetSmartHide": {
    "default": false,
    "kind": "checkbox"
  },
  "widgetAutoExpand": {
    "default": true,
    "kind": "checkbox"
  },
  "widgetBlacklist": {
    "default": "",
    "kind": "textarea"
  },
  "defaultAiEngine": {
    "default": "gemini",
    "kind": "select",
    "options": [
      "gemini",
      "groq",
      "claude"
    ]
  },
  "defaultScraper": {
    "default": "scraperapi",
    "kind": "select",
    "options": [
      "scraperapi",
      "zenrows",
      "scrapingbee",
      "firecrawl",
      "local"
    ]
  },
  "globalBlacklist": {
    "default": "wikipedia.org\namazon.com\nfacebook.com\ntwitter.com\ninstagram.com\nlinkedin.com\nyoutube.com\npinterest.com\nreddit.com\nquora.com",
    "kind": "textarea"
  },
  "ocrApiKey": {
    "default": "helloworld",
    "kind": "password"
  },
  "claudeApiKey": {
    "default": "",
    "kind": "password"
  },
  "firecrawlApiKey": {
    "default": "",
    "kind": "password"
  },
  "scraperApiKey": {
    "default": "",
    "kind": "password"
  },
  "zenrowsApiKey": {
    "default": "",
    "kind": "password"
  },
  "scrapingbeeApiKey": {
    "default": "",
    "kind": "password"
  },
  "sheetsWebhookUrl": {
    "default": "",
    "kind": "password"
  },
  "slidesWebhookUrl": {
    "default": "",
    "kind": "password"
  },
  "notificationPosition": {
    "default": "bottom-right",
    "kind": "select",
    "options": [
      "bottom-right",
      "bottom-left",
      "bottom-center",
      "top-right",
      "top-left",
      "top-center"
    ]
  }
};
