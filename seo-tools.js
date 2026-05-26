/**
 * SEO Tools Pro - Core Tool Functions v4.0
 * 
 * All SEO analysis, generation, and extraction tools.
 * Uses unified GDI design system for consistent UI/UX.
 * 
 * 📦 Dependencies: utils.js (must be loaded first)
 */

// ==================== NAMESPACE & HELPERS ====================

/**
 * SEO Tools Pro - Core Tool Functions v4.0
 */

if (typeof window.SEOTools === 'undefined') {
  (function() {
        'use strict';
    
    window.GDI = window.GDI || {};
    
    // ──────────────────────────────────────────────
    // 🔧 FIX: Create $GDI for querying the PAGE DOM
    // (Not the Shadow DOM - used for scraping page content)
    // ──────────────────────────────────────────────
    window.$GDI = {
      $(selector, scope = document) {
        try { return scope.querySelector(selector); } catch (e) { return null; }
      },
      $$(selector, scope = document) {
        try { return Array.from(scope.querySelectorAll(selector)); } catch (e) { return []; }
      },
      id(id) { return document.getElementById(id); },
      matches(el, selector) {
        try { return el && el.matches && el.matches(selector); } catch (e) { return false; }
      },
      closest(el, selector) {
        try { return el && el.closest ? el.closest(selector) : null; } catch (e) { return null; }
      }
    };
    // ──────────────────────────────────────────────

    window.SEOTools = {};
    const DT = window.DESIGN_TOKENS || {};

// ==================== COMMON PATTERNS ====================

/**
 * Creates a standard tool header with gradient background.
 * @param {string} title - Tool title
 * @param {string} subtitle - Tool subtitle
 * @param {string} [gradient] - Custom gradient
 * @returns {HTMLElement}
 */
GDI.createToolHeader = function(title, subtitle, gradient = window.DESIGN_TOKENS.colors.primaryGradient) {
  return GDI.createElement('div', {
    styles: {
      background: gradient,
      color: '#FFFFFF',
      padding: '24px',
      borderRadius: window.DESIGN_TOKENS.radii.xl,
      marginBottom: '24px',
      boxShadow: `0 8px 24px ${window.DESIGN_TOKENS.colors.primary}30`,
    },
    children: [
      GDI.createElement('h3', {
        styles: { margin: '0 0 8px', fontSize: DT.typography.sizes.xl, fontWeight: DT.typography.weights.bold },
        text: title,
      }),
      GDI.createElement('p', {
        styles: { margin: '0', opacity: '0.9', fontSize: DT.typography.sizes.base },
        text: subtitle,
      }),
    ],
  });
}

/**
 * Creates a section card for grouping content.
 * @param {string} title - Section title
 * @param {HTMLElement|HTMLElement[]} content - Content elements
 * @param {Object} [options]
 * @returns {HTMLElement}
 */
GDI.createSection = function(title, content, options = {}) {
  const { padding = '20px', marginBottom = '16px' } = options;
  
  const section = GDI.createElement('div', {
    styles: {
      background: 'var(--gdi-surface)',
      border: `1px solid ${'var(--gdi-border)'}`,
      borderRadius: window.DESIGN_TOKENS.radii.xl,
      padding: padding,
      marginBottom: marginBottom,
      boxShadow: DT.shadows.xs,
    },
  });
  
  if (title) {
    const heading = GDI.createElement('h4', {
      styles: {
        margin: '0 0 14px',
        fontSize: DT.typography.sizes.md,
        fontWeight: DT.typography.weights.bold,
        color: 'var(--gdi-text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      },
      text: title,
    });
    section.appendChild(heading);
  }
  
  const contentArray = Array.isArray(content) ? content : [content];
  contentArray.forEach(child => section.appendChild(child));
  
  return section;
}

/**
 * Creates a stat grid.
 * @param {Array} stats - [{ label, value, color?, icon? }]
 * @returns {HTMLElement}
 */
function createStatGrid(stats = []) {
  return GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
      gap: '12px',
      marginBottom: '20px',
    },
    children: stats.map(stat => GDI.createStatCard({
      label: stat.label,
      value: stat.value,
      icon: stat.icon || '📊',
      color: stat.color || window.DESIGN_TOKENS.colors.primary,
    })),
  });
}

// ==================== TOOL: COPY URL / DOMAIN ====================

/**
 * Copies the current page URL to clipboard.
 */
function toolCopyUrl() {
  const url = window.location.href;
  GDI.copyToClipboard(url).then(success => {
    GDI.showNotification(success ? '✅ URL copied to clipboard!' : '❌ Failed to copy URL', 
      success ? 'success' : 'error');
  });
}

/**
 * Copies the current domain to clipboard.
 */
function toolCopyDomain() {
  const domain = window.location.hostname.replace(/^www\./, '');
  GDI.copyToClipboard(domain).then(success => {
    GDI.showNotification(success ? `✅ Domain copied: ${domain}` : '❌ Failed to copy domain',
      success ? 'success' : 'error');
  });
}

// ==================== TOOL: SCROLL TO BOTTOM ====================

function toolScrollToBottom() {
  // Get the maximum scroll height between the body and the HTML document
  const scrollHeight = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight,
    document.body.offsetHeight,
    document.documentElement.offsetHeight,
    document.documentElement.clientHeight
  );

  window.scrollTo({ 
    top: scrollHeight, 
    left: 0, 
    behavior: 'smooth' 
  });
  
  GDI.showNotification('⬇️ Scrolled to bottom', 'success');
}

// ==================== TOOL: URL SLUG GENERATOR ====================

function toolUrlSlugGenerator() {
  const content = GDI.createElement('div', { styles: { padding: '0' } });
  
  // Header
  content.appendChild(GDI.createToolHeader(
    '🔗 URL Slug Generator',
    'Convert text into a clean, SEO-friendly URL slug with live preview'
  ));
  
  // Input field
  const { wrapper: inputWrapper, input: slugInput } = GDI.createInputField({
    label: '📝 Enter Text',
    id: 'slug-input',
    placeholder: 'Enter your blog post title or text here... ✍️',
    required: false,
    type: 'text',
    defaultValue: document.title || '',
  });
  
  // Character count
  const charCount = GDI.createElement('div', {
    styles: {
      fontSize: DT.typography.sizes.xs,
      color: 'var(--gdi-text-muted)',
      textAlign: 'right',
      marginTop: '4px',
    },
    text: '0 / 200 characters',
  });
  inputWrapper.appendChild(charCount);
  
  // Options
  const optionsGrid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '12px',
      marginBottom: '20px',
    },
  });
  
  const options = [
    { id: 'remove-stopwords', label: 'Remove stop words', checked: true },
    { id: 'allow-numbers', label: 'Allow numbers', checked: false },
    { id: 'limit-length', label: 'Limit to 60 chars', checked: true },
  ];
  
  const optionStates = {};
  
  options.forEach(opt => {
    const label = GDI.createElement('label', {
      styles: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: DT.typography.sizes.base,
        fontWeight: DT.typography.weights.medium,
        color: 'var(--gdi-text-secondary)',
        cursor: 'pointer',
      },
    });
    
    const checkbox = GDI.createElement('input', {
      attrs: { type: 'checkbox', id: opt.id },
    });
    checkbox.checked = opt.checked;
    optionStates[opt.id] = opt.checked;
    
    checkbox.addEventListener('change', () => {
      optionStates[opt.id] = checkbox.checked;
      updateSlug();
    });
    
    const text = GDI.createElement('span', { text: opt.label });
    
    label.appendChild(checkbox);
    label.appendChild(text);
    optionsGrid.appendChild(label);
  });
  
  // Output field
  const { wrapper: outputWrapper, input: slugOutput } = GDI.createInputField({
    label: '🎯 Generated Slug',
    id: 'slug-output',
    placeholder: 'your-slug-will-appear-here',
    type: 'text',
  });
  
  // Preview URL
  const previewBox = GDI.createElement('div', {
    styles: {
      background: 'var(--gdi-surface-secondary)',
      border: `1px dashed ${'var(--gdi-border)'}`,
      borderRadius: window.DESIGN_TOKENS.radii.lg,
      padding: '14px',
      marginBottom: '16px',
      fontFamily: DT.typography.fontMono,
      fontSize: DT.typography.sizes.base,
    },
  });
  
  const previewPrefix = GDI.createElement('span', {
    styles: { color: 'var(--gdi-text-muted)' },
    text: 'https://example.com/blog/',
  });
  
  const previewSlug = GDI.createElement('span', {
    styles: { color: window.DESIGN_TOKENS.colors.primary, fontWeight: DT.typography.weights.bold },
    text: '',
  });
  
  previewBox.appendChild(previewPrefix);
  previewBox.appendChild(previewSlug);
  
  // Buttons
  const buttonRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '10px', marginTop: '16px' },
  });
  
  const copyBtn = GDI.createButton('📋 Copy Slug', () => {
    const slug = slugOutput.value;
    if (!slug) {
      GDI.showNotification('Nothing to copy! Generate a slug first.', 'warning');
      return;
    }
    GDI.copyToClipboard(slug).then(() => GDI.showNotification('✅ Slug copied!', 'success'));
  }, { variant: 'success', fullWidth: true });
  
  buttonRow.appendChild(copyBtn);
  
  // Stop words list
  const stopWords = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'up', 'about', 'into', 'through', 'during',
    'before', 'after', 'above', 'below', 'between', 'out', 'off', 'over',
    'under', 'again', 'further', 'then', 'once', 'here', 'there', 'when',
    'where', 'why', 'how', 'all', 'both', 'each', 'few', 'more', 'most',
    'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same',
    'so', 'than', 'too', 'very', 'is', 'am', 'are', 'was', 'were', 'be',
    'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will',
    'would', 'shall', 'should', 'may', 'might', 'must', 'can', 'could'
  ]);
  
  // Slug generation logic
  function generateSlug(text) {
    let slug = text.trim().toLowerCase();
    
    // Remove special characters
    slug = slug.replace(/[^a-z0-9\s-]/g, '');
    
    // Split into words
    let words = slug.split(/\s+/);
    
    // Remove stop words if enabled
    if (optionStates['remove-stopwords']) {
      words = words.filter(word => !stopWords.has(word) && word.length > 0);
    }
    
    // Remove numbers if not allowed
    if (!optionStates['allow-numbers']) {
      words = words.filter(word => !/\d/.test(word));
    }
    
    // Join with hyphens
    slug = words.join('-');
    
    // Clean up hyphens
    slug = slug.replace(/-+/g, '-').replace(/^-|-$/g, '');
    
    // Limit length
    if (optionStates['limit-length']) {
      slug = slug.substring(0, 60).replace(/-$/, '');
    }
    
    return slug;
  }
  
  function updateSlug() {
    const text = slugInput.value;
    const slug = generateSlug(text);
    
    slugOutput.value = slug;
    previewSlug.textContent = slug || 'your-slug-here';
    charCount.textContent = `${text.length} / 200 characters`;
    
    // Color coding
    if (text.length > 180) charCount.style.color = window.DESIGN_TOKENS.colors.warning;
    if (text.length >= 200) charCount.style.color = window.DESIGN_TOKENS.colors.error;
    if (text.length <= 180) charCount.style.color = 'var(--gdi-text-muted)';
  }
  
  slugInput.addEventListener('input', updateSlug);
  
  // Assemble
  const section = GDI.createSection('', [
    inputWrapper,
    optionsGrid,
    outputWrapper,
    previewBox,
    buttonRow,
  ]);
  
  content.appendChild(section);
  
  // Initial update
  updateSlug();
  
  // Show modal
  const { close } = GDI.createModal('URL Slug Generator', content, { width: '580px' });
  
  // Focus input
  setTimeout(() => slugInput.focus(), 150);
}

// ==================== TOOL: WHATSAPP LINK GENERATOR ====================

function toolWhatsappLinkGenerator() {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '💬 WhatsApp Link Generator',
    'Create a direct chat link for any phone number',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  // Get selected text if any
  const selection = window.getSelection()?.toString().trim() || '';
  const cleanNumber = selection.replace(/\D/g, '');
  
  // Phone input
  const { wrapper: phoneWrapper, input: phoneInput } = GDI.createInputField({
    label: '📱 Phone Number (with country code)',
    id: 'wa-phone',
    placeholder: 'e.g., 14155552671',
    type: 'tel',
    defaultValue: cleanNumber,
  });
  
  // Preview box
  const previewBox = GDI.createElement('div', {
    styles: {
      background: '#F0FDF4',
      border: '1px solid #BBF7D0',
      borderRadius: window.DESIGN_TOKENS.radii.lg,
      padding: '16px',
      marginBottom: '16px',
      display: 'none',
    },
  });
  
  const previewLabel = GDI.createElement('div', {
    styles: {
      fontSize: DT.typography.sizes.xs,
      fontWeight: DT.typography.weights.bold,
      color: '#166534',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '6px',
    },
    text: 'Your WhatsApp Link:',
  });
  
  const previewLink = GDI.createElement('a', {
    attrs: { target: '_blank', rel: 'noopener noreferrer' },
    styles: {
      fontSize: DT.typography.sizes.base,
      color: '#128C7E',
      wordBreak: 'break-all',
      textDecoration: 'none',
      fontWeight: DT.typography.weights.semibold,
    },
  });
  
  previewBox.appendChild(previewLabel);
  previewBox.appendChild(previewLink);
  
  // Buttons
  const buttonRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '10px', marginTop: '16px' },
  });
  
  const openBtn = GDI.createButton('🚀 Open Chat', () => {
    const num = phoneInput.value.replace(/\D/g, '');
    if (validatePhone(num)) {
      const url = `https://api.whatsapp.com/send?phone=${num}`;
      window.open(url, '_blank');
    }
  }, { variant: 'success', fullWidth: true });
  
  const copyBtn = GDI.createButton('📋 Copy Link', () => {
    const num = phoneInput.value.replace(/\D/g, '');
    if (validatePhone(num)) {
      const url = `https://api.whatsapp.com/send?phone=${num}`;
      GDI.copyToClipboard(url).then(() => GDI.showNotification('✅ Link copied!', 'success'));
    }
  }, { variant: 'primary', fullWidth: true });
  
  buttonRow.appendChild(openBtn);
  buttonRow.appendChild(copyBtn);
  
  // Validation
  function validatePhone(num) {
    if (num.length < 5 || num.length > 15) {
      GDI.showNotification('Enter a valid phone number (5–15 digits).', 'warning');
      return false;
    }
    return true;
  }
  
  function updatePreview() {
    const num = phoneInput.value.replace(/\D/g, '');
    if (num.length >= 5) {
      const url = `https://api.whatsapp.com/send?phone=${num}`;
      previewLink.href = url;
      previewLink.textContent = url;
      previewBox.style.display = 'block';
    } else {
      previewBox.style.display = 'none';
    }
  }
  
  phoneInput.addEventListener('input', updatePreview);
  updatePreview();
  
  // Assemble
  const section = GDI.createSection('', [phoneWrapper, previewBox, buttonRow]);
  content.appendChild(section);
  
  const { close } = GDI.createModal('WhatsApp Link Generator', content, { width: '520px' });
  setTimeout(() => phoneInput.focus(), 150);
}

// ==================== TOOL: EMAIL EXTRACTOR ====================

function toolEmailExtractor() {
  const content = GDI.createElement('div');
  
  // Extract emails
  const emailRegex = /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}/g;
  
  const pageText = document.body.innerText || '';
  const emails = new Set();
  
  // Method 1: Regex on visible text
  (pageText.match(emailRegex) || []).forEach(e => emails.add(e.toLowerCase()));
  
  // Method 2: Scan mailto: links
  $GDI.$$('a[href^="mailto:"]').forEach(a => {
    const email = decodeURIComponent(a.getAttribute('href'))
      .replace(/^mailto:/i, '')
      .split('?')[0]
      .trim()
      .toLowerCase();
    if (emailRegex.test(email)) emails.add(email);
  });
  
  // Method 3: Input fields
  $GDI.$$('input[type="email"], input[name*="email"]').forEach(input => {
    const value = input.value || input.placeholder || '';
    (value.match(emailRegex) || []).forEach(e => emails.add(e.toLowerCase()));
  });
  
  // Filter invalid
  const invalidDomains = new Set(['example.com', 'test.com', 'domain.com']);
  const filteredEmails = [...emails]
    .filter(email => {
      const domain = email.split('@')[1];
      return !invalidDomains.has(domain) && email.length < 254;
    })
    .sort();
  
  // Header
  content.appendChild(GDI.createToolHeader(
    '📧 Email Extractor',
    `Found ${filteredEmails.length} unique email address${filteredEmails.length !== 1 ? 'es' : ''}`,
    window.DESIGN_TOKENS.colors.infoGradient
  ));
  
  // Stats
  content.appendChild(createStatGrid([
    { label: 'Total Found', value: filteredEmails.length, icon: '📊', color: window.DESIGN_TOKENS.colors.info },
    { label: 'From Text', value: (pageText.match(emailRegex) || []).length, icon: '📝' },
    { label: 'From mailto:', value: $GDI.$$('a[href^="mailto:"]').length, icon: '🔗' },
  ]));
  
  if (filteredEmails.length === 0) {
    content.appendChild(GDI.createSection('', [
      GDI.createElement('div', {
        styles: {
          textAlign: 'center',
          padding: '40px',
          color: 'var(--gdi-text-muted)',
          fontSize: DT.typography.sizes.md,
        },
        text: 'No emails found on this page.',
      }),
    ]));
  } else {
    // Email list
    const emailList = GDI.createElement('div', {
      styles: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        maxHeight: '350px',
        overflowY: 'auto',
      },
    });
    
    filteredEmails.forEach((email, index) => {
      const row = GDI.createElement('div', {
        styles: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          background: index % 2 === 0 ? 'var(--gdi-surface)' : 'var(--gdi-surface-secondary)',
          border: `1px solid ${'var(--gdi-border)'}`,
          borderRadius: window.DESIGN_TOKENS.radii.md,
          transition: `all ${DT.transitions.fast}`,
        },
      });
      
      row.addEventListener('mouseenter', () => {
        row.style.borderColor = window.DESIGN_TOKENS.colors.primary;
        row.style.transform = 'translateX(4px)';
      });
      
      row.addEventListener('mouseleave', () => {
        row.style.borderColor = 'var(--gdi-border)';
        row.style.transform = 'translateX(0)';
      });
      
      const emailInfo = GDI.createElement('div', {
        styles: { display: 'flex', alignItems: 'center', gap: '12px', flex: '1' },
      });
      
      const indexBadge = GDI.createElement('span', {
        styles: {
          width: '28px',
          height: '28px',
          borderRadius: window.DESIGN_TOKENS.radii.full,
          background: window.DESIGN_TOKENS.colors.primary,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: DT.typography.sizes.sm,
          fontWeight: DT.typography.weights.bold,
          flexShrink: '0',
        },
        text: String(index + 1),
      });
      
      const emailText = GDI.createElement('span', {
        styles: {
          fontFamily: DT.typography.fontMono,
          fontSize: DT.typography.sizes.base,
          fontWeight: DT.typography.weights.medium,
          wordBreak: 'break-all',
        },
        text: email,
      });
      
      emailInfo.appendChild(indexBadge);
      emailInfo.appendChild(emailText);
      
      const copyBtn = GDI.createButton('Copy', () => {
        GDI.copyToClipboard(email).then(() => GDI.showNotification('✅ Email copied!', 'success'));
      }, { variant: 'secondary', fullWidth: false, size: 'sm' });
      
      row.appendChild(emailInfo);
      row.appendChild(copyBtn);
      
      // Click row to copy
      row.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        GDI.copyToClipboard(email).then(() => GDI.showNotification('✅ Email copied!', 'success'));
      });
      
      emailList.appendChild(row);
    });
    
    content.appendChild(GDI.createSection('📋 Extracted Emails', [emailList]));
    
    // Action buttons
    const buttonRow = GDI.createElement('div', {
      styles: { display: 'flex', gap: '10px', marginTop: '16px' },
    });
    
    buttonRow.appendChild(GDI.createButton('📋 Copy All Emails', () => {
      GDI.copyToClipboard(filteredEmails.join('\n')).then(() => 
        GDI.showNotification(`✅ ${filteredEmails.length} emails copied!`, 'success')
      );
    }, { variant: 'primary' }));
    
    buttonRow.appendChild(GDI.createButton('📊 Export CSV', () => {
      const csv = 'Email\n' + filteredEmails.map(e => `"${e}"`).join('\n');
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = url;
      a.download = `emails-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      GDI.showNotification('✅ CSV exported!', 'success');
    }, { variant: 'secondary' }));
    
    content.appendChild(buttonRow);
  }
  
  const { close } = GDI.createModal('Email Extractor', content, { width: '650px' });
}

// ==================== TOOL: DO-FOLLOW HIGHLIGHTER ====================

function toolHighlightDoFollow() {
  // Check if already highlighted
  const existing = $GDI.$$('.gdi-dofollow-highlight, .gdi-nofollow-highlight');
  if (existing.length > 0) {
    toolRemoveHighlights();
    return;
  }
  
  // Inject styles
  if (!GDI.$('#gdi-highlight-styles')) {
    const style = GDI.createElement('style', { attrs: { id: 'gdi-highlight-styles' } });
    style.textContent = `
      .gdi-dofollow-highlight {
        background: #DCFCE7 !important;
        border: 2px solid #22C55E !important;
        border-radius: 6px !important;
        padding: 2px 6px !important;
        transition: all 0.2s !important;
      }
      .gdi-dofollow-highlight:hover {
        background: #BBF7D0 !important;
        transform: scale(1.02) !important;
      }
      .gdi-nofollow-highlight {
        background: #FEE2E2 !important;
        border: 2px solid #EF4444 !important;
        border-radius: 6px !important;
        padding: 2px 6px !important;
        transition: all 0.2s !important;
      }
      .gdi-nofollow-highlight:hover {
        background: #FECACA !important;
      }
    `;
    document.head.appendChild(style);
  }
  
  const links = $GDI.$$('a[href]');
  let doFollowCount = 0;
  let noFollowCount = 0;
  
  links.forEach(link => {
    const rel = (link.getAttribute('rel') || '').toLowerCase();
    const isNofollow = rel.includes('nofollow');
    
    if (isNofollow) {
      link.classList.add('gdi-nofollow-highlight');
      noFollowCount++;
    } else {
      link.classList.add('gdi-dofollow-highlight');
      doFollowCount++;
    }
    
    // Store original styles for removal
    if (!link.dataset.gdiOriginalStyles) {
      link.dataset.gdiOriginalStyles = JSON.stringify({
        background: link.style.background,
        border: link.style.border,
        borderRadius: link.style.borderRadius,
        padding: link.style.padding,
      });
    }
  });
  
  GDI.showNotification(
    `✅ Highlighted ${doFollowCount} do-follow & ${noFollowCount} no-follow links`,
    'success'
  );
}

function toolRemoveHighlights() {
  const highlighted = $GDI.$$('.gdi-dofollow-highlight, .gdi-nofollow-highlight');
  
  highlighted.forEach(link => {
    link.classList.remove('gdi-dofollow-highlight', 'gdi-nofollow-highlight');
    
    // Restore original styles
    if (link.dataset.gdiOriginalStyles) {
      try {
        const original = JSON.parse(link.dataset.gdiOriginalStyles);
        Object.entries(original).forEach(([key, value]) => {
          link.style[key] = value;
        });
        delete link.dataset.gdiOriginalStyles;
      } catch (e) {}
    }
  });
  
  // Remove style element
  const styleEl = GDI.$('#gdi-highlight-styles');
  if (styleEl) styleEl.remove();
  
  GDI.showNotification('✅ All highlights removed', 'success');
}


// ==================== TOOL: LINK EXTRACTOR & ANALYZER ====================

function toolExtractLinks() {
  const content = GDI.createElement('div');
  
  // Collect link data
  const currentDomain = window.location.hostname;
  const links = $GDI.$$('a[href]');
  const linkData = [];
  
  let internalCount = 0, externalCount = 0, nofollowCount = 0, dofollowCount = 0;
  
  links.forEach((anchor, index) => {
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('javascript:') || href === '#' || 
        href.startsWith('mailto:') || href.startsWith('tel:')) return;
    
    const text = GDI.cleanText(anchor.textContent).substring(0, 150) || '[No Anchor Text]';
    const rel = (anchor.getAttribute('rel') || '').toLowerCase();
    const isNofollow = rel.includes('nofollow');
    const isSponsored = rel.includes('sponsored');
    const opensInNewTab = anchor.getAttribute('target') === '_blank';
    
    let fullUrl, isExternal = false;
    try {
      fullUrl = new URL(href, window.location.origin).href;
      isExternal = new URL(fullUrl).hostname !== currentDomain;
    } catch (e) {
      fullUrl = href;
    }
    
    if (isExternal) externalCount++;
    else internalCount++;
    
    if (isNofollow) nofollowCount++;
    else dofollowCount++;
    
    linkData.push({
      index: index + 1,
      url: fullUrl,
      text: text,
      isExternal,
      isNofollow,
      isSponsored,
      opensInNewTab,
      domain: isExternal ? new URL(fullUrl).hostname.replace(/^www\./, '') : currentDomain,
    });
  });
  
  // External domain analysis
  const domainCounts = {};
  linkData.filter(l => l.isExternal).forEach(link => {
    domainCounts[link.domain] = (domainCounts[link.domain] || 0) + 1;
  });
  
  const topDomains = Object.entries(domainCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  
  // Header
  content.appendChild(GDI.createToolHeader(
    '🔗 Link Extractor & Analyzer',
    `${linkData.length} links found • ${internalCount} internal • ${externalCount} external`
  ));
  
  // Stats grid
  content.appendChild(createStatGrid([
    { label: 'Total Links', value: linkData.length, icon: '🔗', color: window.DESIGN_TOKENS.colors.primary },
    { label: 'Internal', value: internalCount, icon: '🏠', color: window.DESIGN_TOKENS.colors.success },
    { label: 'External', value: externalCount, icon: '🌐', color: window.DESIGN_TOKENS.colors.info },
    { label: 'DoFollow', value: dofollowCount, icon: '✅', color: window.DESIGN_TOKENS.colors.success },
    { label: 'NoFollow', value: nofollowCount, icon: '🚫', color: window.DESIGN_TOKENS.colors.warning },
    { label: 'Sponsored', value: linkData.filter(l => l.isSponsored).length, icon: '💰', color: window.DESIGN_TOKENS.colors.error },
  ]));
  
  // Filter bar
  const filterBar = GDI.createElement('div', {
    styles: {
      display: 'flex',
      gap: '8px',
      marginBottom: '16px',
      flexWrap: 'wrap',
    },
  });
  
  const filterBtns = [
    { label: 'All Links', filter: 'all', active: true },
    { label: 'Internal', filter: 'internal' },
    { label: 'External', filter: 'external' },
    { label: 'DoFollow', filter: 'dofollow' },
    { label: 'NoFollow', filter: 'nofollow' },
  ];
  
  let activeFilter = 'all';
  
  filterBtns.forEach(btn => {
    const filterBtn = GDI.createElement('button', {
      styles: {
        padding: '6px 14px',
        border: `1px solid ${btn.active ? window.DESIGN_TOKENS.colors.primary : 'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.full,
        background: btn.active ? window.DESIGN_TOKENS.colors.primary : 'var(--gdi-surface)',
        color: btn.active ? '#FFFFFF' : 'var(--gdi-text-secondary)',
        fontSize: DT.typography.sizes.sm,
        fontWeight: DT.typography.weights.semibold,
        cursor: 'pointer',
        transition: `all ${DT.transitions.fast}`,
      },
      text: btn.label,
    });
    
    filterBtn.addEventListener('click', () => {
      activeFilter = btn.filter;
      filterBar.querySelectorAll('button').forEach(b => {
        b.style.background = 'var(--gdi-surface)';
        b.style.color = 'var(--gdi-text-secondary)';
        b.style.borderColor = 'var(--gdi-border)';
      });
      filterBtn.style.background = window.DESIGN_TOKENS.colors.primary;
      filterBtn.style.color = '#FFFFFF';
      filterBtn.style.borderColor = window.DESIGN_TOKENS.colors.primary;
      
      filterLinks();
    });
    
    filterBar.appendChild(filterBtn);
  });
  
  content.appendChild(filterBar);
  
  // Link list container
  const linkList = GDI.createElement('div', {
    styles: {
      maxHeight: '400px',
      overflowY: 'auto',
      border: `1px solid ${'var(--gdi-border)'}`,
      borderRadius: window.DESIGN_TOKENS.radii.lg,
    },
  });
  
  function renderLinks(filteredLinks) {
    linkList.innerHTML = '';
    
    filteredLinks.forEach((link, idx) => {
      const row = GDI.createElement('div', {
        styles: {
          padding: '12px 16px',
          borderBottom: `1px solid ${'var(--gdi-border-light)'}`,
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
          transition: `background ${DT.transitions.fast}`,
        },
      });
      
      row.addEventListener('mouseenter', () => {
        row.style.background = 'var(--gdi-surface-secondary)';
      });
      
      row.addEventListener('mouseleave', () => {
        row.style.background = '';
      });
      
      // Type badge
      const typeBadge = GDI.createBadge(
        link.isExternal ? 'External' : 'Internal',
        link.isExternal ? 'info' : 'success'
      );
      
      // Follow badge
      const followBadge = GDI.createBadge(
        link.isNofollow ? 'NoFollow' : 'DoFollow',
        link.isNofollow ? 'warning' : 'success'
      );
      
      const badges = GDI.createElement('div', {
        styles: {
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          minWidth: '80px',
          flexShrink: '0',
        },
      });
      badges.appendChild(typeBadge);
      badges.appendChild(followBadge);
      
      if (link.isSponsored) {
        badges.appendChild(GDI.createBadge('Sponsored', 'warning'));
      }
      
      // Link info
      const info = GDI.createElement('div', {
        styles: { flex: '1', minWidth: '0' },
      });
      
      const anchorText = GDI.createElement('div', {
        styles: {
          fontSize: DT.typography.sizes.base,
          fontWeight: DT.typography.weights.semibold,
          color: 'var(--gdi-text-primary)',
          marginBottom: '4px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        },
        text: link.text,
      });
      
      const urlText = GDI.createElement('div', {
        styles: {
          fontSize: DT.typography.sizes.sm,
          color: window.DESIGN_TOKENS.colors.primary,
          fontFamily: DT.typography.fontMono,
          wordBreak: 'break-all',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        },
        text: link.url.length > 70 ? link.url.substring(0, 67) + '...' : link.url,
      });
      
      info.appendChild(anchorText);
      info.appendChild(urlText);
      
      // Copy button
      const copyBtn = GDI.createButton('Copy', () => {
        GDI.copyToClipboard(link.url).then(() => GDI.showNotification('✅ URL copied!', 'success'));
      }, { variant: 'secondary', fullWidth: false, size: 'sm' });
      
      row.appendChild(badges);
      row.appendChild(info);
      row.appendChild(copyBtn);
      
      // Click row to visit
      row.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        window.open(link.url, '_blank');
      });
      
      row.style.cursor = 'pointer';
      
      linkList.appendChild(row);
    });
  }
  
  function filterLinks() {
    let filtered = linkData;
    
    switch (activeFilter) {
      case 'internal':
        filtered = linkData.filter(l => !l.isExternal);
        break;
      case 'external':
        filtered = linkData.filter(l => l.isExternal);
        break;
      case 'dofollow':
        filtered = linkData.filter(l => !l.isNofollow);
        break;
      case 'nofollow':
        filtered = linkData.filter(l => l.isNofollow);
        break;
    }
    
    renderLinks(filtered);
  }
  
  filterLinks();
  
  content.appendChild(linkList);
  
  // Top domains section
  if (topDomains.length > 0) {
    const domainSection = GDI.createSection('🌐 Top External Domains', [
      GDI.createElement('div', {
        styles: { display: 'flex', flexDirection: 'column', gap: '8px' },
        children: topDomains.map(([domain, count], i) => {
          const maxCount = topDomains[0][1];
          const barWidth = (count / maxCount) * 100;
          
          return GDI.createElement('div', {
            styles: {
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 12px',
              background: 'var(--gdi-surface-secondary)',
              borderRadius: window.DESIGN_TOKENS.radii.md,
            },
            children: [
              GDI.createElement('span', {
                styles: {
                  width: '24px',
                  height: '24px',
                  borderRadius: window.DESIGN_TOKENS.radii.full,
                  background: window.DESIGN_TOKENS.colors.primary,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: DT.typography.sizes.xs,
                  fontWeight: DT.typography.weights.bold,
                  flexShrink: '0',
                },
                text: String(i + 1),
              }),
              GDI.createElement('span', {
                styles: {
                  flex: '1',
                  fontSize: DT.typography.sizes.base,
                  fontWeight: DT.typography.weights.medium,
                  color: 'var(--gdi-text-primary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                },
                text: domain,
              }),
              GDI.createElement('div', {
                styles: { flex: '1', maxWidth: '150px' },
                children: [
                  GDI.createElement('div', {
                    styles: {
                      height: '6px',
                      background: 'var(--gdi-surface-tertiary)',
                      borderRadius: window.DESIGN_TOKENS.radii.full,
                      overflow: 'hidden',
                    },
                    children: [
                      GDI.createElement('div', {
                        styles: {
                          width: `${barWidth}%`,
                          height: '100%',
                          background: window.DESIGN_TOKENS.colors.primaryGradient,
                          borderRadius: window.DESIGN_TOKENS.radii.full,
                          transition: 'width 0.5s ease',
                        },
                      }),
                    ],
                  }),
                ],
              }),
              GDI.createElement('span', {
                styles: {
                  fontSize: DT.typography.sizes.sm,
                  fontWeight: DT.typography.weights.bold,
                  color: window.DESIGN_TOKENS.colors.primary,
                  minWidth: '40px',
                  textAlign: 'right',
                },
                text: `${count}x`,
              }),
            ],
          });
        }),
      }),
    ]);
    
    content.appendChild(domainSection);
  }
  
  // Export button
  const exportBtn = GDI.createButton('📊 Export as CSV', () => {
    let csv = 'Index,Type,Follow,Anchor Text,URL\n';
    linkData.forEach(l => {
      csv += `"${l.index}","${l.isExternal ? 'External' : 'Internal'}","${l.isNofollow ? 'NoFollow' : 'DoFollow'}","${l.text.replace(/"/g, '""')}","${l.url}"\n`;
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `links-${currentDomain.replace(/\./g, '-')}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'secondary' });
  
  content.appendChild(GDI.createElement('div', {
    styles: { marginTop: '16px' },
    children: [exportBtn],
  }));
  
  const { close } = GDI.createModal('Link Extractor & Analyzer', content, { width: '800px' });
}

// ==================== TOOL: DOMAIN EXTRACTOR ====================

function toolExtractDomains() {
  const content = GDI.createElement('div');
  
  const currentDomain = window.location.hostname.replace(/^www\./, '');
  
  // Exclusion lists
  const excludedDomains = new Set([
    'google.com', 'facebook.com', 'twitter.com', 'instagram.com', 
    'linkedin.com', 'youtube.com', 'pinterest.com', 'reddit.com',
    'amazon.com', 'wikipedia.org', 'github.com'
  ]);
  
  const excludedPatterns = ['cdn', 'static', 'analytics', 'tracking', 'pixel'];
  
  // Collect domains
  const domainMap = new Map();
  
  $GDI.$$('a[href]').forEach(anchor => {
    try {
      const url = new URL(anchor.href);
      const domain = url.hostname.replace(/^www\./, '').toLowerCase();
      
      if (domain === currentDomain) return;
      if (excludedDomains.has(domain)) return;
      if (excludedPatterns.some(p => domain.includes(p))) return;
      
      if (!domainMap.has(domain)) {
        domainMap.set(domain, {
          domain,
          count: 0,
          firstUrl: anchor.href,
          texts: new Set(),
        });
      }
      
      const entry = domainMap.get(domain);
      entry.count++;
      entry.texts.add(GDI.cleanText(anchor.textContent).substring(0, 80));
    } catch (e) {}
  });
  
  const sortedDomains = [...domainMap.values()]
    .sort((a, b) => b.count - a.count);
  
  // Header
  content.appendChild(GDI.createToolHeader(
    '🌐 External Domain Extractor',
    `${sortedDomains.length} unique domains found • ${sortedDomains.reduce((s, d) => s + d.count, 0)} total references`,
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  // Stats
  content.appendChild(createStatGrid([
    { label: 'Unique Domains', value: sortedDomains.length, icon: '🌐', color: '#E65100' },
    { label: 'Total Refs', value: sortedDomains.reduce((s, d) => s + d.count, 0), icon: '🔗' },
    { label: 'Avg Refs/Domain', value: (sortedDomains.reduce((s, d) => s + d.count, 0) / sortedDomains.length || 1).toFixed(1), icon: '📊' },
    { label: 'Top Domain', value: sortedDomains[0]?.count || 0, icon: '🏆' },
  ]));
  
  if (sortedDomains.length === 0) {
    content.appendChild(GDI.createSection('', [
      GDI.createElement('div', {
        styles: { textAlign: 'center', padding: '40px', color: 'var(--gdi-text-muted)' },
        text: 'No external domains found on this page.',
      }),
    ]));
  } else {
    // Search/filter
    const { wrapper: searchWrapper, input: searchInput } = GDI.createInputField({
      label: '🔍 Filter Domains',
      id: 'domain-filter',
      placeholder: 'Filter by domain name...',
      type: 'text',
    });
    searchWrapper.style.marginBottom = '16px';
    
    const domainList = GDI.createElement('div', {
      styles: {
        maxHeight: '400px',
        overflowY: 'auto',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.lg,
      },
    });
    
    function renderDomains(filter) {
      const filtered = filter 
        ? sortedDomains.filter(d => d.domain.includes(filter.toLowerCase()))
        : sortedDomains;
      
      domainList.innerHTML = '';
      
      filtered.forEach((item, i) => {
        const row = GDI.createElement('div', {
          styles: {
            padding: '12px 16px',
            borderBottom: `1px solid ${'var(--gdi-border-light)'}`,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            transition: `all ${DT.transitions.fast}`,
          },
        });
        
        row.addEventListener('mouseenter', () => {
          row.style.background = 'var(--gdi-surface-secondary)';
        });
        
        row.addEventListener('mouseleave', () => {
          row.style.background = '';
        });
        
        // Rank
        row.appendChild(GDI.createElement('span', {
          styles: {
            width: '28px',
            height: '28px',
            borderRadius: window.DESIGN_TOKENS.radii.full,
            background: i < 3 ? '#E65100' : 'var(--gdi-surface-tertiary)',
            color: i < 3 ? '#FFFFFF' : 'var(--gdi-text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: DT.typography.sizes.sm,
            fontWeight: DT.typography.weights.bold,
            flexShrink: '0',
          },
          text: String(i + 1),
        }));
        
        // Domain info
        const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' } });
        
        info.appendChild(GDI.createElement('div', {
          styles: {
            fontSize: DT.typography.sizes.md,
            fontWeight: DT.typography.weights.bold,
            fontFamily: DT.typography.fontMono,
            color: 'var(--gdi-text-primary)',
            marginBottom: '4px',
          },
          text: item.domain,
        }));
        
        if (item.texts.size > 0) {
          info.appendChild(GDI.createElement('div', {
            styles: {
              fontSize: DT.typography.sizes.xs,
              color: 'var(--gdi-text-muted)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            },
            text: `From: ${[...item.texts].slice(0, 2).join(' • ')}`,
          }));
        }
        
        // Count badge
        const countBadge = GDI.createElement('span', {
          styles: {
            padding: '4px 12px',
            borderRadius: window.DESIGN_TOKENS.radii.full,
            background: '#FFF3E0',
            color: '#E65100',
            fontSize: DT.typography.sizes.sm,
            fontWeight: DT.typography.weights.bold,
            flexShrink: '0',
          },
          text: `${item.count}x`,
        });
        
        // Copy button
        const copyBtn = GDI.createButton('Copy', () => {
          GDI.copyToClipboard(item.domain).then(() => GDI.showNotification('✅ Domain copied!', 'success'));
        }, { variant: 'secondary', fullWidth: false, size: 'sm' });
        
        row.appendChild(info);
        row.appendChild(countBadge);
        row.appendChild(copyBtn);
        
        domainList.appendChild(row);
      });
    }
    
    renderDomains();
    
    searchInput.addEventListener('input', GDI.debounce(() => {
      renderDomains(searchInput.value);
    }, 200));
    
    content.appendChild(searchWrapper);
    content.appendChild(domainList);
    
    // Export buttons
    const buttonRow = GDI.createElement('div', {
      styles: { display: 'flex', gap: '10px', marginTop: '16px' },
    });
    
    buttonRow.appendChild(GDI.createButton('📋 Copy All Domains', () => {
      GDI.copyToClipboard(sortedDomains.map(d => d.domain).join('\n')).then(() =>
        GDI.showNotification(`✅ ${sortedDomains.length} domains copied!`, 'success')
      );
    }, { variant: 'primary' }));
    
    buttonRow.appendChild(GDI.createButton('📊 Export CSV', () => {
      let csv = 'Rank,Domain,References,First URL\n';
      sortedDomains.forEach((d, i) => {
        csv += `"${i + 1}","${d.domain}","${d.count}","${d.firstUrl}"\n`;
      });
      
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = url;
      a.download = `domains-${currentDomain}-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      GDI.showNotification('✅ CSV exported!', 'success');
    }, { variant: 'secondary' }));
    
    content.appendChild(buttonRow);
  }
  
  const { close } = GDI.createModal('Domain Extractor', content, { width: '750px' });
}

// ==================== TOOL: SOCIAL MEDIA EXTRACTOR ====================

function toolExtractSocial() {
  const content = GDI.createElement('div');
  
  // Social platform database
  const socialPlatforms = {
    'facebook.com': { name: 'Facebook', icon: '📘', color: '#1877F2', category: 'Social' },
    'twitter.com': { name: 'Twitter / X', icon: '🐦', color: '#000000', category: 'Social' },
    'x.com': { name: 'Twitter / X', icon: '🐦', color: '#000000', category: 'Social' },
    'instagram.com': { name: 'Instagram', icon: '📸', color: '#E4405F', category: 'Social' },
    'linkedin.com': { name: 'LinkedIn', icon: '💼', color: '#0A66C2', category: 'Professional' },
    'youtube.com': { name: 'YouTube', icon: '▶️', color: '#FF0000', category: 'Video' },
    'tiktok.com': { name: 'TikTok', icon: '🎵', color: '#000000', category: 'Video' },
    'github.com': { name: 'GitHub', icon: '🐙', color: '#333333', category: 'Dev' },
    'discord.com': { name: 'Discord', icon: '💬', color: '#5865F2', category: 'Chat' },
    'discord.gg': { name: 'Discord', icon: '💬', color: '#5865F2', category: 'Chat' },
    'whatsapp.com': { name: 'WhatsApp', icon: '💚', color: '#25D366', category: 'Chat' },
    't.me': { name: 'Telegram', icon: '✈️', color: '#26A5E4', category: 'Chat' },
    'twitch.tv': { name: 'Twitch', icon: '🎮', color: '#9146FF', category: 'Streaming' },
    'pinterest.com': { name: 'Pinterest', icon: '📌', color: '#BD081C', category: 'Social' },
    'reddit.com': { name: 'Reddit', icon: '🤖', color: '#FF4500', category: 'Community' },
    'medium.com': { name: 'Medium', icon: '✍️', color: '#000000', category: 'Blog' },
  };
  
  // Collect social links
  const socialLinks = new Map();
  
  $GDI.$$('a[href]').forEach(anchor => {
    try {
      const url = new URL(anchor.href);
      const domain = url.hostname.replace(/^www\./, '').toLowerCase();
      
      // Check direct matches
      for (const [platformDomain, platform] of Object.entries(socialPlatforms)) {
        if (domain === platformDomain || domain.endsWith('.' + platformDomain)) {
          if (!socialLinks.has(anchor.href)) {
            socialLinks.set(anchor.href, {
              ...platform,
              url: anchor.href,
              text: GDI.cleanText(anchor.textContent) || platform.name,
            });
          }
        }
      }
    } catch (e) {}
  });
  
  // Also check for social media icons in class names
  const socialIconPatterns = ['facebook', 'twitter', 'instagram', 'linkedin', 'youtube', 'tiktok', 'github'];
  
  $GDI.$$('a[href]').forEach(anchor => {
    const classes = (typeof anchor.className === 'string' ? anchor.className : '').toLowerCase();
    const parentClasses = (typeof anchor.parentElement?.className === 'string' ? anchor.parentElement.className : '').toLowerCase();
    const allClasses = classes + ' ' + parentClasses;
    
    socialIconPatterns.forEach(pattern => {
      if (allClasses.includes(pattern) && !socialLinks.has(anchor.href)) {
        try {
          const url = new URL(anchor.href);
          if (url.protocol.startsWith('http')) {
            const matchingPlatform = Object.entries(socialPlatforms).find(([domain]) =>
              url.hostname.includes(domain)
            );
            
            if (matchingPlatform) {
              socialLinks.set(anchor.href, {
                ...matchingPlatform[1],
                url: anchor.href,
                text: GDI.cleanText(anchor.textContent) || matchingPlatform[1].name,
              });
            }
          }
        } catch (e) {}
      }
    });
  });
  
  const uniqueLinks = [...socialLinks.values()];
  
  // Group by category
  const byCategory = {};
  uniqueLinks.forEach(link => {
    if (!byCategory[link.category]) byCategory[link.category] = [];
    byCategory[link.category].push(link);
  });
  
  // Header
  content.appendChild(GDI.createToolHeader(
    '📱 Social Media Extractor',
    `${uniqueLinks.length} social profiles found across ${Object.keys(byCategory).length} categories`,
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  // Stats
  content.appendChild(createStatGrid([
    { label: 'Total Links', value: uniqueLinks.length, icon: '🔗', color: '#7B1FA2' },
    { label: 'Categories', value: Object.keys(byCategory).length, icon: '📂' },
    { label: 'Platforms', value: new Set(uniqueLinks.map(l => l.name)).size, icon: '🏢' },
  ]));
  
  if (uniqueLinks.length === 0) {
    content.appendChild(GDI.createSection('', [
      GDI.createElement('div', {
        styles: { textAlign: 'center', padding: '40px', color: 'var(--gdi-text-muted)' },
        text: 'No social media links found on this page.',
      }),
    ]));
  } else {
    // Render by category
    Object.entries(byCategory).sort(([a], [b]) => a.localeCompare(b)).forEach(([category, links]) => {
      const categorySection = GDI.createSection(`📁 ${category} (${links.length})`, [
        GDI.createElement('div', {
          styles: { display: 'grid', gap: '10px' },
          children: links.map(link => {
            const card = GDI.createElement('div', {
              styles: {
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px',
                background: 'var(--gdi-surface)',
                border: `1px solid ${'var(--gdi-border)'}`,
                borderRadius: window.DESIGN_TOKENS.radii.lg,
                cursor: 'pointer',
                transition: `all ${DT.transitions.fast}`,
              },
              children: [
                // Platform icon
                GDI.createElement('div', {
                  styles: {
                    width: '44px',
                    height: '44px',
                    borderRadius: window.DESIGN_TOKENS.radii.lg,
                    background: link.color,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px',
                    flexShrink: '0',
                  },
                  text: link.icon,
                }),
                // Info
                GDI.createElement('div', {
                  styles: { flex: '1', minWidth: '0' },
                  children: [
                    GDI.createElement('div', {
                      styles: {
                        fontSize: DT.typography.sizes.md,
                        fontWeight: DT.typography.weights.bold,
                        color: 'var(--gdi-text-primary)',
                        marginBottom: '2px',
                      },
                      text: link.name,
                    }),
                    GDI.createElement('div', {
                      styles: {
                        fontSize: DT.typography.sizes.sm,
                        color: window.DESIGN_TOKENS.colors.primary,
                        fontFamily: DT.typography.fontMono,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      },
                      text: link.url.length > 50 ? link.url.substring(0, 47) + '...' : link.url,
                    }),
                  ],
                }),
                // Copy button
                GDI.createButton('Copy', (e) => {
                  e.stopPropagation();
                  GDI.copyToClipboard(link.url).then(() => GDI.showNotification('✅ Link copied!', 'success'));
                }, { variant: 'secondary', fullWidth: false, size: 'sm' }),
              ],
            });
            
            card.addEventListener('click', () => {
              window.open(link.url, '_blank');
            });
            
            return card;
          }),
        }),
      ]);
      
      content.appendChild(categorySection);
    });
    
    // Copy all button
    content.appendChild(GDI.createButton('📋 Copy All Social Links', () => {
      const text = uniqueLinks.map(l => `${l.name}: ${l.url}`).join('\n');
      GDI.copyToClipboard(text).then(() => GDI.showNotification('✅ All links copied!', 'success'));
    }, { variant: 'primary' }));
  }
  
  const { close } = GDI.createModal('Social Media Extractor', content, { width: '700px' });
}

// ==================== TOOL: BLOG PAGE FINDER (UPGRADED) ====================

function toolFindBlog() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });
  const baseUrl = window.location.origin;
  
  // Blog path candidates
  const blogPaths = [
    { path: '/blog', weight: 10 },
    { path: '/blogs', weight: 9 },
    { path: '/news', weight: 8 },
    { path: '/articles', weight: 7 },
    { path: '/posts', weight: 6 },
    { path: '/stories', weight: 5 },
    { path: '/journal', weight: 5 },
    { path: '/insights', weight: 4 },
    { path: '/updates', weight: 3 },
  ];
  
  // Blog-related keywords
  const blogKeywords = ['blog', 'article', 'post', 'news', 'story'];
  
  // Header
  const headerWrap = GDI.createElement('div', { styles: { flexShrink: '0' } });
  headerWrap.appendChild(GDI.createToolHeader(
    '📰 Blog Page Finder',
    'Deep scanning for blog pages, RSS feeds, and article directories...',
    'var(--gdi-primary-gradient)'
  ));
  content.appendChild(headerWrap);
  
  // Loading indicator
  const loadingSection = GDI.createSection('🔍 Scanning...', [
    GDI.createElement('div', {
      styles: { textAlign: 'center', padding: '40px' },
      children: [
        GDI.createElement('div', {
          styles: { fontSize: '40px', marginBottom: '16px', animation: 'gdi-pulse 1.5s infinite' },
          text: '🔍',
        }),
        GDI.createElement('div', {
          styles: { color: 'var(--gdi-text-muted)', fontSize: '14px' },
          text: 'Scanning common blog paths, internal links, and RSS feeds...',
        }),
      ],
    }),
  ]);
  
  content.appendChild(loadingSection);
  
  // Results container (hidden initially)
  const resultsContainer = GDI.createElement('div', { 
    styles: { display: 'none', flex: '1', overflowY: 'auto', paddingRight: '4px', flexDirection: 'column', gap: '16px' },
    attrs: { className: 'gdi-scrollbar' }
  });
  
  content.appendChild(resultsContainer);
  
  const { close } = GDI.createModal('Blog Page Finder', content, { width: '650px', maxWidth: '95vw' });
  
  // Advanced Scan: Look for RSS/Atom feeds
  function scanForFeeds() {
    const feeds = [];
    document.querySelectorAll('link[type="application/rss+xml"], link[type="application/atom+xml"]').forEach(link => {
      if (link.href) {
        let url = link.href;
        // Often feeds are at /blog/feed/, so we can strip /feed/ to guess the blog URL
        if (url.endsWith('/feed') || url.endsWith('/feed/')) {
          url = url.replace(/\/feed\/?$/, '');
        }
        feeds.push({
          url,
          text: 'RSS/Atom Feed Source',
          keyword: 'feed',
          source: 'Meta Tags (High Confidence)',
          weight: 12 // Very high weight
        });
      }
    });
    return feeds;
  }
  
  // Scan for blog links on page
  function scanPageForBlogLinks() {
    const foundLinks = [];
    const currentDomain = window.location.hostname.replace(/^www\./, '');
    
    $GDI.$$('a[href]').forEach(anchor => {
      const href = anchor.getAttribute('href') || '';
      if (href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('#')) return;
      
      try {
        const urlObj = new URL(href, baseUrl);
        if (urlObj.hostname.replace(/^www\./, '') !== currentDomain) return; // Only internal links
        
        const text = GDI.cleanText(anchor.textContent).toLowerCase();
        const path = urlObj.pathname.toLowerCase();
        
        blogKeywords.forEach(keyword => {
          if (text.includes(keyword) || path.includes(keyword)) {
            if (!foundLinks.find(l => l.url === urlObj.href)) {
              foundLinks.push({
                url: urlObj.href,
                text: GDI.cleanText(anchor.textContent) || href,
                keyword,
                source: 'Internal Link',
              });
            }
          }
        });
      } catch(e) {}
    });
    
    return foundLinks;
  }
  
  // Check URL with timeout
  async function checkUrl(url, timeout = 3000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
      const response = await fetch(url, {
        method: 'HEAD',
        signal: controller.signal,
        headers: { 'User-Agent': navigator.userAgent },
      });
      clearTimeout(timeoutId);
      return response.ok;
    } catch {
      clearTimeout(timeoutId);
      return false;
    }
  }
  
  // Perform search
  async function searchBlogPage() {
    const results = [];
    
    // 1. RSS Feeds (Fastest and most accurate)
    const feedResults = scanForFeeds();
    results.push(...feedResults);
    
    // 2. Check common paths
    const pathResults = await Promise.all(
      blogPaths.map(async ({ path, weight }) => {
        const url = baseUrl + path;
        const ok = await checkUrl(url);
        return ok ? { url, weight, source: 'Common Path' } : null;
      })
    );
    
    results.push(...pathResults.filter(Boolean));
    
    // 3. Scan page links
    const pageLinks = scanPageForBlogLinks();
    // Only verify top 5 to save time
    const verifiedLinks = await Promise.all(
      pageLinks.slice(0, 5).map(async (link) => {
        const ok = await checkUrl(link.url);
        return ok ? { ...link } : null;
      })
    );
    
    results.push(...verifiedLinks.filter(Boolean));
    
    // Deduplicate and sort
    const uniqueResults = [];
    const seen = new Set();
    
    results.forEach(r => {
      // Normalize URL for deduplication
      const cleanUrl = r.url.replace(/\/$/, '').toLowerCase();
      if (!seen.has(cleanUrl)) {
        seen.add(cleanUrl);
        uniqueResults.push({
          ...r,
          score: (r.weight || 0) + (r.source === 'Internal Link' ? 5 : 0),
        });
      }
    });
    
    uniqueResults.sort((a, b) => b.score - a.score);
    
    return uniqueResults;
  }
  
  // Update UI with results
  searchBlogPage().then(results => {
    loadingSection.style.display = 'none';
    resultsContainer.style.display = 'flex';
    
    if (results.length === 0) {
      resultsContainer.appendChild(GDI.createElement('div', {
        styles: { textAlign: 'center', padding: '40px', color: 'var(--gdi-text-muted)', fontSize: '14px' },
        text: 'No blog pages found. Try checking the navigation menu or footer for blog links.',
      }));
    } else {
      // Stats Row
      const statsRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginBottom: '12px', flexShrink: '0' }});
      statsRow.appendChild(GDI.createBadge(`🔍 ${results.length} Candidates Found`, 'primary'));
      
      const hasHighConfidence = results[0].score >= 8;
      if (hasHighConfidence) {
        statsRow.appendChild(GDI.createBadge(`✅ High Confidence Match`, 'success'));
      }
      resultsContainer.appendChild(statsRow);

      // Results List
      const resultsList = GDI.createElement('div', {
        styles: { display: 'flex', flexDirection: 'column', gap: '12px' },
      });

      results.forEach((result, i) => {
        const isTop = i === 0 && result.score >= 8;
        const borderColor = isTop ? 'var(--gdi-success)' : 'var(--gdi-border)';
        const bgColor = isTop ? 'var(--gdi-success-light)' : 'var(--gdi-surface)';
        const badgeBg = isTop ? 'var(--gdi-success)' : 'var(--gdi-primary)';
        
        const card = GDI.createElement('div', {
          styles: {
            display: 'flex', alignItems: 'center', gap: '14px', padding: '16px',
            background: bgColor, border: `2px solid ${borderColor}`,
            borderRadius: window.DESIGN_TOKENS.radii.lg, cursor: 'pointer', transition: `all 0.2s`,
          },
        });
        
        card.addEventListener('click', () => { window.open(result.url, '_blank'); });
        
        card.addEventListener('mouseenter', () => {
          card.style.transform = 'translateY(-2px)';
          card.style.boxShadow = 'var(--gdi-shadow-md)';
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'translateY(0)';
          card.style.boxShadow = 'none';
        });
        
        // Rank badge
        card.appendChild(GDI.createElement('span', {
          styles: {
            width: '36px', height: '36px', borderRadius: '50%',
            background: badgeBg, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', fontWeight: 'bold', flexShrink: '0',
          },
          text: isTop ? '🏆' : String(i + 1),
        }));
        
        // Info
        const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' } });
        
        info.appendChild(GDI.createElement('div', {
          styles: {
            fontSize: '14px', fontWeight: 'bold', color: 'var(--gdi-text-primary)',
            marginBottom: '4px', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          },
          text: result.url,
        }));
        
        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '11px', color: 'var(--gdi-text-muted)', display: 'flex', gap: '10px', flexWrap: 'wrap' },
          children: [
            GDI.createElement('span', { text: `Source: ${result.source}` }),
            GDI.createElement('span', { text: `Confidence Score: ${result.score}/15` }),
          ],
        }));
        
        // Visit button
        card.appendChild(GDI.createButton('Visit →', (e) => {
          e.stopPropagation();
          window.open(result.url, '_blank');
        }, { variant: isTop ? 'success' : 'primary', fullWidth: false, size: 'sm' }));
        
        card.appendChild(info);
        resultsList.appendChild(card);
      });
      
      resultsContainer.appendChild(resultsList);
      
      // Action Buttons
      const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0', flexWrap: 'wrap' } });
      
      btnRow.appendChild(GDI.createButton('📋 Copy All URLs', () => {
        const urls = results.map(r => r.url).join('\n');
        GDI.copyToClipboard(urls).then(() => GDI.showNotification('✅ Copied to clipboard!', 'success'));
      }, { variant: 'secondary' }));

      btnRow.appendChild(GDI.createButton('🚀 Open Top Match', () => {
        window.open(results[0].url, '_blank');
      }, { variant: 'primary' }));

      resultsContainer.appendChild(btnRow);
    }
  });
}

// ==================== TOOL: GUEST POST FINDER ====================

function toolFindGuestPost() {
  const content = GDI.createElement('div');
  const baseUrl = window.location.origin;
  
  // Guest post path candidates
  const gpPaths = [
    { path: '/write-for-us', weight: 10, category: 'Direct' },
    { path: '/guest-post', weight: 10, category: 'Direct' },
    { path: '/guest-posting', weight: 9, category: 'Direct' },
    { path: '/submit-article', weight: 9, category: 'Submission' },
    { path: '/submit-guest-post', weight: 10, category: 'Submission' },
    { path: '/contribute', weight: 9, category: 'Contribution' },
    { path: '/contributors', weight: 8, category: 'Contribution' },
    { path: '/become-a-contributor', weight: 9, category: 'Contribution' },
    { path: '/become-an-author', weight: 8, category: 'Author' },
    { path: '/author-guidelines', weight: 9, category: 'Guidelines' },
    { path: '/writing-guidelines', weight: 8, category: 'Guidelines' },
    { path: '/submission-guidelines', weight: 9, category: 'Guidelines' },
    { path: '/blog/write-for-us', weight: 8, category: 'Blog' },
    { path: '/blog/guest-post', weight: 8, category: 'Blog' },
  ];
  
  // Guest post keywords
  const gpKeywords = [
    'write for us', 'guest post', 'submit article', 'contribute',
    'guest author', 'become a contributor', 'guest blogging'
  ];
  
  // Negative keywords
  const negativeKeywords = ['no guest posts', 'not accepting', 'submissions closed'];
  
  content.appendChild(GDI.createToolHeader(
    '✍️ Guest Post Finder',
    'Searching for guest posting opportunities...',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  // Loading
  const loadingSection = GDI.createSection('🔍 Searching...', [
    GDI.createElement('div', {
      styles: { textAlign: 'center', padding: '40px' },
      children: [
        GDI.createElement('div', {
          styles: { fontSize: '40px', marginBottom: '16px', animation: 'gdi-pulse 1.5s infinite' },
          text: '🔍',
        }),
        GDI.createElement('div', {
          styles: { color: 'var(--gdi-text-muted)' },
          text: 'Scanning for guest post pages on this site...',
        }),
      ],
    }),
  ]);
  
  content.appendChild(loadingSection);
  
  // Results container
  const resultsContainer = GDI.createElement('div', { styles: { display: 'none' } });
  const resultsList = GDI.createElement('div', {
    styles: { display: 'grid', gap: '12px' },
  });
  
  resultsContainer.appendChild(GDI.createSection('📋 Opportunities Found', [resultsList]));
  content.appendChild(resultsContainer);
  
  const { close } = GDI.createModal('Guest Post Finder', content, { width: '750px' });
  
  async function checkUrl(url, timeout = 4000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: { 'User-Agent': navigator.userAgent },
      });
      clearTimeout(timeoutId);
      
      if (response.ok) {
        const text = await response.text();
        const bodyText = text.replace(/<[^>]*>/g, ' ').toLowerCase().substring(0, 5000);
        
        // Check negative keywords
        if (negativeKeywords.some(k => bodyText.includes(k))) {
          return { url, confidence: 0, status: 'Closed' };
        }
        
        // Score the page
        let keywordScore = 0;
        const matchedKeywords = [];
        
        gpKeywords.forEach(kw => {
          const count = (bodyText.match(new RegExp(kw, 'gi')) || []).length;
          if (count > 0) {
            keywordScore += count * 2;
            matchedKeywords.push(kw);
          }
        });
        
        const hasForm = text.includes('<form');
        const hasEmail = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        
        let confidence = Math.min(keywordScore * 5, 100);
        if (hasForm) confidence += 15;
        if (hasEmail) confidence += 10;
        
        const emails = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
        
        return {
          url,
          confidence: Math.min(confidence, 100),
          matchedKeywords: [...new Set(matchedKeywords)].slice(0, 5),
          hasForm,
          emails: [...new Set(emails)].slice(0, 3),
          status: confidence >= 50 ? 'Likely' : confidence >= 25 ? 'Possible' : 'Unlikely',
        };
      }
      return null;
    } catch {
      clearTimeout(timeoutId);
      return null;
    }
  }
  
  async function searchGuestPostPages() {
    const results = [];
    
    // Check known paths
    const pathResults = await Promise.all(
      gpPaths.map(async ({ path, weight, category }) => {
        const result = await checkUrl(baseUrl + path);
        return result ? { ...result, weight, category, source: 'Known Path' } : null;
      })
    );
    
    results.push(...pathResults.filter(Boolean));
    
    // Deduplicate
    const uniqueResults = [];
    const seen = new Set();
    
    results.forEach(r => {
      if (!seen.has(r.url)) {
        seen.add(r.url);
        uniqueResults.push(r);
      }
    });
    
    uniqueResults.sort((a, b) => b.confidence - a.confidence);
    
    return uniqueResults;
  }
  
  searchGuestPostPages().then(results => {
    loadingSection.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    if (results.length === 0) {
      resultsList.appendChild(GDI.createElement('div', {
        styles: { textAlign: 'center', padding: '40px', color: 'var(--gdi-text-muted)', fontSize: DT.typography.sizes.md },
        text: 'No guest post opportunities found on this site.',
      }));
    } else {
      results.forEach((result, i) => {
        const confidenceLevel = result.confidence >= 70 ? 'high' : 
                                result.confidence >= 40 ? 'medium' : 'low';
        
        const confidenceColors = {
          high: { border: window.DESIGN_TOKENS.colors.success, bg: window.DESIGN_TOKENS.colors.successLight, badge: { bg: window.DESIGN_TOKENS.colors.success, text: 'HIGH' } },
          medium: { border: window.DESIGN_TOKENS.colors.warning, bg: window.DESIGN_TOKENS.colors.warningLight, badge: { bg: window.DESIGN_TOKENS.colors.warning, text: 'MED' } },
          low: { border: 'var(--gdi-text-muted)', bg: 'var(--gdi-surface-secondary)', badge: { bg: 'var(--gdi-text-muted)', text: 'LOW' } },
        };
        
        const style = confidenceColors[confidenceLevel];
        
        const card = GDI.createElement('div', {
          styles: {
            padding: '18px',
            background: style.bg,
            border: `2px solid ${style.border}`,
            borderRadius: window.DESIGN_TOKENS.radii.lg,
            transition: `all ${DT.transitions.fast}`,
          },
        });
        
        card.addEventListener('mouseenter', () => {
          card.style.transform = 'translateY(-2px)';
          card.style.boxShadow = DT.shadows.md;
        });
        
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'translateY(0)';
          card.style.boxShadow = 'none';
        });
        
        // Header row
        const headerRow = GDI.createElement('div', {
          styles: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
            flexWrap: 'wrap',
            gap: '8px',
          },
        });
        
        headerRow.appendChild(GDI.createElement('div', {
          styles: { display: 'flex', alignItems: 'center', gap: '8px' },
          children: [
            GDI.createBadge(`#${i + 1}`, 'primary'),
            GDI.createBadge(result.confidence >= 70 ? 'HIGH' : result.confidence >= 40 ? 'MED' : 'LOW',
              result.confidence >= 70 ? 'success' : result.confidence >= 40 ? 'warning' : 'info'),
            GDI.createBadge(result.status, result.status === 'Likely' ? 'success' : 'warning'),
          ],
        }));
        
        const visitBtn = GDI.createButton('Visit Page →', () => {
          window.open(result.url, '_blank');
        }, { variant: 'primary', fullWidth: false });
        
        headerRow.appendChild(visitBtn);
        
        card.appendChild(headerRow);
        
        // URL
        card.appendChild(GDI.createElement('div', {
          styles: {
            fontFamily: DT.typography.fontMono,
            fontSize: DT.typography.sizes.base,
            color: window.DESIGN_TOKENS.colors.primary,
            wordBreak: 'break-all',
            marginBottom: '8px',
          },
          text: result.url,
        }));
        
        // Details
        if (result.matchedKeywords?.length > 0) {
          const kwRow = GDI.createElement('div', {
            styles: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' },
          });
          
          result.matchedKeywords.forEach(kw => {
            kwRow.appendChild(GDI.createElement('span', {
              styles: {
                padding: '3px 8px',
                background: 'var(--gdi-surface-tertiary)',
                borderRadius: window.DESIGN_TOKENS.radii.full,
                fontSize: DT.typography.sizes.xs,
                color: 'var(--gdi-text-secondary)',
              },
              text: kw,
            }));
          });
          
          card.appendChild(kwRow);
        }
        
        // Meta info
        const metaRow = GDI.createElement('div', {
          styles: {
            display: 'flex',
            gap: '12px',
            fontSize: DT.typography.sizes.sm,
            color: 'var(--gdi-text-muted)',
            flexWrap: 'wrap',
          },
          children: [
            GDI.createElement('span', { text: `🎯 Confidence: ${result.confidence}%` }),
            result.hasForm ? GDI.createElement('span', { text: '📝 Has Form' }) : null,
            result.emails?.length > 0 ? GDI.createElement('span', { text: '📧 Has Email' }) : null,
            GDI.createElement('span', { text: `📂 ${result.category}` }),
          ].filter(Boolean),
        });
        
        card.appendChild(metaRow);
        
        // Email chips
        if (result.emails?.length > 0) {
          const emailRow = GDI.createElement('div', {
            styles: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' },
          });
          
          result.emails.forEach(email => {
            const chip = GDI.createElement('span', {
              styles: {
                padding: '4px 10px',
                background: '#DBEAFE',
                color: '#1E40AF',
                borderRadius: window.DESIGN_TOKENS.radii.full,
                fontSize: DT.typography.sizes.xs,
                fontFamily: DT.typography.fontMono,
                cursor: 'pointer',
              },
              text: email,
            });
            
            chip.addEventListener('click', (e) => {
              e.stopPropagation();
              GDI.copyToClipboard(email).then(() => GDI.showNotification('✅ Email copied!', 'success'));
            });
            
            emailRow.appendChild(chip);
          });
          
          card.appendChild(emailRow);
        }
        
        resultsList.appendChild(card);
      });
      
      // Export button
      resultsContainer.appendChild(GDI.createButton('📊 Export Results as CSV', () => {
        let csv = 'Rank,URL,Confidence,Status,Category,Has Form,Emails\n';
        results.forEach((r, i) => {
          csv += `"${i + 1}","${r.url}","${r.confidence}%","${r.status}","${r.category}","${r.hasForm}","${(r.emails || []).join('; ')}"\n`;
        });
        
        const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = GDI.createElement('a');
        a.href = url;
        a.download = `guest-posts-${window.location.hostname}-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        GDI.showNotification('✅ CSV exported!', 'success');
      }, { variant: 'secondary' }));
    }
  });
}

// ==================== TOOL: SMART CONTACT FORM FILLER (ULTIMATE) ====================

function toolFillContactForm(settings = {}) {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '📝 Smart Outreach Auto-Filler',
    'Auto-detects site niche and fills forms with personalized pitches',
    'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)'
  ));

  // --- 1. SMART SITE ANALYSIS ---
  let siteName = '';
  const title = document.title;
  const separators = ['|', '-', '–', '—', '•', '·', ':', '»'];
  for (const sep of separators) {
    const parts = title.split(sep);
    if (parts.length > 1 && parts[0].trim().length > 2) {
      siteName = parts[0].trim(); break;
    }
  }
  if (!siteName) siteName = document.querySelector('meta[property="og:site_name"]')?.getAttribute('content') || '';
  if (!siteName) {
    const domain = window.location.hostname.replace(/^www\./, '').split('.')[0];
    siteName = domain.charAt(0).toUpperCase() + domain.slice(1);
  }

  function analyzeSiteContent() {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
      .map(h => (h.innerText || h.textContent).trim())
      .filter(h => h.length > 10 && h.length < 200).slice(0, 5);
    
    const allText = headings.join(' ').toLowerCase();
    if (allText.match(/tech|software|development|programming|code|digital|ai|app/)) return 'technology';
    if (allText.match(/business|marketing|startup|entrepreneur|finance|sales/)) return 'business';
    if (allText.match(/health|wellness|fitness|medical|nutrition|diet/)) return 'health';
    if (allText.match(/travel|adventure|destination|tour|hotel/)) return 'travel';
    return 'general';
  }
  
  const siteNiche = analyzeSiteContent();

  // --- 2. TEMPLATES ---
  const subjectTemplates = {
    technology: `Tech Content Contribution for ${siteName}`,
    business: `Business Article Contribution to ${siteName}`,
    health: `Health & Wellness Article for ${siteName}`,
    travel: `Travel Guest Post for ${siteName}`,
    general: `Content Contribution Inquiry for ${siteName}`
  };

  const messageTemplates = {
    technology: `Hi ${siteName} team,\n\nI've been following your tech coverage and I'm very interested in contributing a high-quality technical article that would resonate with your audience. I specialize in software development and AI/ML and would love to share unique insights.\n\nDo you currently accept editorial contributions? I'd love to share some topic ideas.\n\nBest,\n[Name]`,
    business: `Hi ${siteName} team,\n\nI've been impressed by your business content and I'm eager to contribute a guest article with actionable insights. With my experience in digital marketing and business strategy, I can offer valuable perspectives.\n\nDo you currently accept guest posts? Let me know and I can send over a few pitches.\n\nBest,\n[Name]`,
    health: `Hi ${siteName} team,\n\nYour health content is truly informative, and I'd love to contribute an evidence-based article on a trending wellness topic that your readers would appreciate.\n\nAre you open to guest contributors right now? I have some great ideas in mind.\n\nBest,\n[Name]`,
    travel: `Hi ${siteName} team,\n\nI've enjoyed your travel content and would love to share destination insights and travel tips that your audience would find valuable and engaging.\n\nDo you currently accept guest posts or destination guides? Let me know!\n\nBest,\n[Name]`,
    general: `Hi ${siteName} team,\n\nI've been exploring your content and I'm interested in contributing a high-quality guest article that provides genuine value to your readers.\n\nDo you currently accept editorial contributions or guest posts? I'd love to share some topic ideas that your audience would enjoy.\n\nBest,\n[Name]`
  };

  // --- 3. UI CONSTRUCTION ---
  const scrollArea = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '16px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  // Stats Bar showing the AI detection
  scrollArea.appendChild(GDI.createElement('div', {
    styles: { display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' },
    children: [
      GDI.createBadge(`🎯 Detected Site: ${siteName}`, 'primary'),
      GDI.createBadge(`📂 Detected Niche: ${siteNiche.toUpperCase()}`, 'info')
    ]
  }));

  const personaSection = GDI.createSection('👤 Your Persona', [
    GDI.createElement('div', { styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }})
  ]);

  const { wrapper: nameWrap, input: nameInput } = GDI.createInputField({ label: 'Full Name', id: 'cf-name', defaultValue: settings.userName || 'John Doe' });
  const { wrapper: emailWrap, input: emailInput } = GDI.createInputField({ label: 'Email Address', id: 'cf-email', defaultValue: settings.userEmail || 'contact@example.com' });
  const { wrapper: phoneWrap, input: phoneInput } = GDI.createInputField({ label: 'Phone (Optional)', id: 'cf-phone', defaultValue: settings.userPhone || '' });
  const { wrapper: subWrap, input: subInput } = GDI.createInputField({ label: 'Subject Line', id: 'cf-sub', defaultValue: subjectTemplates[siteNiche] });

  [nameWrap, emailWrap, phoneWrap, subWrap].forEach(w => w.style.marginBottom = '0');
  personaSection.querySelector('div').appendChild(nameWrap);
  personaSection.querySelector('div').appendChild(emailWrap);
  personaSection.querySelector('div').appendChild(phoneWrap);
  personaSection.querySelector('div').appendChild(subWrap);
  scrollArea.appendChild(personaSection);

  const messageSection = GDI.createSection('✉️ Message Payload', [
    GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' }})
  ]);

  const { wrapper: msgWrap, textarea: msgInput } = GDI.createTextarea({
    label: 'Message Body', id: 'cf-msg', defaultValue: messageTemplates[siteNiche], rows: 8
  });
  msgWrap.style.marginBottom = '0';
  messageSection.querySelector('div').appendChild(msgWrap);
  scrollArea.appendChild(messageSection);
  content.appendChild(scrollArea);

  function updateMessage() {
    const name = nameInput.value.trim() || 'John Doe';
    msgInput.value = messageTemplates[siteNiche].replace(/\[Name\]/g, name);
  }
  nameInput.addEventListener('input', updateMessage);
  updateMessage(); // Run once to inject default name

  // --- 4. AUTO-FILL ENGINE (WITH SCORING & REACT BYPASS) ---
  function executeFill() {
    const formData = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      subject: subInput.value.trim(),
      message: msgInput.value.trim()
    };

    const FIELD_PATTERNS = {
      name: { keywords: ['name', 'full name', 'author', 'first', 'last'], value: formData.name },
      email: { keywords: ['email', 'mail', 'e-mail'], value: formData.email },
      phone: { keywords: ['phone', 'mobile', 'contact', 'cell', 'tel'], value: formData.phone },
      subject: { keywords: ['subject', 'topic', 'regarding', 'title'], value: formData.subject },
      message: { keywords: ['message', 'comment', 'body', 'query', 'inquiry'], isTextarea: true, value: formData.message },
    };

    function calculateMatchScore(element, fieldConfig) {
      let score = 0;
      const text = (
        (element.name || '') + ' ' + (element.id || '') + ' ' + (element.placeholder || '') + ' ' +
        (element.getAttribute('aria-label') || '') + ' ' + (element.closest('label')?.textContent || '')
      ).toLowerCase();
      
      const elementType = (element.type || element.tagName).toLowerCase();
      
      fieldConfig.keywords.forEach(keyword => { if (text.includes(keyword)) score += 10; });
      if (fieldConfig.isTextarea && element.tagName === 'TEXTAREA') score += 20;
      if (elementType === 'email' && fieldConfig.keywords.includes('email')) score += 25;
      if (elementType === 'tel' && fieldConfig.keywords.includes('phone')) score += 25;
      return score;
    }

    function setFieldValue(el, val) {
      if (!el || !val) return false;
      const nativeSetter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')?.set;
      if (nativeSetter) nativeSetter.call(el, val);
      else el.value = val;
      
      ['input', 'change', 'blur'].forEach(eventType => el.dispatchEvent(new Event(eventType, { bubbles: true })));
      
      // Visual feedback
      const oldBg = el.style.backgroundColor;
      el.style.backgroundColor = 'var(--gdi-success-light)';
      setTimeout(() => el.style.backgroundColor = oldBg, 1000);
      return true;
    }

    const inputs = document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]), textarea');
    const fieldAssignments = new Map();
    let filledCount = 0;

    inputs.forEach(el => {
      const scores = {};
      Object.entries(FIELD_PATTERNS).forEach(([fieldName, config]) => {
        const score = calculateMatchScore(el, config);
        if (score > 0) scores[fieldName] = score;
      });
      if (Object.keys(scores).length > 0) fieldAssignments.set(el, scores);
    });

    const filledFields = new Set();
    const assignedData = new Set();

    fieldAssignments.forEach((scores, el) => {
      if (filledFields.has(el)) return;
      const bestMatch = Object.entries(scores).filter(([fieldName]) => !assignedData.has(fieldName)).sort((a, b) => b[1] - a[1])[0];
      
      if (bestMatch && bestMatch[1] > 0) {
        const [fieldName] = bestMatch;
        const value = FIELD_PATTERNS[fieldName]?.value;
        if (value && setFieldValue(el, value)) {
          filledFields.add(el);
          assignedData.add(fieldName);
          filledCount++;
        }
      }
    });

    if (filledCount > 0) {
      GDI.showNotification(`✅ Successfully injected ${filledCount} fields!`, 'success');
    } else {
      GDI.showNotification('⚠️ Could not find a recognizable contact form on this page.', 'warning');
    }
  }

  // --- 5. ACTIONS BAR ---
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0', flexWrap: 'wrap' } });
  
  btnRow.appendChild(GDI.createButton('⚡ Auto-Fill Page Form', executeFill, { variant: 'primary' }));

  btnRow.appendChild(GDI.createButton('📋 Copy Message', () => {
    GDI.copyToClipboard(msgInput.value).then(() => GDI.showNotification('✅ Message copied!', 'success'));
  }, { variant: 'secondary' }));

  btnRow.appendChild(GDI.createButton('🗑️ Clear Page Form', () => {
    document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]), textarea').forEach(el => {
      el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    GDI.showNotification('🧹 Form cleared', 'info');
  }, { variant: 'danger' }));
  
  content.appendChild(btnRow);

  const { close } = GDI.createModal('Contact Form Filler', content, { width: '700px', maxWidth: '95vw' });
}

// ==================== TOOL: ADVANCED SEARCH OPERATORS (UPGRADED) ====================

function toolSearchOperators() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px' }
  });
  
  const currentDomain = window.location.hostname.replace(/^www\./, '');
  
  const operatorTemplates = [
    // Indexation & Tech
    { cat: 'Indexation & Tech', name: 'Check Total Indexed Pages', template: 'site:{domain}' },
    { cat: 'Indexation & Tech', name: 'Check Subdomains Only', template: 'site:*.{domain} -www' },
    { cat: 'Indexation & Tech', name: 'Find Non-Secure Pages (HTTP)', template: 'site:{domain} -inurl:https' },
    { cat: 'Indexation & Tech', name: 'View Google Cache', template: 'cache:{domain}' },
    { cat: 'Indexation & Tech', name: 'Find URL Parameters', template: 'site:{domain} inurl:?' },

    // Content Audits
    { cat: 'Content Audits', name: 'Find Keyword in Title', template: 'site:{domain} intitle:"{kw}"' },
    { cat: 'Content Audits', name: 'Find Keyword in URL', template: 'site:{domain} inurl:"{kw}"' },
    { cat: 'Content Audits', name: 'Find Keyword in Body Text', template: 'site:{domain} intext:"{kw}"' },
    { cat: 'Content Audits', name: 'Find Exact Match Phrases', template: 'site:{domain} "{kw}"' },
    
    // File Discovery
    { cat: 'File Discovery', name: 'Find PDF Documents', template: 'site:{domain} filetype:pdf' },
    { cat: 'File Discovery', name: 'Find Excel Spreadsheets', template: 'site:{domain} filetype:xls OR filetype:xlsx' },
    { cat: 'File Discovery', name: 'Find Word Documents', template: 'site:{domain} filetype:doc OR filetype:docx' },
    { cat: 'File Discovery', name: 'Find PowerPoints', template: 'site:{domain} filetype:ppt OR filetype:pptx' },
    { cat: 'File Discovery', name: 'Find Text/Log Files', template: 'site:{domain} filetype:txt OR filetype:log' },

    // Prospecting & PR
    { cat: 'Prospecting & PR', name: 'Find Mentions (Excluding Own Site)', template: '"{kw}" -site:{domain}' },
    { cat: 'Prospecting & PR', name: 'Find Competitor Alternatives', template: 'related:{domain}' },
    { cat: 'Prospecting & PR', name: 'Find Guest Post Opportunities', template: '"{kw}" "write for us" OR "guest post"' },
    { cat: 'Prospecting & PR', name: 'Find Forums & Discussions', template: '"{kw}" inurl:forum OR inurl:community' },
  ];
  
  content.appendChild(GDI.createToolHeader(
    '🔎 Advanced Search Operators',
    'Uncover hidden indexation issues, exposed files, and PR opportunities',
    'linear-gradient(135deg, #10B981 0%, #047857 100%)'
  ));

  // --- SETTINGS AREA ---
  const settingsSection = GDI.createSection('⚙️ Search Configuration', [
    GDI.createElement('div', { styles: { display: 'flex', gap: '16px', flexWrap: 'wrap' }})
  ]);
  
  const { wrapper: domainWrapper, input: domainInput } = GDI.createInputField({
    label: '🌐 Target Domain',
    id: 'so-domain',
    placeholder: 'e.g., example.com',
    defaultValue: currentDomain,
  });
  domainWrapper.style.flex = '1';
  domainWrapper.style.minWidth = '200px';
  domainWrapper.style.marginBottom = '0';

  const { wrapper: kwWrapper, input: kwInput } = GDI.createInputField({
    label: '🎯 Target Keyword',
    id: 'so-keyword',
    placeholder: 'e.g., seo, marketing, pricing',
    defaultValue: 'seo',
  });
  kwWrapper.style.flex = '1';
  kwWrapper.style.minWidth = '200px';
  kwWrapper.style.marginBottom = '0';

  settingsSection.querySelector('div').appendChild(domainWrapper);
  settingsSection.querySelector('div').appendChild(kwWrapper);
  content.appendChild(settingsSection);
  
  // --- QUERIES DISPLAY AREA ---
  const resultsContainer = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px' }
  });
  content.appendChild(resultsContainer);
  
  function generateQueries() {
    let domain = domainInput.value.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
    if (!domain) domain = 'example.com';
    const kw = kwInput.value.trim() || 'keyword';
    
    const categories = {};
    operatorTemplates.forEach(qt => {
      if (!categories[qt.cat]) categories[qt.cat] = [];
      const finalQuery = qt.template.replace(/\{domain\}/g, domain).replace(/\{kw\}/g, kw).replace(/\s+/g, ' ').trim();
      categories[qt.cat].push({ name: qt.name, query: finalQuery });
    });
    
    return categories;
  }

  function renderQueries() {
    resultsContainer.innerHTML = '';
    const categories = generateQueries();
    
    Object.entries(categories).forEach(([catName, queries]) => {
      const catCard = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`,
          borderRadius: window.DESIGN_TOKENS.radii.lg, overflow: 'hidden'
        }
      });

      const header = GDI.createElement('div', {
        styles: { 
          padding: '12px 16px', background: 'var(--gdi-surface-secondary)', borderBottom: `1px solid var(--gdi-border)`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        },
        children: [
          GDI.createElement('div', { styles: { fontWeight: 'bold', fontSize: '14px', color: 'var(--gdi-text-primary)' }, text: `${catName} (${queries.length})` }),
          GDI.createButton('Open All', () => {
             queries.forEach((q, i) => {
               setTimeout(() => window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`, '_blank'), i * 300);
             });
             GDI.showNotification(`Opening ${queries.length} searches...`, 'success');
          }, { variant: 'secondary', size: 'sm', fullWidth: false })
        ]
      });

      const list = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column' }});

      queries.forEach(q => {
        const row = GDI.createElement('div', {
          styles: {
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 16px', borderBottom: `1px solid var(--gdi-border-light)`,
            transition: 'background 0.2s', gap: '12px'
          }
        });

        row.addEventListener('mouseenter', () => row.style.background = 'var(--gdi-surface-secondary)');
        row.addEventListener('mouseleave', () => row.style.background = 'transparent');

        // Pointer-events: none ensures the text doesn't block clicks on the buttons
        const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0', pointerEvents: 'none' }});
        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-text-primary)', marginBottom: '4px' },
          text: q.name
        }));
        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '12px', color: 'var(--gdi-primary)', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
          text: q.query
        }));

        // Z-index ensures buttons stay on top and clickable
        const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', zIndex: '10', position: 'relative' }});
        
        actions.appendChild(GDI.createButton('Copy', () => {
          GDI.copyToClipboard(q.query).then(() => GDI.showNotification('✅ Copied!', 'success'));
        }, { variant: 'secondary', size: 'sm', fullWidth: false }));

        actions.appendChild(GDI.createButton('Search', () => {
          window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`, '_blank');
        }, { variant: 'primary', size: 'sm', fullWidth: false }));

        row.appendChild(info);
        row.appendChild(actions);
        list.appendChild(row);
      });

      catCard.appendChild(header);
      catCard.appendChild(list);
      resultsContainer.appendChild(catCard);
    });
  }

  // --- ACTIONS BAR ---
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' } });
  
  btnRow.appendChild(GDI.createButton('🚀 Open All Queries (Caution)', () => {
    const categories = generateQueries();
    const allQueries = Object.values(categories).flat();
    if(confirm(`This will open ${allQueries.length} Google searches in new tabs. Continue?`)) {
      allQueries.forEach((sq, i) => {
        setTimeout(() => window.open(`https://www.google.com/search?q=${encodeURIComponent(sq.query)}`, '_blank'), i * 300);
      });
      GDI.showNotification(`✅ Opening ${allQueries.length} searches...`, 'success');
    }
  }, { variant: 'primary' }));

  btnRow.appendChild(GDI.createButton('📋 Copy All Strings', () => {
    const categories = generateQueries();
    const allQueries = Object.values(categories).flat().map(q => q.query);
    GDI.copyToClipboard(allQueries.join('\n')).then(() => GDI.showNotification('✅ Queries copied!', 'success'));
  }, { variant: 'secondary' }));

  btnRow.appendChild(GDI.createButton('📊 Export CSV', () => {
    const categories = generateQueries();
    let csv = 'Category,Description,Search String\n';
    Object.entries(categories).forEach(([catName, queries]) => {
      queries.forEach(q => {
        csv += `"${catName}","${q.name}","${q.query.replace(/"/g, '""')}"\n`;
      });
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `search-operators-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'secondary' }));
  
  content.appendChild(btnRow);

  // Initial render
  renderQueries();
  
  // Real-time updating
  domainInput.addEventListener('input', GDI.debounce(renderQueries, 300));
  kwInput.addEventListener('input', GDI.debounce(renderQueries, 300));
  
  GDI.createModal('Advanced Search Operators', content, { width: '800px', maxWidth: '95vw' });
}

// ==================== TOOL: PAYMENT FORM GENERATOR ====================

function toolPaymentForm(type, settings = {}) {
  const content = GDI.createElement('div');
  
  const defaults = {
    currency: settings.defaultCurrency || 'USD',
    amount: settings.defaultAmount || '50',
    yourName: settings.userName || 'Your Name',
  };
  
  const titles = {
    'advance': 'Advance Payment Request (PayPal)',
    'paypal': 'Payment Request (PayPal)',
    'gcash': 'Payment Request (GCash)',
  };
  
  const gradients = {
    'advance': window.DESIGN_TOKENS.colors.primaryGradient,
    'paypal': window.DESIGN_TOKENS.colors.primaryGradient,
    'gcash': window.DESIGN_TOKENS.colors.primaryGradient,
  };
  
  content.appendChild(GDI.createToolHeader(
    `💰 ${titles[type] || 'Payment Request'}`,
    'Fill in the details to generate your email template',
    gradients[type] || window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  // Form fields based on type
  const fields = [];
  
  if (type === 'advance') {
    fields.push(
      { label: 'Client Account', id: 'account', placeholder: 'e.g., ABC Media', required: true },
      { label: 'PayPal Account Name', id: 'paypalName', placeholder: 'name@example.com', required: true },
      { label: 'PayPal Details / Invoice', id: 'paypalDetails', placeholder: 'INV-123', required: true },
      { label: 'Amount', id: 'amount', placeholder: '50', required: true, defaultValue: defaults.amount },
      { label: 'Currency', id: 'currency', placeholder: 'USD', required: true, defaultValue: defaults.currency },
      { label: 'Article Title', id: 'articleTitle', placeholder: 'Article title...' },
      { label: 'Website', id: 'website', placeholder: 'example.com', required: true },
      { label: 'Your Name', id: 'yourName', placeholder: 'Your Name', required: true, defaultValue: defaults.yourName },
    );
  } else if (type === 'paypal') {
    fields.push(
      { label: 'Your Name', id: 'yourName', placeholder: 'Your Name', required: true, defaultValue: defaults.yourName },
      { label: 'Client Account', id: 'clientAccount', placeholder: 'Client Account Name', required: true },
      { label: 'PayPal Account Name', id: 'paypalAccountName', placeholder: 'N/A' },
      { label: 'PayPal Invoice', id: 'paypalInvoice', placeholder: 'N/A' },
      { label: 'Amount', id: 'amount', placeholder: '50', required: true, defaultValue: defaults.amount },
      { label: 'Currency', id: 'currency', placeholder: 'USD', required: true, defaultValue: defaults.currency },
      { label: 'Article Title', id: 'articleTitle', placeholder: 'Article title...' },
      { label: 'Website URL', id: 'website', placeholder: window.location.hostname },
      { label: 'Published Link', id: 'publishedLink', placeholder: 'N/A' },
    );
  } else if (type === 'gcash') {
    fields.push(
      { label: 'Your Name', id: 'yourName', placeholder: 'Your Name', required: true, defaultValue: defaults.yourName },
      { label: 'Client Account', id: 'clientAccount', placeholder: 'Client Account Name', required: true },
      { label: 'GCash Account Name', id: 'gcashName', placeholder: 'N/A', required: true },
      { label: 'GCash Account Number', id: 'gcashNumber', placeholder: 'N/A', required: true },
      { label: 'Amount', id: 'amount', placeholder: '50', required: true, defaultValue: defaults.amount },
      { label: 'Article Title', id: 'articleTitle', placeholder: 'Article title...' },
      { label: 'Website URL', id: 'website', placeholder: window.location.hostname },
      { label: 'Published Link', id: 'publishedLink', placeholder: 'N/A' },
    );
  }
  
  const inputs = {};
  
  // Render form fields
  const formSection = GDI.createSection('📝 Payment Details', [
    GDI.createElement('div', {
      styles: { display: 'flex', flexDirection: 'column', gap: '12px' },
    }),
  ]);
  
  fields.forEach(field => {
    const { wrapper, input } = GDI.createInputField({
      label: field.label,
      id: field.id,
      placeholder: field.placeholder,
      required: field.required,
      defaultValue: field.defaultValue || '',
    });
    
    formSection.querySelector('div').appendChild(wrapper);
    inputs[field.id] = input;
  });
  
  content.appendChild(formSection);
  
  // Preview section
  const previewSection = GDI.createSection('👁️ Email Preview', [
    GDI.createElement('div', {
      attrs: { id: 'email-preview' },
      styles: {
        padding: '16px',
        background: 'var(--gdi-surface-secondary)',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.md,
        fontFamily: DT.typography.fontFamily,
        fontSize: DT.typography.sizes.base,
        whiteSpace: 'pre-wrap',
        lineHeight: '1.6',
        color: 'var(--gdi-text-primary)',
        minHeight: '100px',
      },
      text: 'Fill in the fields above to generate your email...',
    }),
  ]);
  
  content.appendChild(previewSection);
  
  function generateEmail() {
    const getVal = (id) => inputs[id]?.value?.trim() || 'N/A';
    
    let email = '';
    
    if (type === 'advance') {
      email = `Hi Ms. Rose,

This is an Advance PayPal payment request for ${getVal('account')} account. Here are the details:

PayPal Account Name: ${getVal('paypalName')}
PayPal Details/Invoice: ${getVal('paypalDetails')}
Amount: ${getVal('amount')}
Currency: ${getVal('currency')}
Article Title: ${getVal('articleTitle')}
Website: ${getVal('website')}

Please let me know if you have any questions or concerns. Thank you.

Regards,
${getVal('yourName')}`;
    } else if (type === 'paypal') {
      email = `Hi Ms. Rose,

This is a PayPal payment request for the ${getVal('clientAccount')} account. Here are the details:

PayPal Account Name: ${getVal('paypalAccountName')}
PayPal Invoice: ${getVal('paypalInvoice')}
Amount: ${getVal('amount')}
Currency: ${getVal('currency')}
Article Title: ${getVal('articleTitle')}
Website: ${getVal('website')}
Published Link: ${getVal('publishedLink')}

Please let me know if you have any questions or concerns. Thank you.

Regards,
${getVal('yourName')}`;
    } else if (type === 'gcash') {
      email = `Hi Ms. Rose,

This is a GCash payment request for the ${getVal('clientAccount')}. Here are the details:

GCash Account Name: ${getVal('gcashName')}
GCash Account Number: ${getVal('gcashNumber')}
Amount: ${getVal('amount')}
Currency: Php
Article Title: ${getVal('articleTitle')}
Website: ${getVal('website')}
Published Link: ${getVal('publishedLink')}

Please let me know if you have any questions or concerns. Thank you.

Regards,
${getVal('yourName')}`;
    }
    
    return email;
  }
  
  function updatePreview() {
    const preview = content.querySelector('#email-preview');
    if (preview) {
      const email = generateEmail();
      preview.textContent = email;
    }
  }
  
  // Attach input listeners
  Object.values(inputs).forEach(input => {
    input.addEventListener('input', updatePreview);
  });
  
  // Initial preview update
  setTimeout(updatePreview, 100);
  
  // Action buttons
  const buttonRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '10px', marginTop: '16px' },
  });
  
  buttonRow.appendChild(GDI.createButton('📋 Copy Email', () => {
    const email = generateEmail();
    GDI.copyToClipboard(email).then(() => GDI.showNotification('✅ Email copied to clipboard!', 'success'));
  }, { variant: 'primary' }));
  
  buttonRow.appendChild(GDI.createButton('🔄 Reset Fields', () => {
    Object.values(inputs).forEach(input => {
      input.value = input.defaultValue || '';
    });
    updatePreview();
    GDI.showNotification('Fields reset!', 'info');
  }, { variant: 'secondary' }));
  
  content.appendChild(buttonRow);
  
  const { close } = GDI.createModal(titles[type] || 'Payment Request', content, { width: '600px' });
}

// ==================== TOOL: ARTICLE FORM GENERATOR ====================

function toolArticleForm(type, settings = {}) {
  const content = GDI.createElement('div');
  
  const defaults = {
    yourName: settings.userName || 'Your Name',
  };
  
  const title = type === 'full' ? 'Sending Article (Detailed)' : 'Quick Article';
  
  content.appendChild(GDI.createToolHeader(
    `📤 ${title}`,
    'Generate professional article submission emails',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  const inputs = {};
  const fields = [];
  
  if (type === 'full') {
    fields.push(
      { label: 'Your Name', id: 'yourName', placeholder: 'Your Name', required: true, defaultValue: defaults.yourName },
      { label: "Webmaster's Name", id: 'webmaster', placeholder: 'Enter Webmaster Name', required: true },
      { label: 'Website URL', id: 'website', placeholder: 'https://example.com', required: true },
      { label: 'Payment Amount', id: 'amount', placeholder: '$500', required: true },
      { label: 'Article Title (for URL slug)', id: 'articleTitle', placeholder: 'How to Create Bookmarklets', required: true },
    );
  } else {
    fields.push(
      { label: 'Webmaster Name', id: 'webmasterName', placeholder: 'John Doe', required: true },
      { label: 'Website', id: 'website', placeholder: 'example.com', required: true },
      { label: 'Your Name', id: 'yourName', placeholder: 'Your Name', required: true, defaultValue: defaults.yourName },
    );
  }
  
  // Form fields
  const formSection = GDI.createSection('📝 Article Details', [
    GDI.createElement('div', {
      styles: { display: 'flex', flexDirection: 'column', gap: '12px' },
    }),
  ]);
  
  fields.forEach(field => {
    const { wrapper, input } = GDI.createInputField({
      label: field.label,
      id: field.id,
      placeholder: field.placeholder,
      required: field.required,
      defaultValue: field.defaultValue || '',
    });
    
    formSection.querySelector('div').appendChild(wrapper);
    inputs[field.id] = input;
  });
  
  content.appendChild(formSection);
  
  // Preview
  const previewSection = GDI.createSection('👁️ Email Preview', [
    GDI.createElement('div', {
      attrs: { id: 'article-preview' },
      styles: {
        padding: '16px',
        background: 'var(--gdi-surface-secondary)',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.md,
        whiteSpace: 'pre-wrap',
        lineHeight: '1.6',
        fontSize: DT.typography.sizes.base,
        color: 'var(--gdi-text-primary)',
        minHeight: '100px',
      },
      text: 'Fill in the fields above to generate your email...',
    }),
  ]);
  
  content.appendChild(previewSection);
  
  function generateEmail() {
    const getVal = (id) => inputs[id]?.value?.trim() || '';
    
    if (type === 'full') {
      const slug = getVal('articleTitle').toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
      
      return `Hi ${getVal('webmaster')},

I hope this email finds you well. I'm writing to confirm that the article is now ready for publication. Attached, you'll find the finalized article for inclusion on your website ${getVal('website')}. As agreed, the payment of ${getVal('amount')} will be processed upon publication.

To ensure a smooth process, kindly adhere to the following guidelines:

• The link included in the article should be a do-follow link.
• Please avoid tagging the post as sponsored or adding any form of compensated disclaimer.
• Please do not include other external links to the article/if you do make sure they are credible websites and marked as no-follow.
• Incorporate the full article topic into the URL slug (${slug}).
• The article and link must remain active for a minimum of 12 months.
• Please publish the article as-is without edits.
• Publication TAT/DATE: 24-48hrs.

For payment, PayPal is the preferred method. Once the article is live, please send a PayPal invoice to my email address and include the live URL for reference.

If you have any questions or need further clarification, feel free to reach out.

Best regards,
${getVal('yourName')}`;
    } else {
      return `Hi ${getVal('webmasterName')},

I hope this email finds you well.

Attached is another article for publication on ${getVal('website')}, under the same terms and agreement as before.

Please let me know if you have any questions or need further adjustments.

Looking forward to your feedback.

Best regards,
${getVal('yourName')}`;
    }
  }
  
  function updatePreview() {
    const preview = content.querySelector('#article-preview');
    if (preview) {
      preview.textContent = generateEmail();
    }
  }
  
  Object.values(inputs).forEach(input => {
    input.addEventListener('input', updatePreview);
  });
  
  setTimeout(updatePreview, 100);
  
  // Buttons
  const buttonRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '10px', marginTop: '16px' },
  });
  
  buttonRow.appendChild(GDI.createButton('📋 Copy Email', () => {
    GDI.copyToClipboard(generateEmail()).then(() => GDI.showNotification('✅ Email copied!', 'success'));
  }, { variant: 'primary' }));
  
  content.appendChild(buttonRow);
  
  const { close } = GDI.createModal(title, content, { width: '600px' });
}

// ==================== TOOL: FOLLOW-UP GENERATOR ====================

function toolFollowupForm(type, settings = {}) {
  const content = GDI.createElement('div');
  
  const titles = {
    1: 'Article Follow-up (1st)',
    2: '2nd Follow-up',
    'final': 'Final Notice',
  };
  
  const templates = {
    1: `Hi,

Just checking in to see if you've had a chance to review the article I sent for {{website}}. Please let me know if everything looks good or if any adjustments are needed.

Looking forward to your feedback.`,
    2: `Hi,

I wanted to follow up on my previous email regarding the article for {{website}}. I understand you're busy, but I wanted to check if you've had a chance to review it.

Please let me know if you need any additional information.

Thank you for your time and consideration.`,
    'final': `Hi,

This is my final follow-up regarding the article for {{website}}. I understand you may be busy, but I wanted to give you a 12-hour window to respond before I consider this opportunity closed.

If I don't hear back from you within the next 12 hours, I'll assume you're no longer interested.

Please let me know your decision ASAP.`,
  };
  
  content.appendChild(GDI.createToolHeader(
    `📞 ${titles[type] || 'Follow-up'}`,
    'Generate follow-up email for article submission',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  // Website input
  const { wrapper, input } = GDI.createInputField({
    label: 'Website',
    id: 'followup-website',
    placeholder: 'example.com',
    required: true,
  });
  
  content.appendChild(GDI.createSection('📝 Details', [wrapper]));
  
  // Preview
  const previewSection = GDI.createSection('👁️ Message Preview', [
    GDI.createElement('div', {
      attrs: { id: 'followup-preview' },
      styles: {
        padding: '16px',
        background: 'var(--gdi-surface-secondary)',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.md,
        whiteSpace: 'pre-wrap',
        lineHeight: '1.6',
        fontSize: DT.typography.sizes.base,
        color: 'var(--gdi-text-primary)',
        minHeight: '80px',
      },
      text: templates[type].replace('{{website}}', '[Website]'),
    }),
  ]);
  
  content.appendChild(previewSection);
  
  function updatePreview() {
    const website = input.value.trim() || '[Website]';
    content.querySelector('#followup-preview').textContent = templates[type].replace('{{website}}', website);
  }
  
  input.addEventListener('input', updatePreview);
  
  // Copy button
  content.appendChild(GDI.createButton('📋 Copy Message', () => {
    const website = input.value.trim() || '[Website]';
    const message = templates[type].replace('{{website}}', website);
    GDI.copyToClipboard(message).then(() => GDI.showNotification('✅ Message copied!', 'success'));
  }, { variant: 'primary' }));
  
  const { close } = GDI.createModal(titles[type] || 'Follow-up', content, { width: '550px' });
}

// ==================== TOOL: OUTREACH TEMPLATES ====================

function toolOutreachTemplates() {
  const content = GDI.createElement('div');
  
  const templates = [
    {
      name: 'Standard Outreach',
      icon: '📧',
      color: window.DESIGN_TOKENS.colors.primary,
      template: `Hi {{webmaster}} team,

I hope you're doing well! I'm reaching out to see if you're accepting guest post contributions on your website.

If so, I'd be happy to share some topic ideas that would be a great fit for your audience.

Looking forward to your response!`,
    },
    {
      name: 'Professional Outreach',
      icon: '💼',
      color: window.DESIGN_TOKENS.colors.info,
      template: `Hi {{webmaster}} team,

I'm reaching out to ask if you currently accept guest contributions on your website. I'd be happy to provide original, well-researched content that aligns with your audience's interests.

If guest submissions are welcome, I'd appreciate it if you could share your guidelines or any requirements for consideration.

Looking forward to hearing from you. Thanks!`,
    },
    {
      name: 'Casual Outreach',
      icon: '👋',
      color: window.DESIGN_TOKENS.colors.success,
      template: `Hey {{webmaster}} team,

Love what you're doing with the site! I was wondering if you accept guest posts? I've got some great ideas I think your readers would really enjoy.

Let me know if you're open to it!`,
    },
  ];
  
  const negoTemplates = [
    {
      name: 'Standard Negotiation',
      icon: '💬',
      color: window.DESIGN_TOKENS.colors.warning,
      template: `Hi,

Thank you for your response.

Unfortunately, I cannot afford your guest posting fee. I only have $50 available per article. I understand this might be below your standard rate, but I'm hoping you could consider it.

Looking forward to your kind response. Thank you!`,
    },
    {
      name: 'Polite Negotiation',
      icon: '🤝',
      color: window.DESIGN_TOKENS.colors.primary,
      template: `Hi,

Thank you for getting back to me.

Due to budget constraints, I'm currently able to offer $50 for this contribution. I completely understand if this doesn't work for you, but I wanted to ask before moving on.

I appreciate your consideration either way!`,
    },
  ];
  
  content.appendChild(GDI.createToolHeader(
    '📧 Outreach & Negotiation Templates',
    'Pre-written templates for guest post outreach and price negotiation'
  ));
  
  // Prompts for webmaster name
  const { wrapper: promptWrapper, input: webmasterInput } = GDI.createInputField({
    label: "Webmaster's Name",
    id: 'webmaster-name',
    placeholder: 'Enter webmaster name (e.g., John)',
    required: false,
    defaultValue: 'Webmaster',
  });
  
  content.appendChild(promptWrapper);
  
  // Outreach templates
  content.appendChild(GDI.createSection('📧 Outreach Templates', [
    GDI.createElement('div', {
      styles: { display: 'grid', gap: '12px' },
      children: templates.map(tmpl => {
        const card = GDI.createElement('div', {
          styles: {
            background: 'var(--gdi-surface)',
            border: `1px solid ${'var(--gdi-border)'}`,
            borderRadius: window.DESIGN_TOKENS.radii.lg,
            overflow: 'hidden',
          },
        });
        
        // Header
        const header = GDI.createElement('div', {
          styles: {
            padding: '12px 16px',
            background: tmpl.color + '15',
            borderBottom: `1px solid ${'var(--gdi-border)'}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          },
          children: [
            GDI.createElement('span', {
              styles: {
                fontSize: DT.typography.sizes.md,
                fontWeight: DT.typography.weights.bold,
                color: 'var(--gdi-text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              },
              html: `${tmpl.icon} ${GDI.escapeHtml(tmpl.name)}`,
            }),
            GDI.createButton('Copy', (e) => {
              const name = webmasterInput.value.trim() || 'Webmaster';
              const text = tmpl.template.replace(/\{\{webmaster\}\}/g, name);
              GDI.copyToClipboard(text).then(() => GDI.showNotification('✅ Template copied!', 'success'));
            }, { variant: 'secondary', fullWidth: false, size: 'sm' }),
          ],
        });
        
        // Content
        const body = GDI.createElement('div', {
          styles: {
            padding: '14px 16px',
            whiteSpace: 'pre-wrap',
            lineHeight: '1.6',
            fontSize: DT.typography.sizes.base,
            color: 'var(--gdi-text-secondary)',
            background: 'var(--gdi-surface-secondary)',
          },
          text: tmpl.template,
        });
        
        card.appendChild(header);
        card.appendChild(body);
        
        return card;
      }),
    }),
  ]));
  
  // Negotiation templates
  content.appendChild(GDI.createSection('💬 Negotiation Templates', [
    GDI.createElement('div', {
      styles: { display: 'grid', gap: '12px' },
      children: negoTemplates.map(tmpl => {
        const card = GDI.createElement('div', {
          styles: {
            background: 'var(--gdi-surface)',
            border: `1px solid ${'var(--gdi-border)'}`,
            borderRadius: window.DESIGN_TOKENS.radii.lg,
            overflow: 'hidden',
          },
        });
        
        const header = GDI.createElement('div', {
          styles: {
            padding: '12px 16px',
            background: tmpl.color + '15',
            borderBottom: `1px solid ${'var(--gdi-border)'}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          },
          children: [
            GDI.createElement('span', {
              styles: {
                fontSize: DT.typography.sizes.md,
                fontWeight: DT.typography.weights.bold,
                color: 'var(--gdi-text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              },
              html: `${tmpl.icon} ${GDI.escapeHtml(tmpl.name)}`,
            }),
            GDI.createButton('Copy', () => {
              GDI.copyToClipboard(tmpl.template).then(() => GDI.showNotification('✅ Template copied!', 'success'));
            }, { variant: 'secondary', fullWidth: false, size: 'sm' }),
          ],
        });
        
        const body = GDI.createElement('div', {
          styles: {
            padding: '14px 16px',
            whiteSpace: 'pre-wrap',
            lineHeight: '1.6',
            fontSize: DT.typography.sizes.base,
            color: 'var(--gdi-text-secondary)',
            background: 'var(--gdi-surface-secondary)',
          },
          text: tmpl.template,
        });
        
        card.appendChild(header);
        card.appendChild(body);
        
        return card;
      }),
    }),
  ]));
  
  const { close } = GDI.createModal('Outreach & Negotiation Templates', content, { width: '700px' });
}

// ==================== TOOL: CANCEL FORM ====================

function toolCancelForm(settings = {}) {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '❌ Cancellation Notice',
    'Generate a professional cancellation email',
    window.DESIGN_TOKENS.colors.errorGradient
  ));
  
  const { wrapper: w1, input: websiteInput } = GDI.createInputField({
    label: 'Website',
    id: 'cancel-website',
    placeholder: 'example.com',
    required: true,
  });
  
  const { wrapper: w2, input: reasonInput } = GDI.createInputField({
    label: 'Reason (Optional)',
    id: 'cancel-reason',
    placeholder: 'due to lack of response',
    defaultValue: 'due to lack of response',
  });
  
  content.appendChild(GDI.createSection('📝 Cancellation Details', [w1, w2]));
  
  // Preview
  const previewSection = GDI.createSection('👁️ Email Preview', [
    GDI.createElement('div', {
      attrs: { id: 'cancel-preview' },
      styles: {
        padding: '16px',
        background: 'var(--gdi-surface-secondary)',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.md,
        whiteSpace: 'pre-wrap',
        lineHeight: '1.6',
        fontSize: DT.typography.sizes.base,
        color: 'var(--gdi-text-primary)',
      },
      text: 'Fill in the fields above...',
    }),
  ]);
  
  content.appendChild(previewSection);
  
  function generateEmail() {
    const website = websiteInput.value.trim() || '[Website]';
    const reason = reasonInput.value.trim() || 'due to lack of response';
    
    return `Hi,

I hope this email finds you well.

I am writing to inform you that I am canceling my submission for ${website} ${reason}.

Despite my previous attempts to follow up, I have not received any feedback regarding the article I sent. After careful consideration, I have decided to withdraw my submission and redirect my efforts elsewhere.

Thank you for your time, and I wish you all the best.

Best regards,`;
  }
  
  function updatePreview() {
    content.querySelector('#cancel-preview').textContent = generateEmail();
  }
  
  websiteInput.addEventListener('input', updatePreview);
  reasonInput.addEventListener('input', updatePreview);
  setTimeout(updatePreview, 100);
  
  content.appendChild(GDI.createButton('📋 Copy Cancellation Email', () => {
    GDI.copyToClipboard(generateEmail()).then(() => GDI.showNotification('✅ Email copied!', 'success'));
  }, { variant: 'danger' }));
  
  const { close } = GDI.createModal('Cancellation Notice', content, { width: '550px' });
}

// ==================== TOOL: GO TO NEXT PAGE ====================

function toolNextPage() {
  const nextSelectors = [
    'a[aria-label="Next page"]',
    'a[aria-label="Next"]',
    'a#pnnext',
    'a.next',
    'a[rel="next"]',
    'a:contains("Next")',
    'button:contains("Next")',
  ];
  
  let nextButton = null;
  for (const selector of nextSelectors) {
    try {
      nextButton = GDI.$(selector);
      if (nextButton) break;
    } catch (e) {}
  }
  
  if (nextButton) {
    nextButton.click();
    GDI.showNotification('➡️ Navigating to next page...', 'success');
  } else {
    GDI.showNotification('❌ No next page button found', 'error');
  }
}

// ==================== TOOL: DECLINED RESPONSE ====================

function toolDeclinedResponse() {
  const template = `Hi,

Thank you for getting back to me. I really appreciate you taking the time to respond.

I completely understand that you're not currently accepting guest posts or link collaborations. I'm reaching out to a few platforms to share valuable content with new audiences, and I was wondering do you happen to know of any other websites or editors who are open to guest contributions?

Any leads or suggestions would be incredibly helpful and greatly appreciated.

Thanks again for your time.`;
  
  GDI.copyToClipboard(template).then(() => GDI.showNotification('✅ Declined response template copied!', 'success'));
}

// ==================== TOOL: INVOICE FORM ====================

function toolInvoiceForm(settings = {}) {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '📄 Send Invoice',
    'Generate invoice confirmation email',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  const { wrapper: w1, input: webmasterInput } = GDI.createInputField({
    label: "Webmaster's Name",
    id: 'invoice-webmaster',
    placeholder: 'Webmaster Name',
    required: true,
  });
  
  const { wrapper: w2, input: yourNameInput } = GDI.createInputField({
    label: 'Your Name',
    id: 'invoice-yourname',
    placeholder: 'Your Name',
    required: true,
    defaultValue: settings.userName || 'Your Name',
  });
  
  content.appendChild(GDI.createSection('📝 Details', [w1, w2]));
  
  // Preview
  const previewSection = GDI.createSection('👁️ Email Preview', [
    GDI.createElement('div', {
      attrs: { id: 'invoice-preview' },
      styles: {
        padding: '16px',
        background: 'var(--gdi-surface-secondary)',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.md,
        whiteSpace: 'pre-wrap',
        lineHeight: '1.6',
        fontSize: DT.typography.sizes.base,
        color: 'var(--gdi-text-primary)',
      },
    }),
  ]);
  
  content.appendChild(previewSection);
  
  function generateEmail() {
    const webmaster = webmasterInput.value.trim() || '';
    const yourName = yourNameInput.value.trim() || '';
    
    return `Hi ${webmaster},

I'm pleased to confirm that the payment has now been successfully processed. Please see the attached invoice for your reference.

If there's anything else you need from my end, do let me know.

Looking forward to more collaborations in the future!

Best regards,
${yourName}`;
  }
  
  function updatePreview() {
    content.querySelector('#invoice-preview').textContent = generateEmail();
  }
  
  webmasterInput.addEventListener('input', updatePreview);
  yourNameInput.addEventListener('input', updatePreview);
  setTimeout(updatePreview, 100);
  
  content.appendChild(GDI.createButton('📋 Copy Email', () => {
    GDI.copyToClipboard(generateEmail()).then(() => GDI.showNotification('✅ Email copied!', 'success'));
  }, { variant: 'success' }));
  
  const { close } = GDI.createModal('Send Invoice', content, { width: '550px' });
}

// ==================== TOOL: BULK URL OPENER ====================

function toolBulkUrlOpener() {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '📂 Bulk URL Opener',
    'Paste a list of URLs to open them all at once',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  // URL input
  const { wrapper: textareaWrapper, textarea: urlTextarea } = GDI.createTextarea({
    label: 'Enter URLs (one per line)',
    id: 'bulk-urls',
    placeholder: 'example.com\nhttps://google.com\nsearchworks.ph',
    rows: 8,
  });
  
  content.appendChild(GDI.createSection('📝 URL List', [textareaWrapper]));
  
  // URL count
  const urlCount = GDI.createElement('div', {
    styles: {
      fontSize: DT.typography.sizes.sm,
      color: 'var(--gdi-text-muted)',
      marginBottom: '16px',
      textAlign: 'center',
    },
    text: '0 URLs entered',
  });
  
  content.appendChild(urlCount);
  
  // Validate URLs
  function isValidUrl(urlString) {
    try {
      const url = new URL(urlString);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  }
  
  function processUrls(text) {
    return text.split('\n')
      .map(u => u.trim())
      .filter(u => u.length > 0)
      .map(u => {
        // Add protocol if missing
        if (!/^https?:\/\//i.test(u)) {
          u = 'https://' + u;
        }
        return u;
      })
      .filter(isValidUrl);
  }
  
  urlTextarea.addEventListener('input', () => {
    const urls = processUrls(urlTextarea.value);
    urlCount.textContent = `${urls.length} valid URL${urls.length !== 1 ? 's' : ''} entered`;
    urlCount.style.color = urls.length > 15 ? window.DESIGN_TOKENS.colors.warning : urls.length > 0 ? window.DESIGN_TOKENS.colors.success : 'var(--gdi-text-muted)';
  });
  
  // Warning for many URLs
  const warningBox = GDI.createElement('div', {
    styles: {
      padding: '12px',
      background: window.DESIGN_TOKENS.colors.warningLight,
      borderRadius: window.DESIGN_TOKENS.radii.md,
      fontSize: DT.typography.sizes.base,
      color: '#92400E',
      display: 'none',
      marginBottom: '16px',
      textAlign: 'center',
    },
    text: '⚠️ Opening more than 10-15 tabs at once may slow down your browser!',
  });
  
  content.appendChild(warningBox);
  
  urlTextarea.addEventListener('input', () => {
    const count = processUrls(urlTextarea.value).length;
    warningBox.style.display = count > 15 ? 'block' : 'none';
  });
  
  // Open button
  content.appendChild(GDI.createButton('🚀 Open All URLs', () => {
    const urls = processUrls(urlTextarea.value);
    
    if (urls.length === 0) {
      GDI.showNotification('❌ Please enter at least one valid URL', 'error');
      return;
    }
    
    if (urls.length > 15) {
      if (!confirm(`You're about to open ${urls.length} tabs. Continue?`)) return;
    }
    
    urls.forEach((url, i) => {
      setTimeout(() => {
        window.open(url, '_blank');
      }, i * 200);
    });
    
    GDI.showNotification(`✅ Opening ${urls.length} URL${urls.length !== 1 ? 's' : ''}...`, 'success');
  }, { variant: 'primary' }));
  
  const { close } = GDI.createModal('Bulk URL Opener', content, { width: '600px' });
}

// ==================== TOOL: FULL PAGE CAPTURE (UPGRADED) ====================

async function toolFullPageCapture() {
  // Create a live status widget
  const statusDiv = GDI.createElement('div', {
    styles: {
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: '100000',
      background: 'var(--gdi-surface)',
      border: `1px solid var(--gdi-border)`,
      borderRadius: window.DESIGN_TOKENS.radii.lg,
      padding: '20px',
      minWidth: '320px',
      boxShadow: window.DESIGN_TOKENS.shadows.xl,
      fontFamily: window.DESIGN_TOKENS.typography.fontFamily,
      borderLeft: `4px solid var(--gdi-primary)`
    }
  });

  statusDiv.innerHTML = `
    <div style="font-size: ${window.DESIGN_TOKENS.typography.sizes.md}; font-weight: bold; margin-bottom: 12px; color: var(--gdi-text-primary);">
      📸 Full Page Capture
    </div>
    <div id="fpc-status" style="font-size: ${window.DESIGN_TOKENS.typography.sizes.base}; color: var(--gdi-text-secondary); margin-bottom: 12px;">
      Initializing capture engine...
    </div>
    <div style="background: var(--gdi-surface-tertiary); height: 8px; border-radius: 4px; overflow: hidden; margin-bottom: 8px;">
      <div id="fpc-progress" style="height: 100%; width: 0%; background: var(--gdi-primary-gradient); border-radius: 4px; transition: width 0.3s ease;"></div>
    </div>
    <div id="fpc-count" style="font-size: ${window.DESIGN_TOKENS.typography.sizes.sm}; color: var(--gdi-warning); font-weight: bold;">
      ⚠️ Please do not scroll or switch tabs.
    </div>
  `;

  statusDiv.classList.add('gdi-pointer-auto');
  GDI.ShadowRoot.appendChild(statusDiv);

  const updateStatus = (msg, percent, countStr) => {
    const statusEl = statusDiv.querySelector('#fpc-status');
    const progEl = statusDiv.querySelector('#fpc-progress');
    const countEl = statusDiv.querySelector('#fpc-count');
    if(statusEl && msg) statusEl.textContent = msg;
    if(progEl && percent !== null) progEl.style.width = `${percent}%`;
    if(countEl && countStr) countEl.innerHTML = countStr;
  };

  // Give the UI a moment to render
  await new Promise(r => setTimeout(r, 800));

  const gdiHost = document.getElementById('gdi-seo-tools-host');
  const origGdiOpacity = gdiHost ? gdiHost.style.opacity : '';

  // Save original states
  const originalOverflow = document.body.style.overflow;
  const originalScrollY = window.scrollY;
  const fixedElements = [];

  // Hide scrollbars temporarily
  const hideScrollbarStyle = GDI.createElement('style');
  hideScrollbarStyle.textContent = `
    ::-webkit-scrollbar { display: none !important; }
    * { scrollbar-width: none !important; }
    html, body { scroll-behavior: auto !important; }
  `;
  document.head.appendChild(hideScrollbarStyle);

  try {
    document.body.style.overflow = 'hidden';
    
    updateStatus('Analyzing DOM for sticky elements...', 10);

    // Temporarily convert fixed/sticky elements to absolute
    // This prevents headers and chat widgets from repeating in every frame
    const allElements = document.querySelectorAll('*');
    allElements.forEach(el => {
      const style = window.getComputedStyle(el);
      if (style.position === 'fixed' || style.position === 'sticky') {
        fixedElements.push({ el, origPosition: el.style.position });
        el.style.position = 'absolute';
      }
    });

    const totalHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight
    );
    
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    
    const scrollSteps = [];
    let y = 0;
    while (y < totalHeight) {
      scrollSteps.push(y);
      y += viewportHeight;
    }
    
    // Adjust the last step to not overshoot the bottom
    if (scrollSteps.length > 1) {
      scrollSteps[scrollSteps.length - 1] = totalHeight - viewportHeight;
    }
    
    const captures = [];
    
    // Capture loop
    for (let i = 0; i < scrollSteps.length; i++) {
      window.scrollTo(0, scrollSteps[i]);
      
      const progressBase = 10 + Math.round((i / scrollSteps.length) * 50);
      updateStatus(`Capturing frame ${i + 1} of ${scrollSteps.length}...`, progressBase, `<span style="color:var(--gdi-text-muted)">Scrolling viewport down...</span>`);
      
      // Wait for lazy-loaded images and smooth scrolling to settle
      await new Promise(r => setTimeout(r, 600)); 
      
      // Magic Trick: Rapidly hide the Shadow DOM so the progress bar isn't in the screenshot
      if (gdiHost) gdiHost.style.opacity = '0';
      await new Promise(r => setTimeout(r, 50)); // Allow frame to paint
      
      const response = await new Promise((resolve, reject) => {
        chrome.runtime.sendMessage({ action: 'captureVisibleTab' }, (res) => {
          if (chrome.runtime.lastError) reject(chrome.runtime.lastError);
          else resolve(res);
        });
      });
      
      // Bring the Shadow DOM back immediately after capture
      if (gdiHost) gdiHost.style.opacity = origGdiOpacity;
      
      if (response && response.dataUrl) {
        captures.push({ dataUrl: response.dataUrl, y: scrollSteps[i] });
      }
    }
    
    updateStatus(`Stitching ${captures.length} frames together...`, 65, `<span style="color:var(--gdi-text-muted)">Processing image data...</span>`);

    // Load all captured images via Promises
    const images = await Promise.all(captures.map((cap, i) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          updateStatus(`Stitching frame ${i + 1}/${captures.length}...`, 65 + Math.round((i / captures.length) * 25));
          resolve({ img, y: cap.y });
        };
        img.onerror = reject;
        img.src = cap.dataUrl;
      });
    }));

    updateStatus('Generating final high-res image...', 95, '<span style="color:var(--gdi-text-muted)">Exporting canvas to PNG...</span>');

    // Stitch images on Canvas
    const canvas = GDI.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const ratio = window.devicePixelRatio || 1;
    
    canvas.width = viewportWidth * ratio;
    canvas.height = totalHeight * ratio;
    
    images.forEach(({ img, y }) => {
      ctx.drawImage(img, 0, y * ratio, viewportWidth * ratio, viewportHeight * ratio);
    });

    // Download
    canvas.toBlob(blob => {
      if (!blob) throw new Error("Canvas is too large to export.");
      const url = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = url;
      const cleanTitle = (document.title || 'screenshot').replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 50);
      a.download = `full_page_${cleanTitle}.png`;
      a.click();
      URL.revokeObjectURL(url);
      
      // Success state
      updateStatus('✅ Capture complete!', 100, `<span style="color:var(--gdi-success); font-weight:bold;">Image downloaded successfully.</span>`);
      statusDiv.style.borderLeftColor = 'var(--gdi-success)';
      statusDiv.querySelector('#fpc-progress').style.background = 'var(--gdi-success)';
      
      // Auto-remove after 4 seconds
      setTimeout(() => {
        statusDiv.style.opacity = '0';
        statusDiv.style.transition = 'opacity 0.5s ease';
        setTimeout(() => statusDiv.remove(), 500);
      }, 4000);

    }, 'image/png');

  } catch (error) {
    console.error("Full Page Capture Error:", error);
    
    // Error state
    updateStatus('❌ Capture failed', 0, `<span style="color:var(--gdi-error)">The page might be too long or an error occurred.</span>`);
    statusDiv.style.borderLeftColor = 'var(--gdi-error)';
    statusDiv.querySelector('#fpc-progress').style.background = 'var(--gdi-error)';
    
    const closeBtn = GDI.createElement('button', {
      styles: { marginTop: '12px', padding: '8px 16px', background: 'var(--gdi-surface-tertiary)', border: '1px solid var(--gdi-border)', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: 'var(--gdi-text-primary)', fontWeight: 'bold' },
      text: 'Close'
    });
    closeBtn.onclick = () => statusDiv.remove();
    statusDiv.appendChild(closeBtn);

  } finally {
    // Guaranteed Cleanup (Runs even if the code crashes)
    if (gdiHost) gdiHost.style.opacity = origGdiOpacity;
    document.body.style.overflow = originalOverflow;
    fixedElements.forEach(({ el, origPosition }) => {
      el.style.position = origPosition;
    });
    hideScrollbarStyle.remove();
    window.scrollTo({ top: originalScrollY, behavior: 'instant' });
  }
}

// ==================== TOOL: PAGE SPEED CHECKER ====================

function toolCheckPageSpeed() {
  const url = encodeURIComponent(window.location.href);
  const pageSpeedUrl = `https://developers.google.com/speed/pagespeed/insights/?url=${url}`;
  window.open(pageSpeedUrl, '_blank');
  GDI.showNotification('🚀 Opening PageSpeed Insights...', 'success');
}

// ==================== TOOL: ROBOTS.TXT CHECKER ====================

function toolCheckRobotsTxt() {
  const robotsUrl = `${window.location.origin}/robots.txt`;
  window.open(robotsUrl, '_blank');
  GDI.showNotification('🤖 Opening robots.txt...', 'success');
}

// ==================== TOOL: SITEMAP FINDER ====================

function toolCheckSitemap() {
  const domain = window.location.origin;
  const sitemapUrls = [
    '/sitemap.xml',
    '/sitemap_index.xml',
    '/sitemap.php',
    '/sitemap.html',
    '/wp-sitemap.xml',
  ];
  
  GDI.showNotification('🗺️ Searching for sitemap...', 'info', 3000);
  
  // Try robots.txt first
  fetch(`${domain}/robots.txt`)
    .then(response => response.text())
    .then(text => {
      const match = text.match(/Sitemap:\s*(.+)/i);
      if (match) {
        window.open(match[1], '_blank');
        GDI.showNotification('✅ Sitemap found in robots.txt!', 'success');
        return;
      }
      
      // Try common locations
      Promise.all(
        sitemapUrls.map(url =>
          fetch(domain + url, { method: 'HEAD' })
            .then(r => r.ok ? domain + url : null)
            .catch(() => null)
        )
      ).then(results => {
        const found = results.find(Boolean);
        if (found) {
          window.open(found, '_blank');
          GDI.showNotification('✅ Sitemap found!', 'success');
        } else {
          GDI.showNotification('❌ No sitemap found', 'error');
        }
      });
    })
    .catch(() => {
      GDI.showNotification('❌ Could not check robots.txt', 'error');
    });
}

// ==================== TOOL: KEYWORD DENSITY ANALYZER (UPGRADED) ====================

function toolAnalyzeKeywordDensity() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });
  
  // Extract content from main areas
  function extractContent() {
    const contentSelectors = [
      'main', 'article', '[role="main"]', '.content', '.post-content',
      '.article-content', '.entry-content', '#content', '.main-content',
    ];
    
    let textContent = '';
    
    for (const selector of contentSelectors) {
      const el = GDI.$(selector);
      if (el) {
        textContent += ' ' + (el.innerText || el.textContent || '');
      }
    }
    
    if (!textContent.trim()) {
      textContent = document.body.innerText || '';
    }
    
    return textContent.toLowerCase()
      // FIX: Removed the hyphen (-) so URL slugs break into real words
      .replace(/[^a-z0-9\s']/g, ' ') 
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Extract Prominence Elements
  const titleText = (document.title || '').toLowerCase();
  const h1Text = Array.from(document.querySelectorAll('h1')).map(h => h.textContent).join(' ').toLowerCase();
  const h2Text = Array.from(document.querySelectorAll('h2')).map(h => h.textContent).join(' ').toLowerCase();
  
  // Stop words
  const stopWords = new Set([
    'the', 'and', 'are', 'for', 'that', 'this', 'with', 'you', 'was',
    'have', 'from', 'but', 'they', 'will', 'your', 'about', 'can',
    'has', 'not', 'what', 'all', 'when', 'been', 'more', 'their',
    'would', 'which', 'there', 'than', 'other', 'some', 'these',
    'into', 'just', 'over', 'also', 'after', 'before', 'between',
    'such', 'only', 'like', 'then', 'most', 'should', 'could',
    'each', 'where', 'much', 'those', 'while', 'during', 'being',
    'through', 'very', 'still', 'here', 'does', 'both', 'same',
    'another', 'well', 'because', 'how', 'our', 'its', 'had', 'were',
    'make', 'them', 'know', 'take', 'them', 'into', 'year', 'your',
    'good', 'some', 'them', 'see', 'other', 'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also'
  ]);
  
  const text = extractContent();
  const allWords = text.split(/\s+/).filter(w => w.length > 1);
  
  // Filter meaningful words
  const meaningfulWords = allWords.filter(word => {
    if (stopWords.has(word)) return false; // Stop words
    if (/^\d+$/.test(word)) return false; // Pure numbers
    if (word.length < 3) return false; // Too short
    if (/\d+x\d+/.test(word)) return false; // FIX: Ignore image dimensions (e.g. 300x169)
    if (/^(jpe?g|png|webp|gif|svg|img|pdf)$/i.test(word)) return false; // FIX: Ignore file extensions
    return true;
  });
  
  // Single word counts
  const wordCounts = {};
  meaningfulWords.forEach(word => {
    wordCounts[word] = (wordCounts[word] || 0) + 1;
  });
  
  const sortedWords = Object.entries(wordCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 50);
  
  // Two-word phrases
  const bigrams = {};
  for (let i = 0; i < meaningfulWords.length - 1; i++) {
    const bigram = meaningfulWords[i] + ' ' + meaningfulWords[i + 1];
    bigrams[bigram] = (bigrams[bigram] || 0) + 1;
  }
  
  const sortedBigrams = Object.entries(bigrams)
    .filter(([_, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 25);
  
  // Three-word phrases
  const trigrams = {};
  for (let i = 0; i < meaningfulWords.length - 2; i++) {
    const trigram = meaningfulWords[i] + ' ' + meaningfulWords[i + 1] + ' ' + meaningfulWords[i + 2];
    trigrams[trigram] = (trigrams[trigram] || 0) + 1;
  }
  
  const sortedTrigrams = Object.entries(trigrams)
    .filter(([_, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15);
  
  const totalMeaningful = meaningfulWords.length;
  const totalAll = allWords.length;
  
  // Check for keyword stuffing
  const stuffingThreshold = 5; // 5%
  const stuffedKeywords = sortedWords.filter(([_, count]) =>
    (count / totalMeaningful * 100) > stuffingThreshold
  );

  // Check for missed opportunities (High volume but not in headings)
  const missedOpportunities = sortedWords.slice(0, 10).filter(([word]) => {
    return !titleText.includes(word) && !h1Text.includes(word) && !h2Text.includes(word);
  });
  
  // Header
  const headerWrapper = GDI.createElement('div', { styles: { flexShrink: '0' }});
  headerWrapper.appendChild(GDI.createToolHeader(
    '🔤 Keyword Density Analyzer',
    `${totalAll.toLocaleString()} total words • ${totalMeaningful.toLocaleString()} meaningful words`
  ));
  
  // Stats
  headerWrapper.appendChild(createStatGrid([
    { label: 'Total Words', value: totalAll.toLocaleString(), icon: '📝', color: 'var(--gdi-primary)' },
    { label: 'Meaningful', value: totalMeaningful.toLocaleString(), icon: '🎯', color: 'var(--gdi-info)' },
    { label: 'Unique Words', value: new Set(meaningfulWords).size.toLocaleString(), icon: '🔤', color: 'var(--gdi-success)' },
    { label: 'Key Phrases', value: sortedBigrams.length, icon: '📊', color: 'var(--gdi-warning)' },
  ]));

  content.appendChild(headerWrapper);
  
  const alertsWrapper = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', marginBottom: '16px', flexShrink: '0' }});

  // Stuffing warning
  if (stuffedKeywords.length > 0) {
    alertsWrapper.appendChild(GDI.createElement('div', {
      styles: {
        flex: '1', padding: '14px', background: 'var(--gdi-error-light)',
        border: `1px solid var(--gdi-error)`, borderRadius: window.DESIGN_TOKENS.radii.md,
        fontSize: '12px', color: 'var(--gdi-error)', lineHeight: '1.4'
      },
      html: `<strong>⚠️ Keyword Stuffing Risk:</strong> You are overusing: <strong>${stuffedKeywords.map(w => w[0]).join(', ')}</strong>. Try to keep density below 5%.`,
    }));
  }

  // Opportunity Warning
  if (missedOpportunities.length > 0) {
    alertsWrapper.appendChild(GDI.createElement('div', {
      styles: {
        flex: '1', padding: '14px', background: 'var(--gdi-warning-light)',
        border: `1px solid var(--gdi-warning)`, borderRadius: window.DESIGN_TOKENS.radii.md,
        fontSize: '12px', color: '#92400E', lineHeight: '1.4'
      },
      html: `<strong>💡 Missing SEO Signals:</strong> You use these frequently but they are missing from Title/H1/H2s: <strong>${missedOpportunities.map(w => w[0]).join(', ')}</strong>.`,
    }));
  }

  if(alertsWrapper.children.length > 0) content.appendChild(alertsWrapper);
  
  // Tabs
  const tabBar = GDI.createElement('div', {
    styles: {
      display: 'flex', gap: '4px', marginBottom: '12px',
      background: 'var(--gdi-surface-secondary)', padding: '6px',
      borderRadius: window.DESIGN_TOKENS.radii.md, flexShrink: '0'
    },
  });
  
  const tabs = [
    { id: 'single', label: 'Single Words' },
    { id: 'bigrams', label: '2-Word Phrases' },
    { id: 'trigrams', label: '3-Word Phrases' },
  ];
  
  let activeTab = 'single';
  
  tabs.forEach(tab => {
    const btn = GDI.createElement('button', {
      styles: {
        flex: '1', padding: '10px 16px', border: 'none', borderRadius: window.DESIGN_TOKENS.radii.sm,
        background: tab.id === activeTab ? 'var(--gdi-primary)' : 'transparent',
        color: tab.id === activeTab ? '#ffffff' : 'var(--gdi-text-secondary)',
        fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', transition: `all 0.2s`,
      },
      text: tab.label,
    });
    
    btn.addEventListener('click', () => {
      activeTab = tab.id;
      tabBar.querySelectorAll('button').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = 'var(--gdi-text-secondary)';
      });
      btn.style.background = 'var(--gdi-primary)';
      btn.style.color = '#ffffff';
      showTabContent(tab.id);
    });
    
    tabBar.appendChild(btn);
  });
  
  content.appendChild(tabBar);
  
  // Tab contents area
  const tabContents = GDI.createElement('div', {
    styles: {
      flex: '1', overflowY: 'auto', border: `1px solid var(--gdi-border)`,
      borderRadius: window.DESIGN_TOKENS.radii.lg, background: 'var(--gdi-surface)'
    },
    attrs: { className: 'gdi-scrollbar' }
  });
  
  content.appendChild(tabContents);
  
  function getProminenceBadges(keyword) {
    let badges = '';
    if (titleText.includes(keyword)) badges += `<span style="background:var(--gdi-info-light); color:var(--gdi-info); padding:2px 6px; border-radius:4px; font-size:9px; margin-right:4px; font-weight:bold;">Title</span>`;
    if (h1Text.includes(keyword)) badges += `<span style="background:var(--gdi-success-light); color:var(--gdi-success); padding:2px 6px; border-radius:4px; font-size:9px; margin-right:4px; font-weight:bold;">H1</span>`;
    if (h2Text.includes(keyword)) badges += `<span style="background:var(--gdi-surface-tertiary); color:var(--gdi-text-secondary); padding:2px 6px; border-radius:4px; font-size:9px; font-weight:bold;">H2</span>`;
    return badges || `<span style="color:var(--gdi-text-muted); font-size:10px; font-style:italic;">Body only</span>`;
  }

  function showTabContent(tabId) {
    tabContents.innerHTML = '';
    
    let data;
    switch (tabId) {
      case 'single': data = sortedWords; break;
      case 'bigrams': data = sortedBigrams; break;
      case 'trigrams': data = sortedTrigrams; break;
    }
    
    const table = GDI.createElement('table', {
      styles: { width: '100%', borderCollapse: 'collapse', fontSize: '13px' },
    });
    
    // Header
    const thead = GDI.createElement('thead');
    const headerRow = GDI.createElement('tr', {
      styles: { background: 'var(--gdi-surface-secondary)', position: 'sticky', top: '0', zIndex: '1' },
    });
    
    ['#', 'Keyword/Phrase', 'Prominence', 'Count', 'Density', 'Distribution'].forEach(label => {
      const th = GDI.createElement('th', {
        styles: {
          padding: '10px 12px', textAlign: 'left', fontWeight: 'bold', color: 'var(--gdi-text-muted)',
          borderBottom: `2px solid var(--gdi-border)`, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px',
        },
        text: label,
      });
      headerRow.appendChild(th);
    });
    
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    // Body
    const tbody = GDI.createElement('tbody');
    
    data.forEach(([word, count], index) => {
      const density = (count / totalMeaningful * 100);
      
      const densityColor = density > 5 ? 'var(--gdi-error)' : density > 2 ? 'var(--gdi-warning)' : 'var(--gdi-success)';
      const barWidth = Math.min(density * 15, 100);
      
      const row = GDI.createElement('tr', {
        styles: { borderBottom: `1px solid var(--gdi-border-light)`, transition: `background 0.2s` },
      });
      row.addEventListener('mouseenter', () => row.style.background = 'var(--gdi-surface-secondary)');
      row.addEventListener('mouseleave', () => row.style.background = 'transparent');
      
      // Rank
      row.appendChild(GDI.createElement('td', {
        styles: { padding: '10px 12px', color: 'var(--gdi-text-muted)', fontSize: '12px' },
        text: String(index + 1),
      }));
      
      // Keyword
      row.appendChild(GDI.createElement('td', {
        styles: { padding: '10px 12px', fontWeight: 'bold', color: 'var(--gdi-text-primary)' },
        text: word,
      }));

      // Prominence
      row.appendChild(GDI.createElement('td', {
        styles: { padding: '10px 12px' },
        html: getProminenceBadges(word),
      }));
      
      // Count
      row.appendChild(GDI.createElement('td', {
        styles: { padding: '10px 12px', textAlign: 'center', fontWeight: 'bold', color: 'var(--gdi-text-primary)' },
        text: String(count),
      }));
      
      // Density
      row.appendChild(GDI.createElement('td', {
        styles: { padding: '10px 12px', color: densityColor, fontWeight: 'bold' },
        text: `${density.toFixed(2)}%`,
      }));
      
      // Distribution bar
      row.appendChild(GDI.createElement('td', {
        styles: { padding: '10px 12px' },
        html: `<div style="height:6px; background:var(--gdi-surface-tertiary); border-radius:4px; overflow:hidden;">
                 <div style="width:${barWidth}%; height:100%; background:${densityColor}; border-radius:4px;"></div>
               </div>`
      }));
      
      tbody.appendChild(row);
    });
    
    table.appendChild(tbody);
    tabContents.appendChild(table);
  }
  
  showTabContent('single');
  
  // Export buttons
  const buttonRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0' },
  });
  
  buttonRow.appendChild(GDI.createButton('📊 Export CSV', () => {
    let csv = 'Rank,Keyword,Prominence,Count,Density\n';
    sortedWords.forEach(([word, count], i) => {
      let prom = [];
      if(titleText.includes(word)) prom.push('Title');
      if(h1Text.includes(word)) prom.push('H1');
      if(h2Text.includes(word)) prom.push('H2');
      csv += `${i + 1},"${word}","${prom.join(' ')}",${count},${((count / totalMeaningful) * 100).toFixed(2)}%\n`;
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `keyword-density-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'secondary' }));
  
  buttonRow.appendChild(GDI.createButton('📋 Copy Report', () => {
    let report = `KEYWORD DENSITY REPORT\n${'='.repeat(40)}\n\n`;
    report += `TOP KEYWORDS:\n`;
    sortedWords.slice(0, 15).forEach(([word, count], i) => {
      report += `  ${i + 1}. ${word}: ${count} (${((count / totalMeaningful) * 100).toFixed(2)}%)\n`;
    });
    
    if (sortedBigrams.length > 0) {
      report += `\nTOP PHRASES:\n`;
      sortedBigrams.slice(0, 5).forEach(([phrase, count], i) => {
        report += `  ${i + 1}. ${phrase}: ${count}\n`;
      });
    }
    
    GDI.copyToClipboard(report).then(() => GDI.showNotification('✅ Report copied!', 'success'));
  }, { variant: 'primary' }));
  
  content.appendChild(buttonRow);
  
  const { close } = GDI.createModal('Keyword Density Analyzer', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: SERP PREVIEW ====================

function toolShowSerpPreview() {
  const content = GDI.createElement('div');
  
  const currentTitle = document.title || '';
  const metaDescTag = document.querySelector('meta[name="description"]');
  const currentDesc = metaDescTag?.getAttribute('content') || '';
  const currentUrl = window.location.href;
  
  content.appendChild(GDI.createToolHeader(
    '👁️ SERP Preview',
    'See how your page appears in Google search results'
  ));
  
  // Title input
  const { wrapper: titleWrapper, input: titleInput } = GDI.createInputField({
    label: '📝 Page Title (50-60 chars optimal)',
    id: 'serp-title',
    placeholder: 'Enter page title...',
    defaultValue: currentTitle,
  });
  
  const titleCount = GDI.createElement('div', {
    styles: {
      fontSize: window.DESIGN_TOKENS.typography.sizes.xs,
      color: 'var(--gdi-text-muted)',
      textAlign: 'right',
      marginTop: '4px',
    },
    text: `${currentTitle.length} characters`,
  });
  titleWrapper.appendChild(titleCount);
  
  // Description input
  const { wrapper: descWrapper, textarea: descTextarea } = GDI.createTextarea({
    label: '📄 Meta Description (150-160 chars optimal)',
    id: 'serp-desc',
    placeholder: 'Enter meta description...',
    rows: 3,
  });
  descTextarea.value = currentDesc;
  
  const descCount = GDI.createElement('div', {
    styles: {
      fontSize: window.DESIGN_TOKENS.typography.sizes.xs,
      color: 'var(--gdi-text-muted)',
      textAlign: 'right',
      marginTop: '4px',
    },
    text: `${currentDesc.length} characters`,
  });
  descWrapper.appendChild(descCount);
  
  // Preview section
  const previewLabel = GDI.createElement('div', {
    styles: {
      fontSize: window.DESIGN_TOKENS.typography.sizes.sm,
      fontWeight: window.DESIGN_TOKENS.typography.weights.bold,
      color: 'var(--gdi-text-secondary)',
      marginBottom: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    text: '🔍 Google Search Preview',
  });
  
  const previewCard = GDI.createElement('div', {
    styles: {
      background: 'var(--gdi-surface)',
      border: '1px solid var(--gdi-border)',
      borderRadius: window.DESIGN_TOKENS.radii.lg,
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      boxShadow: '0 1px 4px rgba(0, 0, 0, 0.08)',
    },
  });
  
  // URL display
  previewCard.appendChild(GDI.createElement('div', {
    styles: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '6px',
    },
    children: [
      GDI.createElement('div', {
        styles: {
          width: '26px',
          height: '26px',
          borderRadius: '50%',
          background: 'var(--gdi-surface-tertiary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
        },
        text: '🌐',
      }),
      GDI.createElement('div', {
        styles: { fontSize: '12px', color: 'var(--gdi-text-secondary)' },
        html: `${GDI.escapeHtml(window.location.hostname)}<span style="color:var(--gdi-text-muted);"> › </span>`,
      }),
    ],
  }));
  
  // Title preview
  const previewTitle = GDI.createElement('div', {
    id: 'preview-title',
    styles: {
      color: 'var(--gdi-primary)',
      fontSize: '20px',
      lineHeight: '1.3',
      marginBottom: '4px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
    text: currentTitle || 'Your Page Title',
  });
  previewCard.appendChild(previewTitle);
  
  // Description preview
  const previewDesc = GDI.createElement('div', {
    id: 'preview-desc',
    styles: {
      color: 'var(--gdi-text-primary)',
      fontSize: '14px',
      lineHeight: '1.58',
      overflow: 'hidden',
    },
    text: currentDesc || 'Your meta description will appear here. Make it compelling to improve click-through rate.',
  });
  previewCard.appendChild(previewDesc);
  
  // Assemble preview section
  const previewSection = GDI.createSection('', [previewLabel, previewCard]);
  
  content.appendChild(GDI.createSection('🎨 Edit Meta Tags', [titleWrapper, descWrapper]));
  content.appendChild(previewSection);
  
  // Live update
  function updatePreview() {
    const title = titleInput.value;
    const desc = descTextarea.value;
    
    // Update counts
    titleCount.textContent = `${title.length} characters`;
    titleCount.style.color = title.length >= 50 && title.length <= 60 ? window.DESIGN_TOKENS.colors.success :
                              title.length < 30 || title.length > 65 ? window.DESIGN_TOKENS.colors.error :
                              window.DESIGN_TOKENS.colors.warning;
    
    descCount.textContent = `${desc.length} characters`;
    descCount.style.color = desc.length >= 150 && desc.length <= 160 ? window.DESIGN_TOKENS.colors.success :
                             desc.length < 120 || desc.length > 170 ? window.DESIGN_TOKENS.colors.error :
                             window.DESIGN_TOKENS.colors.warning;
    
    // Truncate for realistic preview
    previewTitle.textContent = title.length > 65 ? title.substring(0, 62) + '...' : (title || 'Your Page Title');
    previewDesc.textContent = desc.length > 160 ? desc.substring(0, 157) + '...' : (desc || 'Your meta description will appear here.');
  }
  
  titleInput.addEventListener('input', updatePreview);
  descTextarea.addEventListener('input', updatePreview);
  
  // Copy optimized
  content.appendChild(GDI.createButton('📋 Copy Optimized Tags', () => {
    const title = titleInput.value;
    const desc = descTextarea.value;
    const text = `Title: ${title}\nDescription: ${desc}`;
    GDI.copyToClipboard(text).then(() => GDI.showNotification('✅ Meta tags copied!', 'success'));
  }, { variant: 'primary' }));
  
  const { close } = GDI.createModal('SERP Preview', content, { width: '600px' });
}


// ==================== TOOL: BROKEN LINK CHECKER ====================

async function toolCheckBrokenLinks() {
  const links = Array.from(document.querySelectorAll('a[href]')).filter(link => {
    return !link.href.startsWith('javascript:') &&
           !link.href.startsWith('mailto:') &&
           !link.href.startsWith('tel:') &&
           link.href !== '#';
  });
  
  if (links.length === 0) {
    GDI.showNotification('No valid links found to check.', 'warning');
    return;
  }
  
  // Create status overlay
  const statusDiv = GDI.createElement('div', {
    styles: {
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: '100000',
      background: 'var(--gdi-surface)',
      border: `1px solid ${'var(--gdi-border)'}`,
      borderRadius: window.DESIGN_TOKENS.radii.lg,
      padding: '20px',
      minWidth: '300px',
      boxShadow: DT.shadows['2xl'],
      fontFamily: DT.typography.fontFamily,
    },
  });
  
  statusDiv.innerHTML = `
    <div style="font-size: ${DT.typography.sizes.md}; font-weight: ${DT.typography.weights.bold}; margin-bottom: 12px; color: ${'var(--gdi-text-primary)'};">
      🚨 Broken Link Checker
    </div>
    <div id="bl-status" style="font-size: ${DT.typography.sizes.base}; color: ${'var(--gdi-text-secondary)'}; margin-bottom: 12px;">
      Scanning ${links.length} links...
    </div>
    <div style="background: ${'var(--gdi-surface-tertiary)'}; height: 8px; border-radius: 4px; overflow: hidden; margin-bottom: 8px;">
      <div id="bl-progress" style="height: 100%; width: 0%; background: ${window.DESIGN_TOKENS.colors.primaryGradient}; border-radius: 4px; transition: width 0.3s;"></div>
    </div>
    <div id="bl-count" style="font-size: ${DT.typography.sizes.sm}; color: ${'var(--gdi-text-muted)'};"></div>
    <button id="bl-close" style="margin-top: 12px; padding: 6px 12px; background: ${'var(--gdi-surface-tertiary)'}; border: 1px solid ${'var(--gdi-border)'}; border-radius: 6px; cursor: pointer; font-size: 12px; color: ${'var(--gdi-text-secondary)'};">Close</button>
  `;
  
  statusDiv.classList.add('gdi-pointer-auto'); // Ensures it remains clickable
  GDI.ShadowRoot.appendChild(statusDiv);
  
  const updateStatus = (checked, total, broken) => {
    const progress = Math.round((checked / total) * 100);
    GDI.$('#bl-status').textContent = `Scanning: ${checked}/${total} links...`;
    GDI.$('#bl-progress').style.width = `${progress}%`;
    GDI.$('#bl-count').innerHTML = `Issues found: <strong style="color: ${broken > 0 ? window.DESIGN_TOKENS.colors.error : window.DESIGN_TOKENS.colors.success}">${broken}</strong>`;
  };
  
  GDI.$('#bl-close').addEventListener('click', () => {
    statusDiv.style.opacity = '0';
    statusDiv.style.transition = 'opacity 0.3s';
    setTimeout(() => statusDiv.remove(), 300);
  });
  
  let checked = 0;
  const brokenLinks = [];
  const BATCH_SIZE = 5;
  
  async function checkLink(link) {
    try {
      const response = await fetch(link.href, { method: 'HEAD' });
      
      if (response.ok) {
        link.style.border = '2px solid #22C55E';
        link.style.backgroundColor = '#DCFCE7';
      } else {
        link.style.border = '2px solid #EF4444';
        link.style.backgroundColor = '#FEE2E2';
        brokenLinks.push({
          url: link.href,
          text: GDI.cleanText(link.textContent).substring(0, 100) || '[No Anchor Text]',
          status: `HTTP ${response.status}`,
        });
      }
    } catch (e) {
      link.style.border = '2px solid #F59E0B';
      link.style.backgroundColor = '#FEF3C7';
      brokenLinks.push({
        url: link.href,
        text: GDI.cleanText(link.textContent).substring(0, 100) || '[No Anchor Text]',
        status: 'Network Error',
      });
    } finally {
      checked++;
      updateStatus(checked, links.length, brokenLinks.length);
    }
  }
  
  // Process in batches
  for (let i = 0; i < links.length; i += BATCH_SIZE) {
    const batch = links.slice(i, i + BATCH_SIZE);
    await Promise.all(batch.map(checkLink));
  }
  
  // Final update
  updateStatus(links.length, links.length, brokenLinks.length);
  
  if (brokenLinks.length > 0) {
    const exportBtn = GDI.createElement('button', {
      styles: {
        width: '100%',
        marginTop: '12px',
        padding: '10px',
        background: window.DESIGN_TOKENS.colors.primary,
        color: '#FFFFFF',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: DT.typography.weights.bold,
        fontSize: DT.typography.sizes.sm,
      },
      text: '📥 Export Broken Links CSV',
    });
    
    exportBtn.addEventListener('click', () => {
      let csv = 'URL,Anchor Text,Status\n';
      brokenLinks.forEach(l => {
        csv += `"${l.url}","${l.text.replace(/"/g, '""')}","${l.status}"\n`;
      });
      
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = url;
      a.download = `broken-links-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      GDI.showNotification('✅ CSV exported!', 'success');
    });
    
    statusDiv.appendChild(exportBtn);
  }
  
  GDI.showNotification(
    `✅ Check complete! Found ${brokenLinks.length} broken link${brokenLinks.length !== 1 ? 's' : ''}.`,
    brokenLinks.length > 0 ? 'warning' : 'success'
  );
  
  // Auto-close if no issues
  if (brokenLinks.length === 0) {
    setTimeout(() => {
      if (statusDiv.parentNode) {
        statusDiv.style.opacity = '0';
        statusDiv.style.transition = 'opacity 0.5s';
        setTimeout(() => statusDiv.remove(), 500);
      }
    }, 4000);
  }
}

// ==================== TOOL: DEEP GOOGLE DOMAIN EXTRACTOR ====================


function toolExtractBulkGoogleDomains() {
  const urlParams = new URLSearchParams(window.location.search);
  const originalQuery = urlParams.get('q');
  
  if (!originalQuery || !window.location.hostname.includes('google.')) {
    GDI.showNotification('Please run this on a Google search results page', 'error');
    return;
  }
  
  // Track BOTH domains and exact URLs
  const extractedDomains = new Set();
  const extractedUrls = new Set();
  
  const excludedExtensions = ['.edu', '.gov', '.edu.ph', '.gov.ph', '.wordpress.com', '.blogspot.com'];
  const excludedKeywords = [
    'google.com', 'youtube.com', 'facebook.com', 'twitter.com', 'instagram.com',
    'linkedin.com', 'pinterest.com', 'reddit.com', 'quora.com', 'medium.com',
    'wikipedia.org', 'amazon.com', 'ebay.com', 'yep.com', 'apple.com', 'microsoft.com',
    'github.com', 'stackoverflow.com',
  ];
  
  const maxPages = 50;
  const baseUrl = window.location.href.split('&start=')[0].split('#')[0];
  let extractionCancelled = false;
  
  // Status overlay
  const statusDiv = GDI.createElement('div', {
    styles: {
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: '100000',
      background: GDI.ThemeEngine.token('colors.surface'),
      border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`,
      borderRadius: GDI.DESIGN_TOKENS.radii.lg,
      padding: '20px',
      minWidth: '320px',
      boxShadow: GDI.ThemeEngine.isDark() ? GDI.DESIGN_TOKENS.shadows.dark['2xl'] : GDI.DESIGN_TOKENS.shadows['2xl'],
      fontFamily: GDI.DESIGN_TOKENS.typography.fontFamily,
      borderLeft: `4px solid ${GDI.ThemeEngine.token('colors.primary')}`,
    },
  });
  
  statusDiv.innerHTML = `
    <div style="font-weight: ${GDI.DESIGN_TOKENS.typography.weights.bold}; margin-bottom: 8px; font-size: ${GDI.DESIGN_TOKENS.typography.sizes.md}; color: ${GDI.ThemeEngine.token('colors.textPrimary')};">
      🌐 Deep Domain & URL Extractor
    </div>
    <div id="dde-status" style="font-size: ${GDI.DESIGN_TOKENS.typography.sizes.base}; color: ${GDI.ThemeEngine.token('colors.textSecondary')}; margin-bottom: 12px;">
      Starting extraction...
    </div>
    <div style="background: ${GDI.ThemeEngine.token('colors.surfaceTertiary')}; border-radius: 4px; height: 6px; overflow: hidden; margin-bottom: 8px;">
      <div id="dde-progress" style="height: 100%; width: 0%; background: ${GDI.ThemeEngine.token('colors.primaryGradient')}; border-radius: 4px; transition: width 0.3s;"></div>
    </div>
    <div style="display: flex; justify-content: space-between; font-size: ${GDI.DESIGN_TOKENS.typography.sizes.sm}; color: ${GDI.ThemeEngine.token('colors.textMuted')}; margin-bottom: 12px;">
      <span>Domains: <strong id="dde-count">0</strong></span>
      <span>URLs: <strong id="dde-url-count">0</strong></span>
      <span>Pages: <strong id="dde-pages">0</strong></span>
    </div>
    <button id="dde-cancel" style="width: 100%; padding: 8px; background: ${GDI.ThemeEngine.token('colors.error')}; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: ${GDI.DESIGN_TOKENS.typography.weights.bold}; font-size: ${GDI.DESIGN_TOKENS.typography.sizes.sm};">Cancel Extraction</button>
  `;
  
  statusDiv.classList.add('gdi-pointer-auto');
  GDI.ShadowRoot.appendChild(statusDiv);
  
  function updateStatus(message, progress, domains, urls, pages) {
    const status = statusDiv.querySelector('#dde-status');
    const progressBar = statusDiv.querySelector('#dde-progress');
    const count = statusDiv.querySelector('#dde-count');
    const urlCount = statusDiv.querySelector('#dde-url-count');
    const pageCount = statusDiv.querySelector('#dde-pages');
    
    if (status) status.textContent = message;
    if (progressBar) progressBar.style.width = `${Math.min(progress, 100)}%`;
    if (count) count.textContent = String(domains);
    if (urlCount) urlCount.textContent = String(urls);
    if (pageCount) pageCount.textContent = String(pages);
  }
  
  statusDiv.querySelector('#dde-cancel').addEventListener('click', () => {
    extractionCancelled = true;
    statusDiv.remove();
    GDI.showNotification('Extraction cancelled.', 'warning');
    if (extractedUrls.size > 0) showResults();
  });
  
  function extractDomainsFromHtml(html, pageNum) {
    const tempDiv = GDI.createElement('div');
    tempDiv.innerHTML = html;
    const anchors = tempDiv.querySelectorAll('a[href]');
    let newItemsFound = 0;
    
    anchors.forEach(anchor => {
      const href = anchor.getAttribute('href');
      if (href) {
        try {
          let finalUrl = null;
          if (href.startsWith('/url?')) {
            const params = new URLSearchParams(href.substring(5));
            finalUrl = params.get('q') || params.get('url');
          } else if (href.startsWith('http') && !href.includes('google.com/search') && !href.includes('googleusercontent.com')) {
            finalUrl = href;
          }
          
          if (finalUrl) {
            const url = new URL(finalUrl);
            const domain = url.hostname.replace(/^www\./, '').toLowerCase();
            
            let isExcluded = false;
            if (excludedExtensions.some(ext => domain.endsWith(ext))) isExcluded = true;
            if (excludedKeywords.some(kw => domain.includes(kw))) isExcluded = true;
            
            if (!isExcluded && domain && domain.includes('.')) {
              if (!extractedDomains.has(domain)) {
                extractedDomains.add(domain);
              }
              
              // Clean tracking hashes out of the URL
              const cleanUrl = finalUrl.split('#')[0];
              if (!extractedUrls.has(cleanUrl)) {
                extractedUrls.add(cleanUrl);
                newItemsFound++;
              }
            }
          }
        } catch (e) {}
      }
    });
    
    return newItemsFound;
  }
  
  async function fetchPage(pageNum) {
    if (extractionCancelled) return;
    
    const startNum = pageNum * 10;
    const url = baseUrl + '&start=' + startNum;
    
    updateStatus(`Fetching page ${pageNum + 1}/${maxPages}...`, 
      Math.round((pageNum / maxPages) * 100), extractedDomains.size, extractedUrls.size, pageNum + 1);
    
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': navigator.userAgent },
      });
      
      if (!response.ok) throw new Error('HTTP ' + response.status);
      
      const html = await response.text();
      extractDomainsFromHtml(html, pageNum);
      
      const hasNext = html.includes('Next</span>') || html.includes('id="pnnext"');
      const hasResults = !html.includes('did not match any documents');
      
      if (hasNext && hasResults && pageNum < maxPages - 1) {
        setTimeout(() => fetchPage(pageNum + 1), Math.random() * 800 + 400);
      } else {
        updateStatus('Complete!', 100, extractedDomains.size, extractedUrls.size, pageNum + 1);
        setTimeout(() => {
          statusDiv.remove();
          showResults();
        }, 500);
      }
    } catch (error) {
      if (pageNum < maxPages - 1) {
        setTimeout(() => fetchPage(pageNum + 1), 2000);
      } else {
        setTimeout(() => {
          statusDiv.remove();
          showResults();
        }, 500);
      }
    }
  }
  
  function showResults() {
    if (extractedUrls.size === 0) {
      GDI.showNotification('No unique domains or URLs found.', 'error');
      return;
    }
    
    const sortedDomains = Array.from(extractedDomains).sort();
    const sortedUrls = Array.from(extractedUrls).sort();
    let viewMode = 'urls'; // Default to URLs since it's more useful!
    
    // Create the container for the modal
    const content = GDI.createElement('div', {
      styles: { display: 'flex', flexDirection: 'column', height: '75vh' }
    });

    // Add Header
    content.appendChild(GDI.createToolHeader(
      '🌐 Deep Google Extraction',
      `Successfully extracted ${sortedUrls.length} URLs across ${sortedDomains.length} domains`,
      window.DESIGN_TOKENS.colors.primaryGradient
    ));

    // View Toggles
    const viewToggle = GDI.createElement('div', {
      styles: { display: 'flex', gap: '8px', marginBottom: '16px' }
    });
    
    const btnUrls = GDI.createButton(`Full URLs (${sortedUrls.length})`, () => switchView('urls'), { variant: 'primary', fullWidth: false });
    const btnDomains = GDI.createButton(`Domains Only (${sortedDomains.length})`, () => switchView('domains'), { variant: 'secondary', fullWidth: false });
    
    viewToggle.appendChild(btnUrls);
    viewToggle.appendChild(btnDomains);
    content.appendChild(viewToggle);

    // Action Buttons Row
    const actionRow = GDI.createElement('div', { 
      styles: { display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' } 
    });

    const copyBtn = GDI.createButton('📋 Copy List', () => {
      const listToCopy = viewMode === 'urls' ? sortedUrls : sortedDomains;
      GDI.copyToClipboard(listToCopy.join('\n')).then(() => {
        GDI.showNotification('✅ Copied!', 'success');
      });
    }, { variant: 'secondary', fullWidth: false });

    const exportBtn = GDI.createButton('📊 Export CSV', () => {
      const listToExport = viewMode === 'urls' ? sortedUrls : sortedDomains;
      const headerText = viewMode === 'urls' ? 'URL' : 'Domain';
      
      const csv = headerText + '\n' + listToExport.map(d => `"${d}"`).join('\n');
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = url;
      a.download = `google-${viewMode}-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      GDI.showNotification('✅ CSV exported!', 'success');
    }, { variant: 'success', fullWidth: false });

    actionRow.appendChild(copyBtn);
    actionRow.appendChild(exportBtn);
    content.appendChild(actionRow);

    // Textarea to display the data
    const resultList = GDI.createElement('textarea', {
      attrs: { readonly: true, wrap: 'off' }, // wrap: 'off' is great for keeping URLs on one line
      styles: {
        flex: '1', width: '100%', padding: '16px',
        borderRadius: GDI.DESIGN_TOKENS.radii.md,
        border: `1px solid ${GDI.ThemeEngine.token('colors.border')}`,
        fontFamily: GDI.DESIGN_TOKENS.typography.fontMono,
        fontSize: '12px', resize: 'none', outline: 'none',
        background: GDI.ThemeEngine.token('colors.surfaceSecondary'),
        color: GDI.ThemeEngine.token('colors.textPrimary'),
        whiteSpace: 'pre'
      },
      text: sortedUrls.join('\n')
    });
    
    content.appendChild(resultList);

    // Toggle Logic
    function switchView(mode) {
      viewMode = mode;
      
      btnUrls.style.background = mode === 'urls' ? GDI.ThemeEngine.token('colors.primaryGradient') : GDI.ThemeEngine.token('colors.surfaceTertiary');
      btnUrls.style.color = mode === 'urls' ? '#FFFFFF' : GDI.ThemeEngine.token('colors.textPrimary');
      btnUrls.style.border = mode === 'urls' ? 'none' : `1px solid ${GDI.ThemeEngine.token('colors.border')}`;

      btnDomains.style.background = mode === 'domains' ? GDI.ThemeEngine.token('colors.primaryGradient') : GDI.ThemeEngine.token('colors.surfaceTertiary');
      btnDomains.style.color = mode === 'domains' ? '#FFFFFF' : GDI.ThemeEngine.token('colors.textPrimary');
      btnDomains.style.border = mode === 'domains' ? 'none' : `1px solid ${GDI.ThemeEngine.token('colors.border')}`;
      
      resultList.value = (mode === 'urls' ? sortedUrls : sortedDomains).join('\n');
    }

    // Display it using the built-in modal system
    GDI.createModal('Extraction Results', content, { width: '850px', maxWidth: '95vw' });
    GDI.showNotification(`✅ Extraction complete!`, 'success');
  }
  
  // Start extraction
  extractDomainsFromHtml(document.documentElement.innerHTML, -1);
  fetchPage(0);
}

// ==================== TOOL: METRICS OPENER ====================

function toolShowMetrics() {
  const domain = window.location.hostname.replace(/^www\./, '');
  const encodedDomain = encodeURIComponent(domain);
  
  const metricsUrls = [
    { name: 'Authority Score', url: `https://www.semrush.com/free-tools/website-authority-checker/?url=${encodedDomain}` },
    { name: 'Spam Score', url: `https://websiteseochecker.com/spam-score-checker/?url=${encodedDomain}` },
    { name: 'Domain Rating', url: `https://ahrefs.com/website-authority-checker/?input=${encodedDomain}` },
    { name: 'Organic Traffic', url: `https://ahrefs.com/traffic-checker/?input=${encodedDomain}&mode=subdomains` },
  ];
  
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '📈 SEO Metrics',
    `Open third-party tools for domain: ${domain}`
  ));
  
  content.appendChild(GDI.createSection('🔗 Available Tools', [
    GDI.createElement('div', {
      styles: { display: 'grid', gap: '10px' },
      children: metricsUrls.map(metric => {
        const card = GDI.createElement('div', {
          styles: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
            background: 'var(--gdi-surface)',
            border: `1px solid ${'var(--gdi-border)'}`,
            borderRadius: window.DESIGN_TOKENS.radii.md,
            cursor: 'pointer',
            transition: `all ${DT.transitions.fast}`,
          },
        });
        
        card.addEventListener('click', () => window.open(metric.url, '_blank'));
        
        card.addEventListener('mouseenter', () => {
          card.style.borderColor = window.DESIGN_TOKENS.colors.primary;
          card.style.transform = 'translateX(4px)';
        });
        
        card.addEventListener('mouseleave', () => {
          card.style.borderColor = 'var(--gdi-border)';
          card.style.transform = 'translateX(0)';
        });
        
        card.appendChild(GDI.createElement('span', {
          styles: {
            fontSize: DT.typography.sizes.md,
            fontWeight: DT.typography.weights.semibold,
            color: 'var(--gdi-text-primary)',
          },
          text: metric.name,
        }));
        
        card.appendChild(GDI.createElement('span', {
          styles: { color: window.DESIGN_TOKENS.colors.primary },
          text: 'Open →',
        }));
        
        return card;
      }),
    }),
  ]));
  
  content.appendChild(GDI.createButton('🚀 Open All Tools', () => {
    metricsUrls.forEach((metric, i) => {
      setTimeout(() => window.open(metric.url, '_blank'), i * 150);
    });
    GDI.showNotification('Opening all metrics tools...', 'success');
  }, { variant: 'primary' }));
  
  const { close } = GDI.createModal('SEO Metrics', content, { width: '500px' });
}

// ==================== TOOL: CURRENCY SYMBOL COPIER ====================

function toolCurrencyCopier() {
  const content = GDI.createElement('div');
  
  const currencies = [
    { symbol: '$', code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
    { symbol: '€', code: 'EUR', name: 'Euro', flag: '🇪🇺' },
    { symbol: '£', code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
    { symbol: '¥', code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
    { symbol: '¥', code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
    { symbol: '₹', code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
    { symbol: '₩', code: 'KRW', name: 'South Korean Won', flag: '🇰🇷' },
    { symbol: '₱', code: 'PHP', name: 'Philippine Peso', flag: '🇵🇭' },
    { symbol: '฿', code: 'THB', name: 'Thai Baht', flag: '🇹🇭' },
    { symbol: 'A$', code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
    { symbol: 'C$', code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
    { symbol: 'CHF', code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
    { symbol: 'R$', code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷' },
    { symbol: '₿', code: 'BTC', name: 'Bitcoin', flag: '🟠' },
    { symbol: '¢', code: 'CENT', name: 'Cent', flag: '💰' },
  ];
  
  content.appendChild(GDI.createToolHeader(
    '💰 Currency Symbol Copier',
    'Click any currency to copy its symbol to clipboard'
  ));
  
  const grid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
      gap: '10px',
    },
    children: currencies.map(curr => {
      const card = GDI.createElement('div', {
        styles: {
          padding: '16px',
          background: 'var(--gdi-surface)',
          border: `1px solid ${'var(--gdi-border)'}`,
          borderRadius: window.DESIGN_TOKENS.radii.lg,
          textAlign: 'center',
          cursor: 'pointer',
          transition: `all ${DT.transitions.fast}`,
        },
      });
      
      card.addEventListener('click', () => {
        GDI.copyToClipboard(curr.symbol).then(() => 
          GDI.showNotification(`✅ Copied ${curr.symbol} (${curr.code})!`, 'success')
        );
      });
      
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-3px)';
        card.style.boxShadow = DT.shadows.md;
        card.style.borderColor = window.DESIGN_TOKENS.colors.primary;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'none';
        card.style.borderColor = 'var(--gdi-border)';
      });
      
      card.appendChild(GDI.createElement('div', {
        styles: { fontSize: '28px', marginBottom: '8px' },
        text: curr.flag,
      }));
      
      card.appendChild(GDI.createElement('div', {
        styles: {
          fontSize: '24px',
          fontWeight: DT.typography.weights.extrabold,
          color: 'var(--gdi-text-primary)',
          marginBottom: '4px',
        },
        text: curr.symbol,
      }));
      
      card.appendChild(GDI.createElement('div', {
        styles: {
          fontSize: DT.typography.sizes.sm,
          fontWeight: DT.typography.weights.bold,
          color: window.DESIGN_TOKENS.colors.primary,
        },
        text: curr.code,
      }));
      
      card.appendChild(GDI.createElement('div', {
        styles: {
          fontSize: DT.typography.sizes.xs,
          color: 'var(--gdi-text-muted)',
          marginTop: '2px',
        },
        text: curr.name,
      }));
      
      return card;
    }),
  });
  
  content.appendChild(GDI.createSection('💱 Available Currencies', [grid]));
  
  const { close } = GDI.createModal('Currency Symbol Copier', content, { width: '600px' });
}

// ==================== TOOL: URL OPTIMIZER (UPGRADED) ====================

function toolOptimizeUrl() {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '🔗 Advanced URL Optimizer',
    'Engineer SEO-friendly URLs with live validation',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // --- INPUTS ---
  const inputSection = GDI.createSection('⚙️ URL Configuration', [
    GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' }})
  ]);

  const { wrapper: urlWrapper, input: urlInput } = GDI.createInputField({
    label: 'Target URL',
    id: 'opt-url',
    defaultValue: window.location.href,
    placeholder: 'https://example.com/my_bad_url?id=123'
  });

  const { wrapper: kwWrapper, input: kwInput } = GDI.createInputField({
    label: 'Target Keyword (Optional)',
    id: 'opt-keyword',
    placeholder: 'e.g., seo tools'
  });

  inputSection.querySelector('div').appendChild(urlWrapper);
  inputSection.querySelector('div').appendChild(kwWrapper);
  content.appendChild(inputSection);

  // --- LIVE ANALYSIS PANEL ---
  const analysisSection = GDI.createSection('📊 Live SEO Analysis', [
    GDI.createElement('div', { attrs: { id: 'url-analysis-container' }, styles: { display: 'flex', flexDirection: 'column', gap: '8px' }})
  ]);
  content.appendChild(analysisSection);

  const stopWords = ['a', 'an', 'and', 'the', 'of', 'in', 'on', 'at', 'to', 'for', 'is', 'by', 'with'];

  function analyzeUrl() {
    const container = content.querySelector('#url-analysis-container');
    container.innerHTML = '';
    
    let rawUrl = urlInput.value.trim();
    if (!rawUrl) {
      container.innerHTML = '<div style="color:var(--gdi-text-muted); font-size:12px; text-align:center; padding:10px;">Enter a URL to analyze</div>';
      return;
    }

    // Ensure it has a protocol so URL() doesn't crash
    if (!/^https?:\/\//i.test(rawUrl)) rawUrl = 'https://' + rawUrl;

    let urlObj;
    try {
      urlObj = new URL(rawUrl);
    } catch(e) {
      container.innerHTML = '<div style="color:var(--gdi-error); font-size:12px; padding:10px;">Invalid URL format</div>';
      return;
    }

    const path = urlObj.pathname;
    const keyword = kwInput.value.trim().toLowerCase();
    
    const checks = [];
    let score = 100;

    // 1. Length Check
    if (rawUrl.length <= 75) {
      checks.push({ status: 'pass', text: `Optimal length (${rawUrl.length} chars)` });
    } else if (rawUrl.length <= 100) {
      checks.push({ status: 'warn', text: `URL is getting long (${rawUrl.length} chars). Aim for under 75.` });
      score -= 10;
    } else {
      checks.push({ status: 'fail', text: `URL is too long (${rawUrl.length} chars). Truncation risk in SERPs.` });
      score -= 20;
    }

    // 2. Case Check
    if (path === path.toLowerCase()) {
      checks.push({ status: 'pass', text: 'Uses only lowercase letters' });
    } else {
      checks.push({ status: 'fail', text: 'Contains uppercase letters (can cause duplicate content issues)' });
      score -= 15;
    }

    // 3. Delimiter Check
    if (path.includes('_')) {
      checks.push({ status: 'fail', text: 'Uses underscores (_) instead of hyphens (-)' });
      score -= 15;
    } else if (path.includes('-')) {
      checks.push({ status: 'pass', text: 'Uses correct delimiters (hyphens)' });
    }

    // 4. Parameter Check
    if (urlObj.search) {
      checks.push({ status: 'warn', text: `Contains parameters (${urlObj.search}). Dynamic URLs hurt SEO.` });
      score -= 10;
    } else {
      checks.push({ status: 'pass', text: 'Clean static URL (no parameters)' });
    }

    // 5. Folder Depth Check
    const depth = path.split('/').filter(Boolean).length;
    if (depth <= 2) {
      checks.push({ status: 'pass', text: `Good folder depth (${depth} levels)` });
    } else {
      checks.push({ status: 'warn', text: `Deep folder structure (${depth} levels). Try to keep it closer to the root.` });
      score -= 10;
    }

    // 6. Stop Words Check
    const wordsInUrl = path.toLowerCase().split(/[\W_]+/);
    const foundStopWords = wordsInUrl.filter(w => stopWords.includes(w));
    if (foundStopWords.length > 0) {
      checks.push({ status: 'warn', text: `Contains stop words: ${foundStopWords.join(', ')}` });
      score -= 5;
    } else {
      checks.push({ status: 'pass', text: 'No unnecessary stop words detected' });
    }

    // 7. Keyword Check
    if (keyword) {
      const kwFormatted = keyword.replace(/\s+/g, '-');
      if (path.toLowerCase().includes(kwFormatted) || path.toLowerCase().includes(keyword.replace(/\s+/g, ''))) {
        checks.push({ status: 'pass', text: `Target keyword found in URL` });
      } else {
        checks.push({ status: 'fail', text: `Target keyword is missing from the URL` });
        score -= 20;
      }
    }

    score = Math.max(0, score);

    // Render Score
    const scoreColor = score >= 90 ? 'var(--gdi-success)' : score >= 70 ? 'var(--gdi-warning)' : 'var(--gdi-error)';
    const scoreBg = score >= 90 ? 'var(--gdi-success-light)' : score >= 70 ? 'var(--gdi-warning-light)' : 'var(--gdi-error-light)';
    
    container.appendChild(GDI.createElement('div', {
      styles: {
        padding: '12px', background: scoreBg, color: scoreColor, borderRadius: window.DESIGN_TOKENS.radii.md,
        fontWeight: 'bold', fontSize: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'
      },
      html: `<span>SEO URL Score:</span> <span>${score}/100</span>`
    }));

    // Render Checks
    checks.forEach(c => {
      const color = c.status === 'pass' ? 'var(--gdi-success)' : c.status === 'warn' ? 'var(--gdi-warning)' : 'var(--gdi-error)';
      const icon = c.status === 'pass' ? '✅' : c.status === 'warn' ? '⚠️' : '❌';
      
      container.appendChild(GDI.createElement('div', {
        styles: {
          padding: '10px 14px', background: 'var(--gdi-surface-secondary)', borderLeft: `3px solid ${color}`,
          borderRadius: window.DESIGN_TOKENS.radii.sm, fontSize: '12px', color: 'var(--gdi-text-primary)',
          display: 'flex', alignItems: 'center', gap: '8px'
        },
        html: `<span style="font-size: 14px;">${icon}</span> <span>${GDI.escapeHtml(c.text)}</span>`
      }));
    });
  }

  urlInput.addEventListener('input', analyzeUrl);
  kwInput.addEventListener('input', analyzeUrl);

  // --- ACTIONS ---
  const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '20px' }});

  actionRow.appendChild(GDI.createButton('✨ Auto-Optimize URL', () => {
    let rawUrl = urlInput.value.trim();
    if (!/^https?:\/\//i.test(rawUrl)) rawUrl = 'https://' + rawUrl;
    
    try {
      const urlObj = new URL(rawUrl);
      let path = urlObj.pathname.toLowerCase();
      
      // Replace underscores and spaces with hyphens
      path = path.replace(/[_ ]+/g, '-');
      // Remove special characters
      path = path.replace(/[^a-z0-9/-]/g, '');
      // Deduplicate hyphens
      path = path.replace(/-+/g, '-');
      
      // Remove stop words
      stopWords.forEach(word => {
        path = path.replace(new RegExp(`-${word}-`, 'g'), '-');
        path = path.replace(new RegExp(`/${word}-`, 'g'), '/');
        path = path.replace(new RegExp(`-${word}/`, 'g'), '/');
      });

      // Inject keyword if it's completely missing and URL has no deep structure
      const kw = kwInput.value.trim().toLowerCase().replace(/\s+/g, '-');
      if (kw && !path.includes(kw) && path.split('/').length <= 2) {
        path = path === '/' ? `/${kw}` : `${path}-${kw}`;
      }

      const finalUrl = urlObj.origin + path;
      urlInput.value = finalUrl;
      
      // Trigger visual flash
      urlInput.style.background = 'var(--gdi-success-light)';
      setTimeout(() => urlInput.style.background = 'var(--gdi-surface)', 500);
      
      analyzeUrl();
      GDI.showNotification('URL Optimized!', 'success');
      
    } catch(e) {
      GDI.showNotification('Cannot optimize invalid URL', 'error');
    }
  }, { variant: 'primary', fullWidth: true }));

  actionRow.appendChild(GDI.createButton('📋 Copy URL', () => {
    GDI.copyToClipboard(urlInput.value).then(() => GDI.showNotification('Copied to clipboard!', 'success'));
  }, { variant: 'secondary', fullWidth: true }));

  content.appendChild(actionRow);

  // Initial Run
  setTimeout(analyzeUrl, 100);

  GDI.createModal('Advanced URL Optimizer', content, { width: '650px' });
}

// ==================== TOOL: SEO TITLE GENERATOR (UPGRADED) ====================

function toolGenerateTitles() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  // Auto-extract current context
  const h1 = document.querySelector('h1')?.textContent.trim() || '';
  const domain = window.location.hostname.replace(/^www\./, '').split('.')[0];
  const defaultBrand = domain.charAt(0).toUpperCase() + domain.slice(1);
  const currentYear = new Date().getFullYear();

  content.appendChild(GDI.createToolHeader(
    '📝 SEO Title Generator',
    'Generate click-optimized Meta Titles with live length validation',
    'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)'
  ));

  // --- SETTINGS AREA ---
  const settingsSection = GDI.createSection('⚙️ Title Parameters', [
    GDI.createElement('div', { styles: { display: 'flex', gap: '16px', flexWrap: 'wrap' }})
  ]);

  const { wrapper: kwWrapper, input: kwInput } = GDI.createInputField({
    label: '🎯 Target Keyword / Topic',
    id: 'title-keyword',
    placeholder: 'e.g., digital marketing, best running shoes',
    defaultValue: h1 || 'SEO Strategy',
  });
  kwWrapper.style.flex = '2';
  kwWrapper.style.minWidth = '200px';
  kwWrapper.style.marginBottom = '0';

  const { wrapper: brandWrapper, input: brandInput } = GDI.createInputField({
    label: '🏷️ Brand Name (Optional)',
    id: 'title-brand',
    placeholder: 'e.g., TechRadar',
    defaultValue: defaultBrand,
  });
  brandWrapper.style.flex = '1';
  brandWrapper.style.minWidth = '150px';
  brandWrapper.style.marginBottom = '0';

  settingsSection.querySelector('div').appendChild(kwWrapper);
  settingsSection.querySelector('div').appendChild(brandWrapper);
  content.appendChild(settingsSection);

  // --- RESULTS AREA ---
  const resultsContainer = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '12px' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(resultsContainer);

  // --- GENERATION ENGINE ---
  const titleTemplates = [
    // Guides & How-Tos
    "How to {kw}: The Ultimate Guide for {year}",
    "The Complete Guide to {kw} ({year} Edition)",
    "Mastering {kw}: Step-by-Step Tutorial",
    "{kw} Explained: Everything You Need to Know",
    // Listicles & Best Of
    "Top 10 Best {kw} to Try in {year}",
    "7 Proven Strategies for {kw}",
    "{year}'s Best {kw}: Reviews & Buying Guide",
    "5 Mistakes to Avoid with {kw}",
    // Questions & Curiosities
    "What is {kw}? A Comprehensive Overview",
    "Is {kw} Worth It? Pros, Cons & Verdict",
    "Why {kw} is Changing the Industry",
    // Direct & Transactional
    "Affordable {kw} Services & Solutions",
    "Expert {kw} Consulting | Book Today",
    "Get the Best Deals on {kw}"
  ];

  function getLengthColor(length) {
    if (length > 60) return 'var(--gdi-error)';       // Too long (Truncation risk)
    if (length >= 40) return 'var(--gdi-success)';    // Perfect length
    return 'var(--gdi-warning)';                      // Too short
  }

  function getLengthBg(length) {
    if (length > 60) return 'var(--gdi-error-light)';
    if (length >= 40) return 'var(--gdi-success-light)';
    return 'var(--gdi-warning-light)';
  }

  function renderTitles() {
    resultsContainer.innerHTML = '';
    const kw = kwInput.value.trim() || 'Keyword';
    const brand = brandInput.value.trim();
    
    // Capitalize Keyword for Title Case
    const titleCaseKw = kw.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());

    titleTemplates.forEach((template, index) => {
      let rawTitle = template.replace(/\{kw\}/g, titleCaseKw).replace(/\{year\}/g, currentYear);
      if (brand) {
        // Alternate between pipe and hyphen for brand appending
        rawTitle += index % 2 === 0 ? ` | ${brand}` : ` - ${brand}`;
      }

      const card = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)',
          border: `1px solid var(--gdi-border)`,
          borderRadius: window.DESIGN_TOKENS.radii.md,
          padding: '12px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          transition: 'all 0.2s'
        }
      });

      // Header row with character count
      const headerRow = GDI.createElement('div', {
        styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
      });

      const label = GDI.createElement('span', {
        styles: { fontSize: '12px', fontWeight: 'bold', color: 'var(--gdi-text-muted)', textTransform: 'uppercase' },
        text: `Idea #${index + 1}`
      });

      const counterBadge = GDI.createElement('span', {
        styles: {
          fontSize: '11px', fontWeight: 'bold',
          padding: '4px 8px', borderRadius: '12px',
          color: getLengthColor(rawTitle.length),
          background: getLengthBg(rawTitle.length),
          transition: 'all 0.2s'
        },
        text: `${rawTitle.length} / 60 chars`
      });

      headerRow.appendChild(label);
      headerRow.appendChild(counterBadge);
      card.appendChild(headerRow);

      // Input row (Editable)
      const inputRow = GDI.createElement('div', {
        styles: { display: 'flex', gap: '8px', alignItems: 'center', zIndex: '10', position: 'relative' }
      });

      const titleField = GDI.createElement('input', {
        attrs: { type: 'text', value: rawTitle },
        styles: {
          flex: '1', padding: '10px 12px',
          border: `1px solid var(--gdi-border)`,
          borderRadius: window.DESIGN_TOKENS.radii.sm,
          fontSize: '14px', color: 'var(--gdi-text-primary)',
          background: 'var(--gdi-surface-secondary)',
          outline: 'none', transition: 'border-color 0.2s'
        }
      });

      titleField.addEventListener('focus', () => titleField.style.borderColor = 'var(--gdi-primary)');
      titleField.addEventListener('blur', () => titleField.style.borderColor = 'var(--gdi-border)');
      
      // Live validation on typing
      titleField.addEventListener('input', () => {
        const len = titleField.value.length;
        counterBadge.textContent = `${len} / 60 chars`;
        counterBadge.style.color = getLengthColor(len);
        counterBadge.style.background = getLengthBg(len);
      });

      const copyBtn = GDI.createButton('Copy', () => {
        GDI.copyToClipboard(titleField.value).then(() => GDI.showNotification('✅ Title Copied!', 'success'));
      }, { variant: 'secondary', size: 'sm', fullWidth: false });

      inputRow.appendChild(titleField);
      inputRow.appendChild(copyBtn);
      card.appendChild(inputRow);

      resultsContainer.appendChild(card);
    });
  }

  // --- ACTIONS BAR ---
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0', flexWrap: 'wrap' } });

  btnRow.appendChild(GDI.createButton('🔄 Generate New Ideas', () => {
    renderTitles();
    // Visual shuffle effect
    resultsContainer.style.opacity = '0.5';
    setTimeout(() => resultsContainer.style.opacity = '1', 150);
  }, { variant: 'primary' }));

  btnRow.appendChild(GDI.createButton('📊 Export to CSV', () => {
    const inputs = resultsContainer.querySelectorAll('input[type="text"]');
    let csv = 'Generated Title,Length\n';
    inputs.forEach(input => {
      csv += `"${input.value.replace(/"/g, '""')}",${input.value.length}\n`;
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `seo-titles-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'secondary' }));

  content.appendChild(btnRow);

  // Initial render
  renderTitles();

  // Real-time updating
  kwInput.addEventListener('input', GDI.debounce(renderTitles, 400));
  brandInput.addEventListener('input', GDI.debounce(renderTitles, 400));

  GDI.createModal('SEO Title Generator', content, { width: '700px', maxWidth: '95vw' });
}

// ==================== TOOL: PUBLICATION DATE CHECKER (UPGRADED) ====================

function toolCheckPublicationDate() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });
  
  const url = window.location.href;
  const domain = window.location.hostname.replace('www.', '');
  
  // Check various date sources
  const dateSources = {
    articlePublished: document.querySelector('meta[property="article:published_time"]')?.getAttribute('content'),
    articleModified: document.querySelector('meta[property="article:modified_time"]')?.getAttribute('content'),
    ogUpdated: document.querySelector('meta[property="og:updated_time"]')?.getAttribute('content'),
    datePublished: document.querySelector('meta[name="datePublished"]')?.getAttribute('content'),
    dateModified: document.querySelector('meta[name="dateModified"]')?.getAttribute('content'),
    pubdate: document.querySelector('meta[name="pubdate"]')?.getAttribute('content'),
    schemaDatePublished: null,
    schemaDateModified: null,
    visibleDate: null,
    urlDate: null,
  };
  
  // Check schema.org dates (Deep Search)
  const schemas = document.querySelectorAll('script[type="application/ld+json"]');
  schemas.forEach(schema => {
    try {
      const data = JSON.parse(schema.textContent);
      
      // Helper to deeply search for dates in complex nested schema (like Yoast/RankMath)
      const findDate = (obj, key) => {
        if (!obj) return null;
        if (obj[key]) return obj[key];
        if (Array.isArray(obj)) {
           for(let item of obj) {
               const found = findDate(item, key);
               if (found) return found;
           }
        } else if (typeof obj === 'object') {
           for(let k in obj) {
               const found = findDate(obj[k], key);
               if(found) return found;
           }
        }
        return null;
      };
      
      const pub = findDate(data, 'datePublished');
      const mod = findDate(data, 'dateModified');
      
      if (pub) dateSources.schemaDatePublished = pub;
      if (mod) dateSources.schemaDateModified = mod;
    } catch (e) {}
  });
  
  // Check for visible dates
  const dateSelectors = [
    'time[datetime]', '[class*="date"]', '[class*="published"]',
    '[class*="posted"]', '[class*="updated"]', '.post-date',
    '.entry-date', '.article-date', '.byline time', '.meta time',
  ];
  
  dateSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      const datetime = el.getAttribute('datetime');
      const text = el.textContent.trim();
      if (datetime) dateSources.visibleDate = datetime;
      else if (text && text.match(/\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}/)) {
        dateSources.visibleDate = text;
      }
    });
  });
  
  // Check URL for date patterns
  const urlDatePatterns = [
    /\/(\d{4})\/(\d{2})\/(\d{2})\//,
    /\/(\d{4})\/(\d{2})\//,
    /(\d{4})[\/\-](\d{2})[\/\-](\d{2})/,
  ];
  
  urlDatePatterns.forEach(pattern => {
    const match = url.match(pattern);
    if (match) {
      if (match.length >= 4) {
        dateSources.urlDate = `${match[1]}-${match[2]}-${match[3]}`;
      } else if (match.length >= 3) {
        dateSources.urlDate = `${match[1]}-${match[2]}-01`;
      }
    }
  });
  
  // Analyze freshness
  const today = new Date();
  let latestDate = null;
  let oldestDate = null;
  let ageInDays = null;
  let freshness = 'Unknown';
  
  const allDates = [
    dateSources.articleModified,
    dateSources.articlePublished,
    dateSources.schemaDateModified,
    dateSources.schemaDatePublished,
    dateSources.dateModified,
    dateSources.datePublished,
    dateSources.ogUpdated,
    dateSources.visibleDate,
    dateSources.urlDate,
  ].filter(Boolean).map(d => {
     const parsed = new Date(d);
     return isNaN(parsed.getTime()) ? null : parsed;
  }).filter(Boolean);
  
  if (allDates.length > 0) {
    latestDate = new Date(Math.max(...allDates));
    oldestDate = new Date(Math.min(...allDates));
    const diffTime = Math.abs(today - latestDate);
    ageInDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (ageInDays < 7) freshness = '🟢 Fresh (Last 7 days)';
    else if (ageInDays < 30) freshness = '🟡 Recent (Last 30 days)';
    else if (ageInDays < 90) freshness = '🟠 Somewhat Fresh';
    else if (ageInDays < 365) freshness = '🔴 Stale (Over 90 days)';
    else freshness = '⚫ Very Stale (Over 1 year)';
  }
  
  const headerWrap = GDI.createElement('div', { styles: { flexShrink: '0' } });
  headerWrap.appendChild(GDI.createToolHeader(
    '📅 Publication Date Checker',
    'Analyze content freshness, original publication, and modification dates'
  ));
  content.appendChild(headerWrap);
  
  // Freshness indicator (Using var colors to avoid dark mode issues)
  const freshnessColor = ageInDays !== null ? 
    (ageInDays < 30 ? 'var(--gdi-success)' : ageInDays < 90 ? 'var(--gdi-warning)' : 'var(--gdi-error)') 
    : 'var(--gdi-text-muted)';
  const freshnessBg = ageInDays !== null ? 
    (ageInDays < 30 ? 'var(--gdi-success-light)' : ageInDays < 90 ? 'var(--gdi-warning-light)' : 'var(--gdi-error-light)') 
    : 'var(--gdi-surface-secondary)';
  
  const topPanel = GDI.createElement('div', {
    styles: { display: 'flex', gap: '16px', marginBottom: '20px', flexShrink: '0', flexWrap: 'wrap' }
  });

  const freshnessCard = GDI.createElement('div', {
    styles: {
      flex: '1', minWidth: '250px', textAlign: 'center', padding: '24px',
      background: freshnessBg, borderRadius: window.DESIGN_TOKENS.radii.lg,
      border: `1px solid ${freshnessColor}`
    },
    children: [
      GDI.createElement('div', {
        styles: { fontSize: '24px', fontWeight: '800', color: freshnessColor, marginBottom: '8px' },
        text: freshness,
      }),
      latestDate ? GDI.createElement('div', {
        styles: { fontSize: '14px', color: 'var(--gdi-text-primary)', fontWeight: 'bold' },
        text: `Latest Detected: ${latestDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`,
      }) : null,
      ageInDays !== null ? GDI.createElement('div', {
        styles: { fontSize: '12px', color: 'var(--gdi-text-secondary)', marginTop: '6px' },
        text: `${ageInDays} days ago`,
      }) : GDI.createElement('div', {
        styles: { fontSize: '13px', color: 'var(--gdi-text-secondary)' },
        text: 'No valid dates found on this page.',
      }),
    ].filter(Boolean),
  });

  topPanel.appendChild(freshnessCard);

  // If we have an oldest and newest that differ significantly, show an updates card
  if (latestDate && oldestDate && (latestDate.getTime() !== oldestDate.getTime())) {
     const diffDays = Math.ceil(Math.abs(latestDate - oldestDate) / (1000 * 60 * 60 * 24));
     if (diffDays > 1) {
         const updateCard = GDI.createElement('div', {
            styles: {
              flex: '1', minWidth: '200px', textAlign: 'center', padding: '24px',
              background: 'var(--gdi-surface)', borderRadius: window.DESIGN_TOKENS.radii.lg,
              border: `1px solid var(--gdi-border)`
            },
            children: [
              GDI.createElement('div', {
                styles: { fontSize: '14px', fontWeight: '800', color: 'var(--gdi-text-muted)', textTransform: 'uppercase', marginBottom: '8px' },
                text: '🔄 Content Updates',
              }),
              GDI.createElement('div', {
                styles: { fontSize: '16px', color: 'var(--gdi-text-primary)', fontWeight: 'bold' },
                text: `Original: ${oldestDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}`,
              }),
              GDI.createElement('div', {
                styles: { fontSize: '12px', color: 'var(--gdi-primary)', marginTop: '6px', fontWeight: '600' },
                text: `Content was updated ${diffDays} days after publication.`,
              })
            ]
         });
         topPanel.appendChild(updateCard);
     }
  }

  content.appendChild(topPanel);
  
  // Date sources table wrapper
  const sourcesWrap = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '8px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  sourcesWrap.appendChild(GDI.createElement('div', {
      styles: { fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--gdi-text-muted)', marginBottom: '4px' },
      text: '📋 Data Sources Breakdown'
  }));
  
  Object.entries(dateSources).forEach(([key, value]) => {
    const cleanKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
    
    let dateValStr = value || 'Not found';
    let parsedVal = '';
    if (value) {
        const tempDate = new Date(value);
        if (!isNaN(tempDate.getTime())) {
            parsedVal = ` (${tempDate.toLocaleDateString()})`;
        }
    }

    sourcesWrap.appendChild(GDI.createElement('div', {
      styles: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '12px 16px', background: 'var(--gdi-surface)',
        border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.md,
        transition: 'all 0.2s'
      },
      children: [
        GDI.createElement('span', {
          styles: { fontSize: '13px', fontWeight: '600', color: 'var(--gdi-text-primary)' },
          text: cleanKey,
        }),
        GDI.createElement('span', {
          styles: {
            fontSize: '12px',
            color: value ? 'var(--gdi-success)' : 'var(--gdi-text-muted)',
            fontWeight: value ? 'bold' : 'normal',
            background: value ? 'var(--gdi-success-light)' : 'transparent',
            padding: value ? '4px 8px' : '0',
            borderRadius: '6px'
          },
          text: dateValStr + parsedVal,
        }),
      ],
    }));
  });
  
  content.appendChild(sourcesWrap);
  
  // Buttons
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0', flexWrap: 'wrap' } });
  
  btnRow.appendChild(GDI.createButton('🔍 Google Cache', () => {
    window.open(`https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(url)}`, '_blank');
  }, { variant: 'secondary' }));

  btnRow.appendChild(GDI.createButton('🕰️ Wayback Machine', () => {
    window.open(`https://web.archive.org/web/*/${url}`, '_blank');
  }, { variant: 'secondary' }));

  btnRow.appendChild(GDI.createButton('📋 Copy Report', () => {
    let rep = `Publication Date Report for ${domain}\nURL: ${url}\nFreshness: ${freshness}\nLatest Date: ${latestDate ? latestDate.toISOString() : 'Unknown'}\n\nSources:\n`;
    Object.entries(dateSources).forEach(([k, v]) => {
       if (v) rep += `- ${k}: ${v}\n`;
    });
    GDI.copyToClipboard(rep).then(() => GDI.showNotification('✅ Copied!', 'success'));
  }, { variant: 'primary' }));
  
  content.appendChild(btnRow);
  
  const { close } = GDI.createModal('Publication Date Checker', content, { width: '650px', maxWidth: '95vw' });
}

// ==================== TOOL: MOBILE USABILITY TEST ====================

function toolTestMobileUsability() {
  const content = GDI.createElement('div');
  
  const url = window.location.href;
  const viewport = document.querySelector('meta[name="viewport"]')?.getAttribute('content') || '';
  const fontSize = window.getComputedStyle(document.body).fontSize;
  const buttons = document.querySelectorAll('button, a, [role="button"], .btn');
  const images = document.querySelectorAll('img');
  
  let smallTapTargets = 0;
  let closeTapTargets = 0;
  
  buttons.forEach(btn => {
    const rect = btn.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) smallTapTargets++;
  });
  
  for (let i = 0; i < buttons.length - 1; i++) {
    const rect1 = buttons[i].getBoundingClientRect();
    const rect2 = buttons[i + 1]?.getBoundingClientRect();
    if (rect2) {
      const distance = Math.sqrt(Math.pow(rect1.x - rect2.x, 2) + Math.pow(rect1.y - rect2.y, 2));
      if (distance < 32) closeTapTargets++;
    }
  }
  
  let imagesWithoutDimensions = 0;
  images.forEach(img => {
    if (!img.width || !img.height) imagesWithoutDimensions++;
  });
  
  const bodyFontSize = parseFloat(fontSize);
  const isFontReadable = bodyFontSize >= 16;
  const hasViewport = viewport.length > 0;
  const isViewportCorrect = viewport.includes('width=device-width') && viewport.includes('initial-scale=1');
  const hasHorizontalScroll = document.documentElement.scrollWidth > window.innerWidth;
  
  let score = 100;
  if (!hasViewport) score -= 20;
  if (!isViewportCorrect) score -= 10;
  if (!isFontReadable) score -= 10;
  if (smallTapTargets > 0) score -= Math.min(20, smallTapTargets * 2);
  if (closeTapTargets > 0) score -= 10;
  if (hasHorizontalScroll) score -= 15;
  if (imagesWithoutDimensions > 0) score -= Math.min(15, imagesWithoutDimensions * 3);
  
  score = Math.max(0, score);
  
  const getScoreGrade = (s) => {
    if (s >= 90) return 'Excellent';
    if (s >= 70) return 'Good';
    if (s >= 50) return 'Fair';
    return 'Poor';
  };
  
  content.appendChild(GDI.createToolHeader(
    '📱 Mobile Usability Test',
    `Score: ${score}/100 - ${getScoreGrade(score)}`
  ));
  
  // Score ring
  const scoreRow = GDI.createElement('div', {
    styles: { display: 'flex', justifyContent: 'center', marginBottom: '20px' },
  });
  scoreRow.appendChild(GDI.createScoreRing(score, 100));
  content.appendChild(scoreRow);
  
  // Stats
  content.appendChild(createStatGrid([
    { label: 'Viewport', value: hasViewport ? '✅' : '❌', icon: '📱', color: hasViewport ? window.DESIGN_TOKENS.colors.success : window.DESIGN_TOKENS.colors.error },
    { label: 'Font Size', value: `${bodyFontSize}px`, icon: '🔤', color: isFontReadable ? window.DESIGN_TOKENS.colors.success : window.DESIGN_TOKENS.colors.warning },
    { label: 'Small Taps', value: smallTapTargets, icon: '👆', color: smallTapTargets === 0 ? window.DESIGN_TOKENS.colors.success : window.DESIGN_TOKENS.colors.error },
    { label: 'H-Scroll', value: hasHorizontalScroll ? '❌' : '✅', icon: '↔️', color: !hasHorizontalScroll ? window.DESIGN_TOKENS.colors.success : window.DESIGN_TOKENS.colors.error },
  ]));
  
  // Priority fixes
  const fixes = [];
  if (!hasViewport) fixes.push('Add viewport meta tag');
  if (!isViewportCorrect) fixes.push('Fix viewport configuration');
  if (!isFontReadable) fixes.push('Increase body font size to at least 16px');
  if (smallTapTargets > 0) fixes.push(`Increase size of ${smallTapTargets} tap targets to 44×44px`);
  if (closeTapTargets > 0) fixes.push('Add more spacing between tap targets');
  if (hasHorizontalScroll) fixes.push('Fix horizontal scrolling issue');
  if (imagesWithoutDimensions > 0) fixes.push('Add width/height to images to prevent layout shift');
  
  if (fixes.length > 0) {
    content.appendChild(GDI.createSection('⚠️ Priority Fixes', [
      GDI.createElement('ul', {
        styles: { margin: '0', paddingLeft: '20px', fontSize: DT.typography.sizes.base, color: 'var(--gdi-text-secondary)', lineHeight: '1.8' },
        html: fixes.map(f => `<li>${f}</li>`).join(''),
      }),
    ]));
  } else {
    content.appendChild(GDI.createSection('', [
      GDI.createElement('div', {
        styles: { padding: '20px', background: window.DESIGN_TOKENS.colors.successLight, borderRadius: window.DESIGN_TOKENS.radii.md, textAlign: 'center', color: '#166534', fontWeight: DT.typography.weights.semibold },
        text: '✅ No mobile usability issues detected! Great job!',
      }),
    ]));
  }
  
  content.appendChild(GDI.createButton('🔍 Google Mobile-Friendly Test', () => {
    window.open(`https://search.google.com/test/mobile-friendly?url=${encodeURIComponent(url)}`, '_blank');
  }, { variant: 'primary' }));
  
  const { close } = GDI.createModal('Mobile Usability Test', content, { width: '600px' });
}

// ==================== TOOL: AI META TAG GENERATOR (AI UPGRADED) ====================

function toolGenerateAIMeta() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  // ─── DATA EXTRACTION ───
  const pageTitle = document.title || '';
  const h1 = document.querySelector('h1')?.textContent?.trim() || pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]')?.content || '';
  const bodyText = document.body?.innerText?.substring(0, 3000) || '';

  content.appendChild(GDI.createToolHeader(
    '🤖 AI Meta Tag Generator',
    'AI-optimized Title and Description suggestions based on live page context',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // --- ACTIONS BAR (TOP) ---
  const aiBtnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginBottom: '20px', flexShrink: '0' } });
  
const generateAiBtn = GDI.createButton('🪄 Generate AI Meta Tags (Gemini)', () => {
    generateAiBtn.textContent = '⏳ Analyzing Page Content...';
    generateAiBtn.disabled = true;

    const prompt = `Act as an Expert SEO Copywriter. Analyze this webpage content and generate 3 highly clickable Meta Titles (under 60 chars) and 3 Meta Descriptions (under 155 chars) designed to maximize CTR in Google Search.
    Page H1: ${h1}. 
    Page Content: ${bodyText}.
    Return ONLY a valid JSON object in this exact format:
    {"titles": ["title 1", "title 2", "title 3"], "descriptions": ["desc 1", "desc 2", "desc 3"]}
    DO NOT use double quotes inside the string values. No markdown, no backticks.`;

    // INCREASED maxTokens to 2500 to prevent cut-offs
    chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 2500 }, (response) => {
      generateAiBtn.textContent = '🪄 Regenerate Meta Tags';
      generateAiBtn.disabled = false;

      if (chrome.runtime.lastError || !response || !response.success) {
        GDI.showNotification(response?.error || '❌ Failed to generate meta tags.', 'error');
        return;
      }

      try {
        let cleanText = response.text.replace(/```json/gi, '').replace(/```/g, '').trim();
        let data = { titles: [], descriptions: [] };
        
        try {
            // Try to parse perfectly formatted JSON
            data = JSON.parse(cleanText);
        } catch(e) {
            // FAILSAFE: If it was cut off or broken, rip the strings out manually using RegEx
            const allStrings = [...cleanText.matchAll(/"([^"\\]*(?:\\.[^"\\]*)*)"/g)]
                .map(m => m[1])
                .filter(s => s.length > 10 && s !== "titles" && s !== "descriptions"); // Ignore short UI words
            
            // Auto-sort the ripped strings: Short ones are titles, long ones are descriptions
            data.titles = allStrings.filter(s => s.length <= 80).slice(0, 3);
            data.descriptions = allStrings.filter(s => s.length > 80).slice(0, 3);
            
            if (data.titles.length === 0 && data.descriptions.length === 0) {
                 throw new Error("Could not salvage any strings");
            }
        }
        
        renderSuggestions(data.titles || [], data.descriptions || []);
        GDI.showNotification('✅ Meta Tags Generated!', 'success');
      } catch (e) {
        console.error("Gemini Parse Error:", response.text);
        GDI.showNotification('❌ Gemini returned an invalid format.', 'error');
      }
    });
  }, { variant: 'primary', size: 'lg' });

  aiBtnRow.appendChild(generateAiBtn);
  content.appendChild(aiBtnRow);

  // --- CURRENT META SECTION ---
  const currentSection = GDI.createSection('📊 Current Meta Tags', [
    GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } }),
  ]);

  const metaItems = [
    { label: 'Current Title Tag', value: pageTitle, optimal: [50,60] },
    { label: 'Current Meta Description', value: metaDesc, optimal: [150,160] }
  ];

  metaItems.forEach(item => {
    const len = item.value.length;
    const statusColor = !item.value ? window.DESIGN_TOKENS.colors.error :
      len >= item.optimal[0] && len <= item.optimal[1] ? window.DESIGN_TOKENS.colors.success : window.DESIGN_TOKENS.colors.warning;
    
    currentSection.querySelector('div').appendChild(
      GDI.createElement('div', {
        styles: { padding: '14px', background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.md },
        children: [
          GDI.createElement('div', {
            styles: { display: 'flex', justifyContent: 'space-between', marginBottom: '6px', alignItems: 'center' },
            children: [
              GDI.createElement('span', { styles: { fontWeight: '600', fontSize: '13px', color: 'var(--gdi-text-primary)' }, text: item.label }),
              GDI.createElement('span', { 
                styles: { fontSize: '11px', color: statusColor, fontWeight: '700', padding: '2px 8px', borderRadius: '4px', background: `${statusColor}15` },
                text: `${len} chars${!item.value ? ' — Missing' : len < item.optimal[0] ? ' — Too short' : len > item.optimal[1] ? ' — Too long' : ' — Optimal'}`
              }),
            ],
          }),
          GDI.createElement('div', {
            styles: { fontSize: '13px', color: item.value ? 'var(--gdi-text-secondary)' : window.DESIGN_TOKENS.colors.error, lineHeight: '1.5', fontStyle: item.value ? 'normal' : 'italic' },
            text: item.value || 'Not set',
          }),
        ],
      })
    );
  });
  content.appendChild(currentSection);

  // --- SUGGESTIONS WRAPPER ---
  const suggestionsWrap = GDI.createElement('div', { 
    styles: { flex: '1', overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '16px' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(suggestionsWrap);

  // Function to render the AI outputs into cards
  function renderSuggestions(titles, descriptions) {
    suggestionsWrap.innerHTML = '';

    // Titles
    if (titles.length > 0) {
      const titleSection = GDI.createSection('📝 AI Title Suggestions', [
        GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '10px' } }),
      ]);
      
      titles.forEach((text, i) => {
        const card = GDI.createElement('div', {
          styles: {
            padding: '14px 16px', background: i === 0 ? `var(--gdi-success-light)` : 'var(--gdi-surface)',
            border: `1px solid ${i === 0 ? 'var(--gdi-success)' : 'var(--gdi-border)'}`,
            borderRadius: window.DESIGN_TOKENS.radii.md, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }
        });

        const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' } });
        
        info.appendChild(GDI.createElement('div', {
          styles: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' },
          children: [
            i === 0 ? GDI.createBadge('🏆 Best Pick', 'success') : null,
            GDI.createElement('span', {
              styles: { fontSize: '11px', fontWeight: '700', color: text.length > 60 ? 'var(--gdi-error)' : 'var(--gdi-success)' },
              text: `${text.length} chars`
            }),
          ].filter(Boolean),
        }));

        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '14px', color: 'var(--gdi-text-primary)', fontWeight: 'bold' },
          text: text,
        }));

        const copyBtn = GDI.createButton('Copy', () => { GDI.copyToClipboard(text).then(() => GDI.showNotification('✅ Title copied!', 'success')); }, { variant: i === 0 ? 'primary' : 'secondary', fullWidth: false, size: 'sm' });

        card.appendChild(info); card.appendChild(copyBtn);
        titleSection.querySelector('div').appendChild(card);
      });
      suggestionsWrap.appendChild(titleSection);
    }

    // Descriptions
    if (descriptions.length > 0) {
      const descSection = GDI.createSection('📄 AI Meta Descriptions', [
        GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '10px' } }),
      ]);
      
      descriptions.forEach((text, i) => {
        const card = GDI.createElement('div', {
          styles: {
            padding: '14px 16px', background: i === 0 ? `var(--gdi-info-light)` : 'var(--gdi-surface)',
            border: `1px solid ${i === 0 ? 'var(--gdi-info)' : 'var(--gdi-border)'}`,
            borderRadius: window.DESIGN_TOKENS.radii.md, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }
        });

        const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' } });
        
        info.appendChild(GDI.createElement('div', {
          styles: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' },
          children: [
            i === 0 ? GDI.createBadge('🏆 Best Pick', 'info') : null,
            GDI.createElement('span', {
              styles: { fontSize: '11px', fontWeight: '700', color: text.length > 160 ? 'var(--gdi-error)' : 'var(--gdi-success)' },
              text: `${text.length} chars`
            }),
          ].filter(Boolean),
        }));

        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '13px', color: 'var(--gdi-text-secondary)', lineHeight: '1.5' },
          text: text,
        }));

        const copyBtn = GDI.createButton('Copy', () => { GDI.copyToClipboard(text).then(() => GDI.showNotification('✅ Description copied!', 'success')); }, { variant: i === 0 ? 'primary' : 'secondary', fullWidth: false, size: 'sm' });

        card.appendChild(info); card.appendChild(copyBtn);
        descSection.querySelector('div').appendChild(card);
      });
      suggestionsWrap.appendChild(descSection);
    }
  }

  GDI.createModal('AI Meta Tag Generator', content, { width: '800px' });
}

// ==================== TOOL: AI ALT TEXT GENERATOR (AI UPGRADED) ====================

function toolGenerateAltText() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '🖼️ AI Alt Text Generator',
    'Analyze, generate, and inject SEO-optimized alt attributes using Gemini AI',
    'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)'
  ));

  const { wrapper: kwWrapper, input: kwInput } = GDI.createInputField({
    label: '🎯 Target Keyword (Optional)',
    id: 'alt-keyword',
    placeholder: 'e.g., seo tools'
  });
  content.appendChild(GDI.createSection('⚙️ Optimization Settings', [kwWrapper]));

  const imageData = [];
  let needsAlt = [], hasAlt = [], decorative = [];
  let activeFilter = 'all';

  const statsContainer = GDI.createElement('div', { styles: { flexShrink: '0' } });
  content.appendChild(statsContainer);

  const tabsContainer = GDI.createElement('div', {
    styles: { display: 'flex', gap: '4px', marginBottom: '16px', flexWrap: 'wrap', flexShrink: '0' }
  });
  content.appendChild(tabsContainer);

  const listContainer = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '12px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(listContainer);

  const bulkRow = GDI.createElement('div', {
    styles: { display: 'none', gap: '10px', marginTop: '16px', paddingTop: '16px', borderTop: `1px solid var(--gdi-border)`, flexShrink: '0' }
  });
  content.appendChild(bulkRow);

  function analyzeImages() {
    imageData.length = 0;
    const allImages = Array.from(document.querySelectorAll('img, [role="img"], svg'));

    allImages.forEach((el, index) => {
      let src = '', width = 0, height = 0, tagName = el.tagName.toLowerCase();
      let existingAlt = '', isDecorative = false, isSVG = false;
      
      if (tagName === 'img') {
        src = el.currentSrc || el.src || el.getAttribute('data-src') || el.getAttribute('data-lazy-src') || '';
        width = el.naturalWidth || el.width || el.clientWidth || 0;
        height = el.naturalHeight || el.height || el.clientHeight || 0;
        existingAlt = el.getAttribute('alt') || '';
        isDecorative = el.getAttribute('role') === 'presentation' || el.getAttribute('aria-hidden') === 'true';
        
        if (width > 0 && width < 15 && height > 0 && height < 15) return; // Skip tracking pixels
      } else if (tagName === 'svg') {
        src = 'SVG inline';
        isSVG = true;
        existingAlt = el.querySelector('title')?.textContent || el.getAttribute('aria-label') || '';
      }

      const filename = src ? src.split('/').pop()?.split('?')[0]?.split('#')[0] || `image-${index+1}` : `element-${index+1}`;
      
      const parent = el.closest('figure, article, section, div, a, picture');
      const figcaption = el.closest('figure')?.querySelector('figcaption')?.textContent?.trim() || '';
      const contextText = (parent?.textContent?.trim() || '').substring(0, 150);

      // Default placeholder text before AI processing
      let suggestion = existingAlt || figcaption || `Image related to ${document.title.split('-')[0].trim()}`;
      let confidence = existingAlt ? 95 : 30;
      let source = existingAlt ? 'Existing alt' : 'Heuristic Guess';
      
      if (isDecorative) {
        suggestion = '[Decorative image — no alt needed]';
        confidence = 100;
        source = 'Decorative';
      }

      const isMissingAlt = !existingAlt || existingAlt.length < 5 || existingAlt.match(/^(image|picture|photo|img|pic)\s*\d*$/i);

      imageData.push({
        index: index + 1,
        element: el,
        src,
        filename,
        width,
        height,
        existingAlt,
        suggestion,
        context: figcaption || contextText || filename,
        confidence: Math.min(100, confidence),
        source,
        needsAlt: !isDecorative && isMissingAlt,
        isDecorative,
        isSVG
      });
    });

    needsAlt = imageData.filter(i => i.needsAlt);
    hasAlt = imageData.filter(i => !i.needsAlt && !i.isDecorative);
    decorative = imageData.filter(i => i.isDecorative);

    updateUI();
  }

  function updateUI() {
    statsContainer.innerHTML = '';
    statsContainer.appendChild(createStatGrid([
      { label: 'Total Images', value: imageData.length.toString(), icon: '🖼️', color: 'var(--gdi-primary)' },
      { label: 'Need Alt Text', value: needsAlt.length.toString(), icon: '⚠️', color: 'var(--gdi-warning)' },
      { label: 'Have Alt Text', value: hasAlt.length.toString(), icon: '✅', color: 'var(--gdi-success)' }
    ]));

    tabsContainer.innerHTML = '';
    const filters = [
      { key: 'all', label: `All (${imageData.length})` },
      { key: 'needs', label: `Needs Alt (${needsAlt.length})` },
      { key: 'has', label: `Has Alt (${hasAlt.length})` }
    ];

    filters.forEach(f => {
      const btn = GDI.createElement('button', {
        styles: {
          padding: '8px 16px', borderRadius: window.DESIGN_TOKENS.radii.md, border: 'none',
          fontSize: '13px', fontWeight: '600', cursor: 'pointer',
          background: activeFilter === f.key ? 'var(--gdi-primary)' : 'var(--gdi-surface)',
          color: activeFilter === f.key ? '#fff' : 'var(--gdi-text-secondary)',
          border: `1px solid var(--gdi-border)`, transition: 'all 0.2s'
        },
        text: f.label
      });
      btn.addEventListener('click', () => { activeFilter = f.key; updateUI(); });
      tabsContainer.appendChild(btn);
    });

    renderImageList();

    if (needsAlt.length > 0) {
      bulkRow.style.display = 'flex';
      bulkRow.innerHTML = ''; 
      
      const aiBulkBtn = GDI.createButton(`🪄 AI Generate Alts (${needsAlt.length})`, () => {
        aiBulkBtn.textContent = '⏳ Thinking...';
        aiBulkBtn.disabled = true;

        const targetKw = kwInput.value.trim() || document.title.split('-')[0].trim();
        // Send a mapped array of what the image is near
        const contexts = needsAlt.map(i => ({ file: i.filename, text_near_image: i.context }));
        
        const prompt = `Act as an SEO Accessibility expert. Write a concise, descriptive, and SEO-friendly alt text for each image based on its filename and surrounding text context. 
        Try to naturally include the keyword "${targetKw}" if relevant.
        Return ONLY a valid JSON array of strings in the exact same order. No markdown, no backticks.
        Data: ${JSON.stringify(contexts)}`;

        chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 2500 }, (response) => {
          aiBulkBtn.textContent = `🪄 AI Generate Alts (${needsAlt.length})`;
          aiBulkBtn.disabled = false;

          if (chrome.runtime.lastError || !response || !response.success) {
            GDI.showNotification('❌ Failed to generate alt text.', 'error');
            return;
          }

          try {
            let cleanText = response.text.replace(/```json/gi, '').replace(/```/g, '').trim();
            if (!cleanText.endsWith(']')) cleanText += '"]'; // failsafe
            
            const generatedAlts = JSON.parse(cleanText);
            
            if (Array.isArray(generatedAlts)) {
              needsAlt.forEach((item, i) => {
                if (generatedAlts[i]) {
                  item.suggestion = generatedAlts[i];
                  item.confidence = 99;
                  item.source = '✨ Gemini AI';
                }
              });
              renderImageList(); // Re-render with new suggestions
              GDI.showNotification(`✅ Generated ${generatedAlts.length} Alt Texts!`, 'success');
            }
          } catch (e) {
            console.error(e);
            GDI.showNotification('❌ Gemini returned an invalid format.', 'error');
          }
        });
      }, { variant: 'primary', fullWidth: true });

      bulkRow.appendChild(aiBulkBtn);

      bulkRow.appendChild(GDI.createButton(`Inject All Suggestions`, () => {
        let applied = 0;
        needsAlt.forEach(item => {
          if (item.element && !item.isDecorative) {
            item.element.setAttribute('alt', item.suggestion);
            item.existingAlt = item.suggestion;
            item.needsAlt = false;
            applied++;
          }
        });
        GDI.showNotification(`✅ Applied alt text to ${applied} images`, 'success');
        analyzeImages(); // Re-eval
      }, { variant: 'success', fullWidth: true }));
    } else {
      bulkRow.style.display = 'none';
    }
  }

  function renderImageList() {
    listContainer.innerHTML = '';
    let filtered = imageData;
    if (activeFilter === 'needs') filtered = needsAlt;
    else if (activeFilter === 'has') filtered = hasAlt;
    else if (activeFilter === 'decorative') filtered = decorative;

    filtered.forEach(item => {
      const statusColor = item.needsAlt ? 'var(--gdi-warning)' : item.isDecorative ? 'var(--gdi-info)' : 'var(--gdi-success)';
      const card = GDI.createElement('div', {
        styles: { padding: '14px', background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.md, borderLeft: `4px solid ${statusColor}`, marginBottom: '12px' }
      });

      const header = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', gap: '12px' } });

      const thumbWrap = GDI.createElement('div', {
        styles: { width: '60px', height: '60px', borderRadius: window.DESIGN_TOKENS.radii.sm, background: 'var(--gdi-surface-tertiary)', overflow: 'hidden', flexShrink: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }
      });

      if (item.src && item.src.startsWith('http')) {
        const thumb = GDI.createElement('img', { attrs: { src: item.src, loading: 'lazy' }, styles: { width: '100%', height: '100%', objectFit: 'cover' } });
        thumb.onerror = () => { thumbWrap.innerHTML = '<span style="font-size:20px;opacity:0.4">🖼️</span>'; };
        thumbWrap.appendChild(thumb);
      } else {
        thumbWrap.innerHTML = '<span style="font-size:20px;opacity:0.4">🖼️</span>';
      }
      header.appendChild(thumbWrap);

      const meta = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' } });
      const confColor = item.confidence > 80 ? 'success' : item.confidence > 50 ? 'warning' : 'error';
      
      meta.appendChild(GDI.createElement('div', {
        styles: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' },
        children: [
          GDI.createElement('span', { styles: { fontSize: '12px', fontWeight: '700', color: 'var(--gdi-text-primary)' }, text: `Image #${item.index}` }),
          GDI.createBadge(item.source, confColor)
        ]
      }));

      meta.appendChild(GDI.createElement('div', {
        styles: { fontSize: '11px', color: 'var(--gdi-text-muted)', fontFamily: 'var(--gdi-font-mono)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
        text: item.filename
      }));
      header.appendChild(meta);
      card.appendChild(header);

      if (!item.isDecorative) {
        const inputWrap = GDI.createElement('div', { styles: { marginBottom: '10px' } });
        const input = GDI.createElement('input', {
          attrs: { type: 'text', value: item.suggestion, placeholder: 'Enter alt text...' },
          styles: { width: '100%', padding: '10px 12px', border: `1.5px solid ${item.needsAlt ? 'var(--gdi-warning)' : 'var(--gdi-border)'}`, borderRadius: window.DESIGN_TOKENS.radii.md, fontSize: '13px', color: 'var(--gdi-text-primary)', background: 'var(--gdi-surface)', outline: 'none', boxSizing: 'border-box' }
        });
        
        input.addEventListener('input', () => { item.suggestion = input.value; });
        inputWrap.appendChild(input);
        card.appendChild(inputWrap);

        const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' } });
        btnRow.appendChild(GDI.createButton('✅ Apply', () => {
          if (input.value.trim()) {
            item.element.setAttribute('alt', input.value.trim());
            item.existingAlt = input.value.trim();
            item.needsAlt = false;
            GDI.showNotification(`✅ Alt text applied to image #${item.index}`, 'success');
            analyzeImages();
          }
        }, { variant: 'primary', fullWidth: true, size: 'sm' }));

        card.appendChild(btnRow);
      }

      listContainer.appendChild(card);
    });
  }

  kwInput.addEventListener('input', GDI.debounce(analyzeImages, 400));
  analyzeImages();

  GDI.createModal('AI Alt Text Generator', content, { width: '750px', maxWidth: '95vw' });
}

// ==================== TOOL: AI TOPIC GENERATOR ====================

function toolGenerateAITopics() {
  const content = GDI.createElement('div');

  // ─── CONTENT ANALYSIS ───
  const pageTitle = document.title || '';
  const h1 = document.querySelector('h1')?.textContent?.trim() || pageTitle;
  const h2s = Array.from(document.querySelectorAll('h2')).map(h => h.textContent.trim()).slice(0, 10);
  const bodyText = document.body?.innerText?.substring(0, 8000) || '';
  const url = window.location.href;
  const domain = window.location.hostname.replace(/^www\./, '');
  const year = new Date().getFullYear();

  // Advanced keyword extraction
  const stopWords = new Set(['the','and','for','with','that','this','from','have','are','was','were','been','have','has','had','will','would','could','should','may','might','must','shall','can','need','dare','ought','used','to','of','in','on','at','by','as','is','it','be','or','an','a','if','up','out','do','does','did','done','get','got','go','went','gone','see','saw','seen','know','knew','known','take','took','taken','come','came','make','made','say','said','tell','told','think','thought','look','looked','use','used','find','found','give','gave','given','work','worked','call','called','try','tried','ask','asked','need','needed','feel','felt','become','became','leave','left','put','mean','meant','keep','kept','let','begin','began','seem','seemed','help','helped','show','showed','hear','heard','play','played','run','ran','move','moved','live','lived','believe','believed','bring','brought','happen','happened','write','wrote','written','provide','provided','sit','sat','stand','stood','lose','lost','pay','paid','meet','met','include','included','continue','continued','set','learn','learned','learnt','change','changed','lead','led','understand','understood','watch','watched','follow','followed','stop','stopped','create','created','speak','spoke','spoken','read','allow','allowed','add','added','spend','spent','grow','grew','grown','open','opened','walk','walked','win','won','offer','offered','remember','remembered','love','loved','consider','considered','appear','appeared','buy','bought','wait','waited','serve','served','die','died','send','sent','expect','expected','build','built','stay','stayed','fall','fell','fallen','cut','reach','reached','kill','killed','remain','remained','suggest','suggested','raise','raised','pass','passed','sell','sold','require','required','report','reported','decide','decided','pull','pulled']);
  
  const words = bodyText.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
  const bigrams = [];
  const trigrams = [];
  for (let i = 0; i < words.length - 1; i++) {
    bigrams.push(`${words[i]} ${words[i+1]}`);
    if (i < words.length - 2) trigrams.push(`${words[i]} ${words[i+1]} ${words[i+2]}`);
  }

  const freq = {};
  words.forEach(w => { if (!stopWords.has(w)) freq[w] = (freq[w]||0)+1; });
  bigrams.forEach(b => { 
    const parts = b.split(' ');
    if (!parts.some(p => stopWords.has(p))) freq[b] = (freq[b]||0)+3; 
  });
  trigrams.forEach(t => {
    const parts = t.split(' ');
    if (!parts.some(p => stopWords.has(p))) freq[t] = (freq[t]||0)+5;
  });

  const topKeywords = Object.entries(freq)
    .sort((a,b) => b[1]-a[1])
    .slice(0, 12)
    .map(([word]) => word);

  const kw1 = topKeywords[0] || h1.split(' ')[0] || 'Guide';
  const kw2 = topKeywords[1] || 'Tips';
  const kw3 = topKeywords[2] || 'Strategies';
  const kw4 = topKeywords[3] || 'Tools';
  const kw5 = topKeywords[4] || 'Best Practices';

  // Capitalize helper
  const cap = (str) => str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  // ─── TOPIC DATABASE ───
  const categories = [
    {
      name: '📖 How-To Guides',
      color: window.DESIGN_TOKENS.colors.success,
      icon: '📖',
      topics: [
        { text: `How to ${h1} Like a Pro: Complete ${cap(kw1)} Guide`, type: 'tutorial', difficulty: 'beginner' },
        { text: `How to Master ${cap(kw1)} in ${year}: Step-by-Step Tutorial`, type: 'tutorial', difficulty: 'intermediate' },
        { text: `${cap(kw1)} for Beginners: Everything You Need to Get Started`, type: 'tutorial', difficulty: 'beginner' },
        { text: `How to ${h1} Faster: ${cap(kw2)} Techniques That Actually Work`, type: 'tutorial', difficulty: 'advanced' },
        { text: `The Ultimate ${cap(kw1)} Checklist for ${year}`, type: 'checklist', difficulty: 'beginner' },
      ]
    },
    {
      name: '📊 Listicles & Roundups',
      color: window.DESIGN_TOKENS.colors.warning,
      icon: '📊',
      topics: [
        { text: `Top 20 ${cap(kw1)} Tools You Need in ${year}`, type: 'listicle', difficulty: 'beginner' },
        { text: `15 ${cap(kw1)} Mistakes You're Making (And How to Fix Them)`, type: 'listicle', difficulty: 'intermediate' },
        { text: `25 Best ${cap(kw2)} Resources for ${cap(kw1)} Professionals`, type: 'roundup', difficulty: 'beginner' },
        { text: `10 Advanced ${cap(kw1)} Strategies Experts Swear By`, type: 'listicle', difficulty: 'advanced' },
        { text: `7 ${cap(kw1)} Trends Shaping ${year}: What You Need to Know`, type: 'trends', difficulty: 'intermediate' },
      ]
    },
    {
      name: '⚔️ Comparisons & Reviews',
      color: window.DESIGN_TOKENS.colors.error,
      icon: '⚔️',
      topics: [
        { text: `${cap(kw1)} vs ${cap(kw2)}: Which One Should You Choose?`, type: 'comparison', difficulty: 'intermediate' },
        { text: `${cap(kw1)} Review ${year}: Is It Worth It?`, type: 'review', difficulty: 'beginner' },
        { text: `Free vs Paid ${cap(kw1)}: The Honest Comparison`, type: 'comparison', difficulty: 'beginner' },
        { text: `The Best ${cap(kw1)} Alternatives for ${year} (Tested)`, type: 'review', difficulty: 'intermediate' },
        { text: `${cap(kw1)} for Small Business vs Enterprise: Key Differences`, type: 'comparison', difficulty: 'advanced' },
      ]
    },
    {
      name: '❓ Questions & Answers',
      color: window.DESIGN_TOKENS.colors.info,
      icon: '❓',
      topics: [
        { text: `What is ${cap(kw1)}? A Comprehensive Introduction`, type: 'explainer', difficulty: 'beginner' },
        { text: `Why ${h1} Matters More Than Ever in ${year}`, type: 'opinion', difficulty: 'intermediate' },
        { text: `Is ${cap(kw1)} Right for You? Here's How to Decide`, type: 'decision', difficulty: 'beginner' },
        { text: `How Much Does ${cap(kw1)} Really Cost? (Full Breakdown)`, type: 'explainer', difficulty: 'intermediate' },
        { text: `What Do ${cap(kw1)} Experts Know That You Don't?`, type: 'insider', difficulty: 'advanced' },
      ]
    },
    {
      name: '📈 Case Studies & Data',
      color: window.DESIGN_TOKENS.colors.primary,
      icon: '📈',
      topics: [
        { text: `How We Used ${cap(kw1)} to Achieve 300% Growth`, type: 'case-study', difficulty: 'intermediate' },
        { text: `${cap(kw1)} ROI: Real Numbers from Real Businesses`, type: 'data', difficulty: 'advanced' },
        { text: `From Zero to Hero: Our ${cap(kw1)} Success Story`, type: 'case-study', difficulty: 'beginner' },
        { text: `${cap(kw1)} Analytics: What the Data Actually Tells Us`, type: 'data', difficulty: 'advanced' },
        { text: `5 Companies Crushing It With ${cap(kw1)} (Case Studies)`, type: 'case-study', difficulty: 'intermediate' },
      ]
    },
    {
      name: '🔮 Future & Trends',
      color: '#8B5CF6',
      icon: '🔮',
      topics: [
        { text: `The Future of ${cap(kw1)}: Predictions for ${year+1} and Beyond`, type: 'trends', difficulty: 'intermediate' },
        { text: `${cap(kw1)} in ${year}: What's Changed and What's Next`, type: 'trends', difficulty: 'beginner' },
        { text: `AI and ${cap(kw1)}: How Technology is Transforming the Industry`, type: 'trends', difficulty: 'advanced' },
        { text: `Emerging ${cap(kw2)} Trends Every ${cap(kw1)} Professional Should Watch`, type: 'trends', difficulty: 'intermediate' },
        { text: `Will ${cap(kw1)} Still Matter in 5 Years? Experts Weigh In`, type: 'opinion', difficulty: 'intermediate' },
      ]
    }
  ];

  const allTopics = categories.flatMap(c => c.topics);
  const totalTopics = allTopics.length;

  // ─── HEADER ───
  content.appendChild(GDI.createToolHeader(
    '💡 AI Topic Generator',
    `${totalTopics} blog topic ideas across ${categories.length} categories`,
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // ─── KEYWORD BAR ───
  content.appendChild(GDI.createSection('🎯 Extracted Keywords', [
    GDI.createElement('div', {
      styles: { display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' },
      children: [
        ...topKeywords.slice(0, 10).map((kw, i) => 
          GDI.createElement('span', {
            styles: {
              padding: '6px 14px', background: i < 3 ? window.DESIGN_TOKENS.colors.primary : `${window.DESIGN_TOKENS.colors.primary}12`,
              color: i < 3 ? '#fff' : window.DESIGN_TOKENS.colors.primary, borderRadius: window.DESIGN_TOKENS.radii.full,
              fontSize: i < 3 ? '14px' : '12px', fontWeight: i < 5 ? '600' : '500',
              cursor: 'pointer', transition: 'transform 0.2s'
            },
            text: kw,
          })
        ),
        GDI.createElement('span', {
          styles: { fontSize: '11px', color: 'var(--gdi-text-muted)', marginLeft: '4px' },
          text: `+${topKeywords.length - 10} more`
        })
      ],
    }),
  ]));

  // ─── CATEGORY ACCORDIONS ───
  categories.forEach((cat, catIndex) => {
    const section = GDI.createSection(`${cat.icon} ${cat.name}`, [
      GDI.createElement('div', { 
        styles: { display: 'flex', flexDirection: 'column', gap: '10px' } 
      }),
    ]);

    cat.topics.forEach((topic, i) => {
      const card = GDI.createElement('div', {
        styles: {
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 16px', background: 'var(--gdi-surface)',
          border: `1px solid ${'var(--gdi-border)'}`, borderRadius: window.DESIGN_TOKENS.radii.md,
          borderLeft: `4px solid ${cat.color}`,
          transition: 'all 0.2s', cursor: 'pointer', gap: '12px'
        }
      });

      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateX(4px)';
        card.style.borderColor = cat.color;
        card.style.boxShadow = `0 2px 8px ${cat.color}15`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateX(0)';
        card.style.borderColor = 'var(--gdi-border)';
        card.style.boxShadow = 'none';
      });

      const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' } });
      
      info.appendChild(GDI.createElement('div', {
        styles: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' },
        children: [
          GDI.createBadge(topic.type, 'info'),
          GDI.createBadge(topic.difficulty, 
            topic.difficulty === 'beginner' ? 'success' : 
            topic.difficulty === 'intermediate' ? 'warning' : 'error'
          ),
          GDI.createElement('span', {
            styles: { fontSize: '11px', color: 'var(--gdi-text-muted)' },
            text: `${topic.text.length} chars`
          }),
        ],
      }));

      info.appendChild(GDI.createElement('div', {
        styles: { fontSize: '14px', color: 'var(--gdi-text-primary)', lineHeight: '1.5', wordBreak: 'break-word' },
        text: topic.text,
      }));

      const copyBtn = GDI.createButton('Copy', () => {
        GDI.copyToClipboard(topic.text).then(() => GDI.showNotification('✅ Topic copied!', 'success'));
      }, { variant: 'secondary', fullWidth: false, size: 'sm' });

      card.appendChild(info);
      card.appendChild(copyBtn);
      section.querySelector('div').appendChild(card);
    });

    content.appendChild(section);
  });

  // ─── BULK ACTIONS ───
  const actionBar = GDI.createElement('div', {
    styles: {
      display: 'flex', gap: '12px', marginTop: '20px', paddingTop: '20px',
      borderTop: `2px solid ${'var(--gdi-border)'}`, flexWrap: 'wrap'
    }
  });

  actionBar.appendChild(GDI.createButton('📋 Copy All Topics', () => {
    const text = categories.map(cat => 
      `=== ${cat.name} ===\n${cat.topics.map(t => `• ${t.text}`).join('\n')}`
    ).join('\n\n');
    GDI.copyToClipboard(text).then(() => GDI.showNotification(`✅ ${totalTopics} topics copied!`, 'success'));
  }, { variant: 'primary' }));

  actionBar.appendChild(GDI.createButton('📄 Export as Markdown', () => {
    const md = `# Blog Topic Ideas: ${h1}\n\n*Generated from ${domain} on ${new Date().toLocaleDateString()}*\n\n## Keywords\n${topKeywords.slice(0,8).map(k => `- ${k}`).join('\n')}\n\n${categories.map(cat => `## ${cat.name}\n\n${cat.topics.map((t, i) => `${i+1}. **${t.text}**\n   - Type: ${t.type} | Difficulty: ${t.difficulty}`).join('\n\n')}`).join('\n\n')}`;
    GDI.copyToClipboard(md).then(() => GDI.showNotification('✅ Markdown exported to clipboard!', 'success'));
  }, { variant: 'secondary' }));

  actionBar.appendChild(GDI.createButton('🔄 Regenerate', () => {
    const overlay = document.querySelector('.gdi-modal-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.remove();
        toolGenerateAITopics();
      }, 200);
    }
  }, { variant: 'secondary' }));

  content.appendChild(actionBar);

  const { close } = GDI.createModal('AI Topic Generator', content, { width: '800px' });
}

// ==================== TOOL: LINK PROSPECT FINDER (UPGRADED) ====================

function toolFindLinkProspects() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px' } // FIX: Removed fixed height so it scrolls naturally
  });
  
  // Smart Keyword Extraction
  const title = (document.title || '').split(/[-|]/)[0].trim().toLowerCase();
  const h1 = document.querySelector('h1')?.textContent.trim().toLowerCase() || '';
  const domain = window.location.hostname.replace(/^www\./, '').split('.')[0];
  let defaultKw = h1 || title || domain;
  defaultKw = defaultKw.replace(/home|welcome|about|contact/ig, '').trim() || 'seo';
  
  // Advanced Footprint Database
  const queryTemplates = [
    // Guest Posting
    { cat: 'Guest Posting', name: 'Write for us', template: '"{kw}" "write for us" {tld}' },
    { cat: 'Guest Posting', name: 'Guest Post Guidelines', template: '"{kw}" "guest post guidelines" {tld}' },
    { cat: 'Guest Posting', name: 'Submit Article', template: '"{kw}" "submit an article" OR "submit guest post" {tld}' },
    { cat: 'Guest Posting', name: 'Become a Contributor', template: '"{kw}" "become a contributor" OR "contribute to our site" {tld}' },
    { cat: 'Guest Posting', name: 'Guest Blogger', template: '"{kw}" "guest blogger" OR "guest author" {tld}' },

    // Resource Pages & Roundups
    { cat: 'Resource Pages & Roundups', name: 'Useful Links', template: '"{kw}" "useful links" OR "helpful resources" {tld}' },
    { cat: 'Resource Pages & Roundups', name: 'Weekly/Monthly Roundup', template: '"{kw}" "weekly roundup" OR "monthly roundup" {tld}' },
    { cat: 'Resource Pages & Roundups', name: 'Best Blogs List', template: '"{kw}" "best blogs" OR "top blogs" {tld}' },
    { cat: 'Resource Pages & Roundups', name: 'Link Roundup', template: 'intitle:roundup "{kw}" {tld}' },

    // Link Insertions
    { cat: 'Link Insertions', name: 'In-text Mentions', template: 'intext:"{kw}" -intitle:"{kw}" {tld}' },
    { cat: 'Link Insertions', name: 'Recommended Sites', template: '"{kw}" "recommended sites" OR "recommended reading" {tld}' },

    // Directories & Submissions
    { cat: 'Directories & Submissions', name: 'Submit Site / URL', template: '"{kw}" "submit site" OR "add url" OR "submit your website" {tld}' },
    { cat: 'Directories & Submissions', name: 'Web Directory', template: '"{kw}" "web directory" OR "links directory" {tld}' },

    // Reviews & Sponsored
    { cat: 'Reviews & Sponsored', name: 'Product Reviews', template: '"{kw}" "product reviews" OR "we review" {tld}' },
    { cat: 'Reviews & Sponsored', name: 'Sponsored Posts', template: '"{kw}" "sponsored post" OR "this is a sponsored post" {tld}' }
  ];
  
  content.appendChild(GDI.createToolHeader(
    '🎯 Advanced Link Prospect Finder',
    'Discover high-quality guest posts, resource pages, and link insertion opportunities.',
    'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)'
  ));

  // --- SETTINGS AREA ---
  const settingsSection = GDI.createSection('⚙️ Search Configuration', [
    GDI.createElement('div', { styles: { display: 'flex', gap: '16px', flexWrap: 'wrap' }})
  ]);
  
  const { wrapper: kwWrapper, input: kwInput } = GDI.createInputField({
    label: '🎯 Target Keyword / Niche',
    id: 'prospect-keyword',
    placeholder: 'e.g., digital marketing, fitness',
    defaultValue: defaultKw,
  });
  kwWrapper.style.flex = '3';
  kwWrapper.style.minWidth = '300px';
  kwWrapper.style.marginBottom = '0';

  const tldOptions = [
    { value: '', label: 'Any Domain (Default)' },
    { value: 'site:.edu', label: '🎓 .EDU (Universities)' },
    { value: 'site:.gov', label: '🏛️ .GOV (Government)' },
    { value: 'site:.org', label: '🌍 .ORG (Non-Profits)' },
    { value: 'site:.co.uk', label: '🇬🇧 .CO.UK (UK Sites)' },
    { value: 'site:.com.au', label: '🇦🇺 .COM.AU (Aus Sites)' }
  ];

  const tldSelect = GDI.createSelect({
    label: 'Domain Filter (TLD)',
    id: 'prospect-tld',
    options: tldOptions,
    defaultValue: ''
  });
  tldSelect.wrapper.style.flex = '1';
  tldSelect.wrapper.style.minWidth = '150px';
  tldSelect.wrapper.style.marginBottom = '0';

  settingsSection.querySelector('div').appendChild(kwWrapper);
  settingsSection.querySelector('div').appendChild(tldSelect.wrapper);
  content.appendChild(settingsSection);
  
  // --- QUERIES DISPLAY AREA ---
  const resultsContainer = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px' } // FIX: Removed fixed flex-box scrolling
  });
  content.appendChild(resultsContainer);
  
  function generateQueries() {
    const kw = kwInput.value.trim() || defaultKw;
    const tld = tldSelect.select.value;
    
    const categories = {};
    queryTemplates.forEach(qt => {
      if (!categories[qt.cat]) categories[qt.cat] = [];
      const finalQuery = qt.template.replace(/\{kw\}/g, kw).replace(/\{tld\}/g, tld).replace(/\s+/g, ' ').trim();
      categories[qt.cat].push({ name: qt.name, query: finalQuery });
    });
    
    return categories;
  }

  function renderQueries() {
    resultsContainer.innerHTML = '';
    const categories = generateQueries();
    
    Object.entries(categories).forEach(([catName, queries]) => {
      const catCard = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`,
          borderRadius: window.DESIGN_TOKENS.radii.lg, overflow: 'hidden'
        }
      });

      const header = GDI.createElement('div', {
        styles: { 
          padding: '12px 16px', background: 'var(--gdi-surface-secondary)', borderBottom: `1px solid var(--gdi-border)`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        },
        children: [
          GDI.createElement('div', { styles: { fontWeight: 'bold', fontSize: '14px', color: 'var(--gdi-text-primary)' }, text: `${catName} (${queries.length})` }),
          GDI.createButton('Open All', () => {
             queries.forEach((q, i) => {
               setTimeout(() => window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`, '_blank'), i * 300);
             });
             GDI.showNotification(`Opening ${queries.length} searches...`, 'success');
          }, { variant: 'secondary', size: 'sm', fullWidth: false })
        ]
      });

      const list = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column' }});

      queries.forEach(q => {
        const row = GDI.createElement('div', {
          styles: {
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 16px', borderBottom: `1px solid var(--gdi-border-light)`,
            transition: 'background 0.2s', gap: '12px'
          }
        });

        row.addEventListener('mouseenter', () => row.style.background = 'var(--gdi-surface-secondary)');
        row.addEventListener('mouseleave', () => row.style.background = 'transparent');

        const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' }});
        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-text-primary)', marginBottom: '4px' },
          text: q.name
        }));
        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '12px', color: 'var(--gdi-primary)', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
          text: q.query
        }));

        const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' }});
        
        actions.appendChild(GDI.createButton('Copy', () => {
          GDI.copyToClipboard(q.query).then(() => GDI.showNotification('✅ Copied!', 'success'));
        }, { variant: 'secondary', size: 'sm', fullWidth: false }));

        actions.appendChild(GDI.createButton('Search', () => {
          window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`, '_blank');
        }, { variant: 'primary', size: 'sm', fullWidth: false }));

        row.appendChild(info);
        row.appendChild(actions);
        list.appendChild(row);
      });

      catCard.appendChild(header);
      catCard.appendChild(list);
      resultsContainer.appendChild(catCard);
    });
  }

  // --- ACTIONS BAR ---
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap', flexShrink: '0' } });
  
  btnRow.appendChild(GDI.createButton('🚀 Open All Queries', () => {
    const categories = generateQueries();
    const allQueries = Object.values(categories).flat();
    if(confirm(`This will open ${allQueries.length} Google searches in new tabs. Continue?`)) {
      allQueries.forEach((sq, i) => {
        setTimeout(() => window.open(`https://www.google.com/search?q=${encodeURIComponent(sq.query)}`, '_blank'), i * 300);
      });
      GDI.showNotification(`✅ Opening ${allQueries.length} searches...`, 'success');
    }
  }, { variant: 'primary', fullWidth: false }));

  btnRow.appendChild(GDI.createButton('📋 Copy All Strings', () => {
    const categories = generateQueries();
    const allQueries = Object.values(categories).flat().map(q => q.query);
    GDI.copyToClipboard(allQueries.join('\n')).then(() => GDI.showNotification('✅ Queries copied!', 'success'));
  }, { variant: 'secondary', fullWidth: false }));

  btnRow.appendChild(GDI.createButton('📊 Export CSV', () => {
    const categories = generateQueries();
    let csv = 'Category,Description,Search String\n';
    Object.entries(categories).forEach(([catName, queries]) => {
      queries.forEach(q => {
        csv += `"${catName}","${q.name}","${q.query.replace(/"/g, '""')}"\n`;
      });
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `link-prospects-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'secondary', fullWidth: false }));
  
  content.appendChild(btnRow);

  // Initial render
  renderQueries();
  
  // Real-time updating
  kwInput.addEventListener('input', GDI.debounce(renderQueries, 300));
  tldSelect.select.addEventListener('change', renderQueries);
  
  GDI.createModal('Link Prospect Finder', content, { width: '1000px', maxWidth: '95vw' });
}

// ==================== TOOL: RESOURCE PAGE FINDER (UPGRADED & FIXED) ====================

function toolFindResourcePages() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px' }
  });
  
  const domain = window.location.hostname.replace(/^www\./, '');
  const bodyText = document.body.innerText.substring(0, 1000);
  const words = bodyText.toLowerCase().match(/\b\w+\b/g) || [];
  const stopWords = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'are']);
  const keywords = [...new Set(words.filter(w => w.length > 4 && !stopWords.has(w)))].slice(0, 3);
  const mainKeyword = keywords[0] || domain.split('.')[0] || 'seo';
  
  const queryTemplates = [
    { cat: 'Resource Pages', name: 'URL matches "resources"', template: '{kw} inurl:resources {tld}' },
    { cat: 'Resource Pages', name: 'Title matches "resources"', template: '{kw} intitle:resources {tld}' },
    { cat: 'Resource Pages', name: '"Helpful Resources"', template: '{kw} "helpful resources" {tld}' },
    { cat: 'Resource Pages', name: '"Additional Resources"', template: '{kw} "additional resources" {tld}' },
    
    { cat: 'Link Pages', name: 'URL matches "links"', template: '{kw} inurl:links {tld}' },
    { cat: 'Link Pages', name: 'Title matches "links"', template: '{kw} intitle:links {tld}' },
    { cat: 'Link Pages', name: '"Useful Links"', template: '{kw} "useful links" {tld}' },
    { cat: 'Link Pages', name: '"Favorite Links"', template: '{kw} "favorite links" {tld}' },
    { cat: 'Link Pages', name: '"Recommended Links"', template: '{kw} "recommended links" {tld}' },
    
    { cat: 'Advanced Footprints', name: 'Blogroll', template: '{kw} blogroll {tld}' },
    { cat: 'Advanced Footprints', name: 'List of Sites', template: '{kw} "list of sites" {tld}' },
    { cat: 'Advanced Footprints', name: 'Sites we like', template: '{kw} "sites we like" {tld}' },
    { cat: 'Advanced Footprints', name: 'Further Reading', template: '{kw} "further reading" {tld}' },
  ];
  
  content.appendChild(GDI.createToolHeader(
    '📚 Advanced Resource Prospecting',
    'Find high-authority resource pages and link directories for your niche',
    'var(--gdi-primary-gradient)'
  ));

  // --- SETTINGS AREA ---
  const settingsSection = GDI.createSection('⚙️ Search Configuration', [
    GDI.createElement('div', { styles: { display: 'flex', gap: '16px', flexWrap: 'wrap' }})
  ]);
  
  const { wrapper: kwWrapper, input: kwInput } = GDI.createInputField({
    label: '🎯 Target Keyword / Niche',
    id: 'resource-keyword',
    placeholder: 'e.g., digital marketing, dog training',
    defaultValue: mainKeyword,
  });
  kwWrapper.style.flex = '2';
  kwWrapper.style.minWidth = '200px';
  kwWrapper.style.marginBottom = '0';

  const tldOptions = [
    { value: '', label: 'Any Domain (Default)' },
    { value: 'site:.edu', label: '🎓 .EDU (Universities)' },
    { value: 'site:.gov', label: '🏛️ .GOV (Government)' },
    { value: 'site:.org', label: '🌍 .ORG (Non-Profits)' },
    { value: 'site:.co.uk', label: '🇬🇧 .CO.UK (UK Sites)' }
  ];

  const tldSelect = GDI.createSelect({
    label: 'Domain Filter (TLD)',
    id: 'resource-tld',
    options: tldOptions,
    defaultValue: ''
  });
  tldSelect.wrapper.style.flex = '1';
  tldSelect.wrapper.style.minWidth = '150px';
  tldSelect.wrapper.style.marginBottom = '0';

  settingsSection.querySelector('div').appendChild(kwWrapper);
  settingsSection.querySelector('div').appendChild(tldSelect.wrapper);
  content.appendChild(settingsSection);
  
  // --- QUERIES DISPLAY AREA ---
  const resultsContainer = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px' }
  });
  content.appendChild(resultsContainer);
  
  function generateQueries() {
    const kw = kwInput.value.trim() || mainKeyword;
    const tld = tldSelect.select.value;
    
    const categories = {};
    queryTemplates.forEach(qt => {
      if (!categories[qt.cat]) categories[qt.cat] = [];
      const finalQuery = qt.template.replace('{kw}', kw).replace('{tld}', tld).replace(/\s+/g, ' ').trim();
      categories[qt.cat].push({ name: qt.name, query: finalQuery });
    });
    
    return categories;
  }

  function renderQueries() {
    resultsContainer.innerHTML = '';
    const categories = generateQueries();
    
    Object.entries(categories).forEach(([catName, queries]) => {
      const catCard = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`,
          borderRadius: window.DESIGN_TOKENS.radii.lg, overflow: 'hidden'
        }
      });

      const header = GDI.createElement('div', {
        styles: { 
          padding: '12px 16px', background: 'var(--gdi-surface-secondary)', borderBottom: `1px solid var(--gdi-border)`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        },
        children: [
          GDI.createElement('div', { styles: { fontWeight: 'bold', fontSize: '14px', color: 'var(--gdi-text-primary)' }, text: `${catName} (${queries.length})` }),
          GDI.createButton('Open All', () => {
             queries.forEach((q, i) => {
               setTimeout(() => window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`, '_blank'), i * 300);
             });
             GDI.showNotification(`Opening ${queries.length} searches...`, 'success');
          }, { variant: 'secondary', size: 'sm', fullWidth: false })
        ]
      });

      const list = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column' }});

      queries.forEach(q => {
        const row = GDI.createElement('div', {
          styles: {
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 16px', borderBottom: `1px solid var(--gdi-border-light)`,
            transition: 'background 0.2s', gap: '12px'
          }
        });

        row.addEventListener('mouseenter', () => row.style.background = 'var(--gdi-surface-secondary)');
        row.addEventListener('mouseleave', () => row.style.background = 'transparent');

        const info = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' }});
        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-text-primary)', marginBottom: '4px' },
          text: q.name
        }));
        info.appendChild(GDI.createElement('div', {
          styles: { fontSize: '12px', color: 'var(--gdi-primary)', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
          text: q.query
        }));

        const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' }});
        
        actions.appendChild(GDI.createButton('Copy', () => {
          GDI.copyToClipboard(q.query).then(() => GDI.showNotification('✅ Copied!', 'success'));
        }, { variant: 'secondary', size: 'sm', fullWidth: false }));

        actions.appendChild(GDI.createButton('Search', () => {
          window.open(`https://www.google.com/search?q=${encodeURIComponent(q.query)}`, '_blank');
        }, { variant: 'primary', size: 'sm', fullWidth: false }));

        row.appendChild(info);
        row.appendChild(actions);
        list.appendChild(row);
      });

      catCard.appendChild(header);
      catCard.appendChild(list);
      resultsContainer.appendChild(catCard);
    });
  }

  // --- ACTIONS BAR ---
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' } });
  
  btnRow.appendChild(GDI.createButton('🚀 Open All Queries (Caution)', () => {
    const categories = generateQueries();
    const allQueries = Object.values(categories).flat();
    if(confirm(`This will open ${allQueries.length} Google searches in new tabs. Continue?`)) {
      allQueries.forEach((sq, i) => {
        setTimeout(() => window.open(`https://www.google.com/search?q=${encodeURIComponent(sq.query)}`, '_blank'), i * 300);
      });
      GDI.showNotification(`✅ Opening ${allQueries.length} searches...`, 'success');
    }
  }, { variant: 'primary' }));

  btnRow.appendChild(GDI.createButton('📋 Copy All Strings', () => {
    const categories = generateQueries();
    const allQueries = Object.values(categories).flat().map(q => q.query);
    GDI.copyToClipboard(allQueries.join('\n')).then(() => GDI.showNotification('✅ Queries copied!', 'success'));
  }, { variant: 'secondary' }));

  btnRow.appendChild(GDI.createButton('📊 Export CSV', () => {
    const categories = generateQueries();
    let csv = 'Category,Description,Search String\n';
    Object.entries(categories).forEach(([catName, queries]) => {
      queries.forEach(q => {
        csv += `"${catName}","${q.name}","${q.query.replace(/"/g, '""')}"\n`;
      });
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `resource-footprints-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'secondary' }));
  
  content.appendChild(btnRow);

  // Initial render
  renderQueries();
  
  // Real-time updating
  kwInput.addEventListener('input', GDI.debounce(renderQueries, 300));
  tldSelect.select.addEventListener('change', renderQueries);
  
  GDI.createModal('Resource Page Finder', content, { width: '800px', maxWidth: '95vw' });
}

// ==================== TOOL: LOCAL KEYWORD MULTIPLIER (UPGRADED) ====================

function toolFindLocalKeywords() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });
  
  // Smart keyword extraction from the page
  const pageTitle = (document.title || '').split(/[-|]/)[0].trim().toLowerCase();
  const h1 = document.querySelector('h1')?.textContent.trim().toLowerCase() || '';
  let defaultKw = h1 || pageTitle || window.location.hostname.split('.')[0];
  
  // Clean up the default keyword slightly
  defaultKw = defaultKw.replace(/home|welcome|about|contact/ig, '').trim() || 'plumbing repair';

  content.appendChild(GDI.createToolHeader(
    '📍 Local Keyword Multiplier',
    'Multiply services x locations to generate high-intent local SEO campaigns',
    'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)'
  ));
  
  // --- INPUT PANELS (Top) ---
  const inputSection = GDI.createElement('div', {
    styles: { display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '16px', flexShrink: '0' }
  });

  const { wrapper: kwWrapper, textarea: kwInput } = GDI.createTextarea({
    label: '🔧 Main Services / Keywords (one per line)',
    id: 'local-keywords',
    placeholder: 'e.g.,\nplumber\nwater heater repair\ndrain cleaning',
    defaultValue: defaultKw,
    rows: 4
  });
  kwWrapper.style.flex = '1';
  kwWrapper.style.minWidth = '250px';
  kwWrapper.style.marginBottom = '0';
  
  const { wrapper: locWrapper, textarea: locInput } = GDI.createTextarea({
    label: '📍 Target Locations (one per line)',
    id: 'local-locations',
    placeholder: 'e.g.,\nNew York\nBrooklyn\nQueens',
    defaultValue: 'New York\nBrooklyn\nQueens',
    rows: 4
  });
  locWrapper.style.flex = '1';
  locWrapper.style.minWidth = '250px';
  locWrapper.style.marginBottom = '0';

  inputSection.appendChild(kwWrapper);
  inputSection.appendChild(locWrapper);
  content.appendChild(inputSection);

  // Stats & Action Bar
  const actionBar = GDI.createElement('div', {
    styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexShrink: '0', flexWrap: 'wrap', gap: '12px' }
  });

  const statsDisplay = GDI.createElement('div', {
    styles: { fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-text-secondary)', background: 'var(--gdi-surface)', padding: '8px 16px', borderRadius: window.DESIGN_TOKENS.radii.full, border: `1px solid var(--gdi-border)` },
    html: `Generated: <span id="local-kw-count" style="color: var(--gdi-primary); font-size: 15px;">0</span> keywords`
  });

  const btnGroup = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' }});

  btnGroup.appendChild(GDI.createButton('🔄 Generate List', () => {
    runEngine();
  }, { variant: 'primary', fullWidth: false, size: 'sm' }));

  btnGroup.appendChild(GDI.createButton('📋 Copy All', () => {
    const allKw = document.getElementById('local-results-container')?.dataset.allKeywords || '';
    if (allKw) {
      GDI.copyToClipboard(allKw).then(() => GDI.showNotification('✅ All keywords copied!', 'success'));
    } else {
      GDI.showNotification('Generate keywords first.', 'warning');
    }
  }, { variant: 'secondary', fullWidth: false, size: 'sm' }));
  
  btnGroup.appendChild(GDI.createButton('📊 Export CSV', () => {
    const allKw = document.getElementById('local-results-container')?.dataset.allKeywords || '';
    if (!allKw) {
      GDI.showNotification('Generate keywords first.', 'warning');
      return;
    }
    const csv = 'Keyword\n' + allKw.split('\n').map(k => `"${k}"`).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `local-keywords-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'success', fullWidth: false, size: 'sm' }));

  actionBar.appendChild(statsDisplay);
  actionBar.appendChild(btnGroup);
  content.appendChild(actionBar);

  // --- RESULTS CONTAINER (Bottom) ---
  const resultsContainer = GDI.createElement('div', {
    attrs: { id: 'local-results-container' },
    styles: { flex: '1', overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '16px' },
    className: 'gdi-scrollbar'
  });
  content.appendChild(resultsContainer);
  
  // --- ENGINE LOGIC ---
  function runEngine() {
    const kws = kwInput.value.split(/[\n,]+/).map(k => k.trim()).filter(Boolean);
    const locs = locInput.value.split(/[\n,]+/).map(l => l.trim()).filter(Boolean);
    
    if (kws.length === 0) kws.push('service');
    if (locs.length === 0) locs.push('City');
    
    const categories = [
      { id: 'high-intent', name: '📍 High Intent (Service + Location)', color: 'success', keywords: [] },
      { id: 'near-me', name: '🔍 "Near Me" & Local Searches', color: 'primary', keywords: [] },
      { id: 'price', name: '💰 Price & Cost Intent', color: 'warning', keywords: [] },
      { id: 'b2b', name: '🏢 Commercial / B2B', color: 'info', keywords: [] },
      { id: 'emergency', name: '🚨 Emergency / Urgent', color: 'error', keywords: [] },
    ];
    
    kws.forEach(kw => {
      // Near me doesn't strictly need a city, but we generate both
      categories[1].keywords.push(`${kw} near me`, `closest ${kw}`, `best ${kw} near me`);
      
      locs.forEach(city => {
        // High Intent
        categories[0].keywords.push(`${kw} in ${city}`, `${city} ${kw}`, `best ${kw} ${city}`, `top rated ${kw} ${city}`, `local ${kw} ${city}`);
        // Near Me + City
        categories[1].keywords.push(`${kw} near me in ${city}`);
        // Price
        categories[2].keywords.push(`cost of ${kw} in ${city}`, `cheap ${kw} ${city}`, `${kw} estimate ${city}`, `affordable ${kw} ${city}`, `${kw} free quote ${city}`);
        // Commercial
        categories[3].keywords.push(`commercial ${kw} ${city}`, `${kw} for business in ${city}`, `industrial ${kw} ${city}`, `${kw} contractors ${city}`);
        // Emergency
        categories[4].keywords.push(`emergency ${kw} ${city}`, `24 hour ${kw} ${city}`, `same day ${kw} ${city}`, `${kw} open now ${city}`);
      });
    });

    renderResults(categories);
  }
  
  function renderResults(categories) {
    resultsContainer.innerHTML = '';
    let totalKwCount = 0;
    const allKeywordsExport = [];
    
    categories.forEach(cat => {
      if (cat.keywords.length === 0) return;
      
      // Deduplicate keywords within category
      const uniqueKws = [...new Set(cat.keywords)];
      totalKwCount += uniqueKws.length;
      allKeywordsExport.push(...uniqueKws);
      
      const catCard = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`,
          borderRadius: window.DESIGN_TOKENS.radii.lg, padding: '16px',
          borderLeft: `4px solid var(--gdi-${cat.color})`
        }
      });

      const header = GDI.createElement('div', {
        styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: `1px solid var(--gdi-border-light)`, paddingBottom: '8px' }
      });

      header.appendChild(GDI.createElement('div', {
        styles: { fontWeight: 'bold', fontSize: '14px', color: 'var(--gdi-text-primary)' },
        text: cat.name
      }));

      const headerRight = GDI.createElement('div', { styles: { display: 'flex', alignItems: 'center', gap: '12px' }});
      
      headerRight.appendChild(GDI.createElement('span', {
        styles: { fontSize: '11px', color: `var(--gdi-${cat.color})`, background: `var(--gdi-${cat.color}-light)`, padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' },
        text: `${uniqueKws.length} kws`
      }));

      headerRight.appendChild(GDI.createButton('Copy Group', () => {
        GDI.copyToClipboard(uniqueKws.join('\n')).then(() => GDI.showNotification(`Copied ${uniqueKws.length} keywords!`, 'success'));
      }, { variant: 'secondary', size: 'sm', fullWidth: false }));

      header.appendChild(headerRight);
      catCard.appendChild(header);

      const grid = GDI.createElement('div', {
        styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '8px' }
      });

      uniqueKws.forEach(kw => {
        const item = GDI.createElement('div', {
          styles: {
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '8px 12px', background: 'var(--gdi-surface-secondary)',
            border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.md,
            fontSize: '12px', color: 'var(--gdi-text-secondary)', transition: 'all 0.2s'
          }
        });
        
        item.addEventListener('mouseenter', () => { item.style.borderColor = `var(--gdi-${cat.color})`; item.style.color = 'var(--gdi-text-primary)'; });
        item.addEventListener('mouseleave', () => { item.style.borderColor = 'var(--gdi-border)'; item.style.color = 'var(--gdi-text-secondary)'; });

        item.appendChild(GDI.createElement('span', {
          styles: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
          text: kw
        }));

        const copyIcon = GDI.createElement('span', {
          styles: { cursor: 'pointer', padding: '2px 6px', background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`, borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' },
          text: 'Copy'
        });
        
        copyIcon.addEventListener('click', () => {
          GDI.copyToClipboard(kw).then(() => {
            copyIcon.textContent = '✓';
            copyIcon.style.background = 'var(--gdi-success)';
            copyIcon.style.color = '#fff';
            setTimeout(() => {
              copyIcon.textContent = 'Copy';
              copyIcon.style.background = 'var(--gdi-surface)';
              copyIcon.style.color = 'var(--gdi-text-primary)';
            }, 1000);
          });
        });

        item.appendChild(copyIcon);
        grid.appendChild(item);
      });

      catCard.appendChild(grid);
      resultsContainer.appendChild(catCard);
    });

    const countDisplay = document.getElementById('local-kw-count');
    if(countDisplay) countDisplay.textContent = totalKwCount.toLocaleString();
    resultsContainer.dataset.allKeywords = allKeywordsExport.join('\n');
  }

  // Initial Run
  runEngine();
  
  // Real-time updates on typing (debounced)
  kwInput.addEventListener('input', GDI.debounce(runEngine, 400));
  locInput.addEventListener('input', GDI.debounce(runEngine, 400));
  
  const { close } = GDI.createModal('Local Keyword Multiplier', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: BULK HREFLANG GENERATOR ====================

function toolGenerateHreflang() {
  const content = GDI.createElement('div');
  
  const currentUrl = window.location.href;
  let baseUrl = currentUrl;
  try {
    const urlObj = new URL(currentUrl);
    baseUrl = urlObj.origin + urlObj.pathname;
  } catch(e) {}
  
  const languages = [
    { code: 'en', name: 'English', region: null },
    { code: 'en', name: 'English (US)', region: 'us' },
    { code: 'en', name: 'English (UK)', region: 'gb' },
    { code: 'es', name: 'Spanish', region: null },
    { code: 'es', name: 'Spanish (Spain)', region: 'es' },
    { code: 'es', name: 'Spanish (Mexico)', region: 'mx' },
    { code: 'fr', name: 'French', region: null },
    { code: 'fr', name: 'French (France)', region: 'fr' },
    { code: 'de', name: 'German', region: null },
    { code: 'it', name: 'Italian', region: null },
    { code: 'pt', name: 'Portuguese', region: null },
    { code: 'pt', name: 'Portuguese (Brazil)', region: 'br' },
    { code: 'nl', name: 'Dutch', region: null },
    { code: 'ja', name: 'Japanese', region: null },
    { code: 'zh', name: 'Chinese (Simplified)', region: null },
    { code: 'ko', name: 'Korean', region: null },
    { code: 'ar', name: 'Arabic', region: null },
    { code: 'ru', name: 'Russian', region: null },
    { code: 'hi', name: 'Hindi', region: null },
    { code: 'x-default', name: 'Default (Language Selector)', region: null },
  ];
  
  content.appendChild(GDI.createToolHeader(
    '🌐 Bulk Hreflang Generator',
    'Generate hreflang tags and mappings for multiple URLs at once'
  ));
  
  // URL pattern (Now a textarea for Bulk input)
  const { wrapper: urlWrapper, textarea: urlInput } = GDI.createTextarea({
    label: 'Base URLs (one per line)',
    id: 'hreflang-urls',
    placeholder: `${baseUrl}\nhttps://example.com/about\nhttps://example.com/pricing`,
    defaultValue: baseUrl,
    rows: 5
  });
  
  const { wrapper: patternWrapper } = GDI.createInputField({
    label: 'URL Pattern Strategy',
    id: 'hreflang-pattern',
    type: 'text',
  });
  
  const patternSelect = GDI.createElement('select', {
    attrs: { id: 'hreflang-pattern-select' },
    styles: {
      width: '100%', padding: '10px 14px',
      border: `1.5px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.md,
      fontSize: DT.typography.sizes.base, fontFamily: DT.typography.fontFamily,
      background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', cursor: 'pointer',
    },
  });
  
  ['Subdirectory: /{lang}/page', 'Subdomain: {lang}.example.com/page', 'Parameter: /page?lang={lang}'].forEach(opt => {
    const option = GDI.createElement('option', { attrs: { value: opt.split(':')[0].toLowerCase() }, text: opt });
    patternSelect.appendChild(option);
  });
  
  const patternInput = patternWrapper.querySelector('input');
  if (patternInput) patternInput.replaceWith(patternSelect);
  
  content.appendChild(GDI.createSection('🔧 Configuration', [urlWrapper, patternWrapper]));
  
  // Language selection
  const langSection = GDI.createSection('🌍 Select Languages', [
    GDI.createElement('div', {
      attrs: { id: 'hreflang-langs-container' },
      styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '8px', maxHeight: '250px', overflowY: 'auto' },
      children: languages.map(lang => {
        const label = GDI.createElement('label', {
          styles: {
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px',
            background: 'var(--gdi-surface)', border: `1px solid var(--gdi-border)`,
            borderRadius: window.DESIGN_TOKENS.radii.sm, cursor: 'pointer', fontSize: DT.typography.sizes.base,
          },
        });
        
        const checkbox = GDI.createElement('input', {
          // FIX: Added className inside attrs so the buttons and generation logic can find it
          attrs: { type: 'checkbox', 'data-code': lang.code, 'data-region': lang.region || '', className: 'lang-checkbox' },
          styles: { cursor: 'pointer', accentColor: window.DESIGN_TOKENS.colors.primary }
        });
        
        // Auto-check English and Default initially
        if (lang.code === 'en' && !lang.region || lang.code === 'x-default') {
          checkbox.checked = true;
        }

        label.appendChild(checkbox);
        label.appendChild(GDI.createElement('span', {
          styles: { color: 'var(--gdi-text-primary)' },
          text: lang.name,
        }));
        label.appendChild(GDI.createElement('span', {
          styles: { color: 'var(--gdi-text-muted)', fontFamily: DT.typography.fontMono, fontSize: DT.typography.sizes.xs },
          text: lang.code + (lang.region ? '-' + lang.region : ''),
        }));
        
        return label;
      }),
    }),
  ]);
  
  content.appendChild(langSection);
  
  // Select all / deselect all
  const selectRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginBottom: '16px' } });
  
  selectRow.appendChild(GDI.createButton('Select All', () => {
    content.querySelectorAll('.lang-checkbox').forEach(cb => cb.checked = true);
  }, { variant: 'secondary', fullWidth: true, size: 'sm' }));
  
  selectRow.appendChild(GDI.createButton('Deselect All', () => {
    content.querySelectorAll('.lang-checkbox').forEach(cb => cb.checked = false);
  }, { variant: 'secondary', fullWidth: true, size: 'sm' }));
  
  content.appendChild(selectRow);
  
  // Output
  const outputSection = GDI.createSection('📋 Generated Hreflang Tags', [
    GDI.createElement('div', {
      attrs: { id: 'hreflang-output' },
      styles: {
        padding: '16px', background: '#1E293B', borderRadius: window.DESIGN_TOKENS.radii.md,
        fontFamily: DT.typography.fontMono, fontSize: DT.typography.sizes.sm,
        color: '#E2E8F0', whiteSpace: 'pre-wrap', wordBreak: 'break-all',
        minHeight: '100px', maxHeight: '300px', overflowY: 'auto',
      },
      text: 'Select languages and click "Generate HTML Tags"',
    }),
  ]);
  
  content.appendChild(outputSection);
  
  function generateTags() {
    const rawText = urlInput.value || '';
    const baseUrls = rawText.split('\n').map(u => u.trim()).filter(Boolean);
    const pattern = patternSelect.value || 'subdirectory';
    const checkboxes = content.querySelectorAll('.lang-checkbox:checked');
    
    if (baseUrls.length === 0) return 'Please enter at least one URL.';
    if (checkboxes.length === 0) return 'Please select at least one language.';
    
    const blocks = [];
    
    baseUrls.forEach(basePattern => {
      const tags = [];
      tags.push(``);
      checkboxes.forEach(cb => {
        const code = cb.dataset.code;
        const region = cb.dataset.region;
        const hreflangValue = region ? `${code}-${region}` : code;
        
        let url = basePattern;
        if (pattern === 'subdirectory') {
          url = basePattern.replace(/\/$/, '') + `/${hreflangValue}/`;
        } else if (pattern === 'subdomain') {
          try {
            const urlObj = new URL(basePattern);
            url = `${urlObj.protocol}//${hreflangValue}.${urlObj.hostname}${urlObj.pathname}${urlObj.search}`;
          } catch(e) {
            // fallback if invalid URL
            url = `https://${hreflangValue}.${basePattern.replace(/^https?:\/\//, '')}`;
          }
        } else if (pattern === 'parameter') {
          url = basePattern + (basePattern.includes('?') ? '&' : '?') + `lang=${hreflangValue}`;
        }
        
        tags.push(`<link rel="alternate" hreflang="${hreflangValue}" href="${url}" />`);
      });
      blocks.push(tags.join('\n'));
    });
    
    return blocks.join('\n\n');
  }
  
  const btnGroup = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' } });

  btnGroup.appendChild(GDI.createButton('🔄 Generate HTML Tags', () => {
    const outputBox = content.querySelector('#hreflang-output');
    if (outputBox) outputBox.textContent = generateTags();
  }, { variant: 'primary', fullWidth: false }));
  
  btnGroup.appendChild(GDI.createButton('📋 Copy HTML', () => {
    const outputBox = content.querySelector('#hreflang-output');
    if (!outputBox) return;
    
    const tags = outputBox.textContent;
    if (tags && !tags.includes('Select languages and click')) {
      GDI.copyToClipboard(tags).then(() => GDI.showNotification('✅ Hreflang tags copied!', 'success'));
    } else {
      const newTags = generateTags();
      outputBox.textContent = newTags;
      GDI.copyToClipboard(newTags).then(() => GDI.showNotification('✅ Hreflang tags copied!', 'success'));
    }
  }, { variant: 'success', fullWidth: false }));
  
  btnGroup.appendChild(GDI.createButton('📊 Export CSV Map', () => {
    const rawText = urlInput.value || '';
    const baseUrls = rawText.split('\n').map(u => u.trim()).filter(Boolean);
    const pattern = patternSelect.value || 'subdirectory';
    const checkboxes = content.querySelectorAll('.lang-checkbox:checked');
    
    if (baseUrls.length === 0 || checkboxes.length === 0) {
        GDI.showNotification('Please enter URLs and select languages first.', 'warning');
        return;
    }

    let csv = 'Base URL,Language Code,Hreflang URL\n';
    
    baseUrls.forEach(basePattern => {
      checkboxes.forEach(cb => {
        const code = cb.dataset.code;
        const region = cb.dataset.region;
        const hreflangValue = region ? `${code}-${region}` : code;
        
        let url = basePattern;
        if (pattern === 'subdirectory') {
          url = basePattern.replace(/\/$/, '') + `/${hreflangValue}/`;
        } else if (pattern === 'subdomain') {
          try {
            const urlObj = new URL(basePattern);
            url = `${urlObj.protocol}//${hreflangValue}.${urlObj.hostname}${urlObj.pathname}${urlObj.search}`;
          } catch(e) {
            url = `https://${hreflangValue}.${basePattern.replace(/^https?:\/\//, '')}`;
          }
        } else if (pattern === 'parameter') {
          url = basePattern + (basePattern.includes('?') ? '&' : '?') + `lang=${hreflangValue}`;
        }
        csv += `"${basePattern}","${hreflangValue}","${url}"\n`;
      });
    });

    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `hreflang-mapping-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ CSV exported!', 'success');
  }, { variant: 'secondary', fullWidth: false }));

  content.appendChild(btnGroup);
  
  // Implementation notes
  content.appendChild(GDI.createSection('📋 Implementation Notes', [
    GDI.createElement('ul', {
      styles: { margin: '0', paddingLeft: '20px', fontSize: DT.typography.sizes.base, color: 'var(--gdi-text-secondary)', lineHeight: '1.8' },
      html: `
        <li>Add tags to the &lt;head&gt; section of each page</li>
        <li>Include self-referencing hreflang tag</li>
        <li>Always include x-default for language selector pages</li>
        <li>Use absolute URLs (including https://)</li>
        <li>Ensure bidirectional linking between all versions</li>
      `,
    }),
  ]));
  
  const { close } = GDI.createModal('Bulk Hreflang Generator', content, { width: '800px' });
}

// ==================== TOOL: SEO AUDIT CHECKLIST (INTERACTIVE) ====================

function toolAuditChecklist() {
  const content = GDI.createElement('div');
  
  // Define domain so the export function doesn't crash
  const domain = window.location.hostname.replace(/^www\./, '');
  
  const checklist = [
    { category: 'Technical SEO', items: [
      'XML Sitemap exists and is submitted',
      'Robots.txt is properly configured',
      'SSL certificate is valid',
      'Mobile-friendly design',
      'Page load speed under 3 seconds',
      'No broken links (404 errors)',
      'Canonical tags are set correctly',
      'URL structure is SEO-friendly',
    ]},
    { category: 'On-Page SEO', items: [
      'Unique and optimized title tags',
      'Compelling meta descriptions',
      'H1 tag used once per page',
      'Proper heading hierarchy (H1-H6)',
      'Image alt text optimized',
      'Internal linking structure',
      'Content length adequate (300+ words)',
      'Keyword density 1-3%',
    ]},
    { category: 'Content Quality', items: [
      'Original, non-duplicate content',
      'Readability score good',
      'Content answers user intent',
      'Updated regularly',
      'Multimedia included (images/videos)',
      'Proper formatting (bullets, short paragraphs)',
      'Call-to-action present',
    ]},
    { category: 'Local SEO', items: [
      'Google Business Profile claimed',
      'NAP consistent across web',
      'Local citations built',
      'Location pages created',
      'Local schema markup',
      'Reviews managed',
      'Local keywords targeted',
    ]},
  ];
  
  content.appendChild(GDI.createToolHeader(
    '✅ SEO Audit Checklist',
    'Track your SEO progress interactively'
  ));
  
  // Progress bar
  const progressSection = GDI.createElement('div', { styles: { marginBottom: '20px' } });
  
  const progressLabel = GDI.createElement('div', {
    styles: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: DT.typography.sizes.base },
    children: [
      GDI.createElement('span', { styles: { fontWeight: DT.typography.weights.semibold, color: 'var(--gdi-text-primary)' }, text: 'Overall Progress' }),
      GDI.createElement('span', { attrs: { id: 'audit-progress-text' }, styles: { fontWeight: DT.typography.weights.bold, color: window.DESIGN_TOKENS.colors.primary }, text: '0% Complete' }),
    ],
  });
  
  const { container: progressBar, fill: progressFill } = GDI.createProgressBar(0, window.DESIGN_TOKENS.colors.primary, 10);
  
  progressSection.appendChild(progressLabel);
  progressSection.appendChild(progressBar);
  content.appendChild(progressSection);
  
  // Load saved state
  chrome.storage.local.get(['seoAuditChecklist'], (result) => {
    const savedState = result.seoAuditChecklist || {};
    
    const checklistContainer = GDI.createElement('div', {
      styles: { display: 'flex', flexDirection: 'column', gap: '16px' },
    });
    
    checklist.forEach((cat, catIndex) => {
      const catSection = GDI.createSection(cat.category, [
        GDI.createElement('div', {
          styles: { display: 'flex', flexDirection: 'column', gap: '6px' },
          children: cat.items.map((item, itemIndex) => {
            const key = `${catIndex}-${itemIndex}`;
            const checked = savedState[key] || false;
            
            const label = GDI.createElement('label', {
              styles: {
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 14px',
                background: checked ? window.DESIGN_TOKENS.colors.successLight : 'var(--gdi-surface)',
                border: `1px solid ${checked ? window.DESIGN_TOKENS.colors.success : 'var(--gdi-border)'}`,
                borderRadius: window.DESIGN_TOKENS.radii.md,
                cursor: 'pointer',
                transition: `all ${DT.transitions.fast}`,
              },
            });
            
            const checkbox = GDI.createElement('input', {
              attrs: { type: 'checkbox', 'data-key': key },
            });
            checkbox.checked = checked;
            
            const textSpan = GDI.createElement('span', {
              styles: {
                flex: '1',
                fontSize: DT.typography.sizes.base,
                color: checked ? 'var(--gdi-text-muted)' : 'var(--gdi-text-primary)',
                textDecoration: checked ? 'line-through' : 'none',
              },
              text: item,
            });
            
            label.appendChild(checkbox);
            label.appendChild(textSpan);
            
            label.addEventListener('change', () => {
              const allCheckboxes = content.querySelectorAll('input[type="checkbox"]');
              const state = {};
              let totalChecked = 0;
              
              allCheckboxes.forEach(cb => {
                state[cb.dataset.key] = cb.checked;
                if (cb.checked) totalChecked++;
              });
              
              chrome.storage.local.set({ seoAuditChecklist: state });
              
              // Update progress
              const total = allCheckboxes.length;
              const percent = total > 0 ? Math.round((totalChecked / total) * 100) : 0;
              progressFill.style.width = `${percent}%`;
              const progressText = content.querySelector('#audit-progress-text');
              if (progressText) progressText.textContent = `${totalChecked}/${total} items (${percent}%)`;
              
              // Update label styles
              if (checkbox.checked) {
                label.style.background = window.DESIGN_TOKENS.colors.successLight;
                label.style.borderColor = window.DESIGN_TOKENS.colors.success;
                textSpan.style.textDecoration = 'line-through';
                textSpan.style.color = 'var(--gdi-text-muted)';
              } else {
                label.style.background = 'var(--gdi-surface)';
                label.style.borderColor = 'var(--gdi-border)';
                textSpan.style.textDecoration = 'none';
                textSpan.style.color = 'var(--gdi-text-primary)';
              }
            });
            
            return label;
          }),
        }),
      ]);
      
      checklistContainer.appendChild(catSection);
    });
    
    content.appendChild(checklistContainer);
    
    // Initial progress setup
    const allCheckboxes = content.querySelectorAll('input[type="checkbox"]');
    let totalChecked = 0;
    allCheckboxes.forEach(cb => {
      if (cb.checked) totalChecked++;
    });
    const percent = allCheckboxes.length > 0 ? Math.round((totalChecked / allCheckboxes.length) * 100) : 0;
    progressFill.style.width = `${percent}%`;
    const initProgressText = content.querySelector('#audit-progress-text');
    if (initProgressText) initProgressText.textContent = `${totalChecked}/${allCheckboxes.length} items (${percent}%)`;
    
    // Action buttons
    const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px' } });
    
    btnRow.appendChild(GDI.createButton('🔄 Reset All', () => {
      if (confirm('Reset all checklist items?')) {
        content.querySelectorAll('input[type="checkbox"]').forEach(cb => {
          cb.checked = false;
          // Event bubbles up to the label to trigger the UI update correctly
          cb.dispatchEvent(new Event('change', { bubbles: true }));
        });
        chrome.storage.local.remove('seoAuditChecklist');
        GDI.showNotification('✅ Checklist reset!', 'success');
      }
    }, { variant: 'danger' }));
    
    btnRow.appendChild(GDI.createButton('📤 Export Checklist', () => {
      const state = {};
      let checkedNum = 0;
      let totalNum = 0;
      content.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        state[cb.dataset.key] = cb.checked;
        totalNum++;
        if (cb.checked) checkedNum++;
      });
      
      const report = `SEO Audit Checklist Report\n${'='.repeat(30)}\nDate: ${new Date().toLocaleDateString()}\nDomain: ${domain}\nProgress: ${checkedNum}/${totalNum} (${Math.round(checkedNum/totalNum*100)}%)\n\n` +
        checklist.map((cat, catIdx) =>
          `${cat.category}\n${'-'.repeat(20)}\n${cat.items.map((item, itemIdx) => `[${state[`${catIdx}-${itemIdx}`] ? 'x' : ' '}] ${item}`).join('\n')}`
        ).join('\n\n');
      
      const blob = new Blob([report], { type: 'text/plain' });
      const blobUrl = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = blobUrl;
      a.download = `seo-checklist-${new Date().toISOString().split('T')[0]}.txt`;
      a.click();
      URL.revokeObjectURL(blobUrl);
      GDI.showNotification('✅ Checklist exported!', 'success');
    }, { variant: 'secondary' }));
    
    content.appendChild(btnRow);
  });
  
  const { close } = GDI.createModal('SEO Audit Checklist', content, { width: '700px' });
}

// ==================== TOOL: LOCAL CITATION AUDITOR & TRACKER (UPGRADED) ====================

function toolFindLocalCitations() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });
  
  const domain = window.location.hostname.replace(/^www\./, '');
  const pageTitle = document.title;
  const bodyText = document.body.innerText || '';
  
  // Smart Extraction
  let bizName = document.querySelector('h1')?.textContent || pageTitle.split(/[-|]/)[0].trim() || domain.split('.')[0];
  let bizPhone = (bodyText.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/) || [''])[0];
  let bizZip = (bodyText.match(/\b\d{5}\b/) || [''])[0]; // Simple US ZIP extraction
  
  content.appendChild(GDI.createToolHeader(
    '📍 Local Citation Auditor & Tracker',
    `Audit directory listings and track building progress for ${domain}`
  ));

  // --- INPUTS ---
  const topSection = GDI.createElement('div', {
    styles: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px', flexShrink: '0' }
  });

  const { wrapper: nameWrap, input: nameInput } = GDI.createInputField({ label: 'Business Name', id: 'cit-name', defaultValue: bizName });
  const { wrapper: zipWrap, input: zipInput } = GDI.createInputField({ label: 'ZIP / City', id: 'cit-zip', defaultValue: bizZip });
  
  nameWrap.style.flex = '2'; nameWrap.style.marginBottom = '0';
  zipWrap.style.flex = '1'; zipWrap.style.marginBottom = '0';

  topSection.appendChild(nameWrap);
  topSection.appendChild(zipWrap);
  content.appendChild(GDI.createSection('🏢 Business Info (For 1-Click Search)', [topSection]));

  // --- DATA DIRECTORY ---
  const directories = [
    { id: 'gmb', name: 'Google Business Profile', priority: 'Critical', addUrl: 'https://business.google.com/', searchUrl: 'https://www.google.com/search?q=' },
    { id: 'bing', name: 'Bing Places', priority: 'Critical', addUrl: 'https://www.bingplaces.com/', searchUrl: 'https://www.bing.com/search?q=' },
    { id: 'apple', name: 'Apple Maps Connect', priority: 'High', addUrl: 'https://mapsconnect.apple.com/', searchUrl: 'https://duckduckgo.com/?q=site:maps.apple.com+' },
    { id: 'yelp', name: 'Yelp', priority: 'Critical', addUrl: 'https://biz.yelp.com/', searchUrl: 'https://www.yelp.com/search?find_desc=' },
    { id: 'facebook', name: 'Facebook', priority: 'High', addUrl: 'https://www.facebook.com/business', searchUrl: 'https://www.facebook.com/search/places/?q=' },
    { id: 'linkedin', name: 'LinkedIn Company', priority: 'High', addUrl: 'https://www.linkedin.com/company/setup/', searchUrl: 'https://www.linkedin.com/search/results/companies/?keywords=' },
    { id: 'bbb', name: 'Better Business Bureau', priority: 'High', addUrl: 'https://www.bbb.org/get-listed', searchUrl: 'https://www.bbb.org/search?find_text=' },
    { id: 'yellowpages', name: 'Yellow Pages', priority: 'Medium', addUrl: 'https://www.yellowpages.com/', searchUrl: 'https://www.yellowpages.com/search?search_terms=' },
    { id: 'foursquare', name: 'Foursquare', priority: 'Medium', addUrl: 'https://foursquare.com/business/', searchUrl: 'https://foursquare.com/explore?q=' },
    { id: 'tripadvisor', name: 'TripAdvisor', priority: 'Medium', addUrl: 'https://www.tripadvisor.com/Owners', searchUrl: 'https://www.tripadvisor.com/Search?q=' },
    { id: 'mapquest', name: 'MapQuest', priority: 'Medium', addUrl: 'https://www.mapquest.com/', searchUrl: 'https://www.mapquest.com/search/results?query=' },
    { id: 'chamber', name: 'Chamber of Commerce', priority: 'Low', addUrl: 'https://www.chamberofcommerce.com/', searchUrl: 'https://www.chamberofcommerce.com/search?q=' },
    { id: 'manta', name: 'Manta', priority: 'Low', addUrl: 'https://www.manta.com/add', searchUrl: 'https://www.manta.com/search?search=' },
    { id: 'hotfrog', name: 'Hotfrog', priority: 'Low', addUrl: 'https://www.hotfrog.com/', searchUrl: 'https://www.hotfrog.com/search/' }
  ];

  // --- STATS BAR ---
  const statsBar = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginBottom: '12px', flexShrink: '0', flexWrap: 'wrap' } });
  content.appendChild(statsBar);

  // --- TABLE CONTAINER ---
  const tableContainer = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.lg, background: 'var(--gdi-surface)' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(tableContainer);

  const getStatusColor = (status) => {
    if (status === 'Listed') return 'var(--gdi-success)';
    if (status === 'Pending') return 'var(--gdi-warning)';
    if (status === 'Missing') return 'var(--gdi-error)';
    return 'var(--gdi-text-muted)';
  };

  const getPriorityColor = (p) => {
    if (p === 'Critical') return 'var(--gdi-error)';
    if (p === 'High') return 'var(--gdi-warning)';
    if (p === 'Medium') return 'var(--gdi-info)';
    return 'var(--gdi-text-muted)';
  };

  // Scoped to the current domain being audited
  const storageKey = `citations_${domain}`;

  chrome.storage.local.get([storageKey], (res) => {
    const savedStatus = res[storageKey] || {};

    const renderTable = () => {
      tableContainer.innerHTML = '';
      
      // Update Stats
      let listed = 0, pending = 0, missing = 0, unchecked = 0;
      directories.forEach(d => {
        const st = savedStatus[d.id] || 'Unchecked';
        if (st === 'Listed') listed++;
        else if (st === 'Pending') pending++;
        else if (st === 'Missing') missing++;
        else unchecked++;
      });

      statsBar.innerHTML = '';
      statsBar.appendChild(GDI.createBadge(`✅ Listed: ${listed}`, 'success'));
      statsBar.appendChild(GDI.createBadge(`⏳ Pending: ${pending}`, 'warning'));
      statsBar.appendChild(GDI.createBadge(`❌ Missing: ${missing}`, 'error'));
      statsBar.appendChild(GDI.createBadge(`⚪ Unchecked: ${unchecked}`, 'primary'));

      const table = GDI.createElement('table', { styles: { width: '100%', borderCollapse: 'collapse', fontSize: '13px' } });
      const thead = GDI.createElement('thead');
      const headerRow = GDI.createElement('tr', { styles: { background: 'var(--gdi-surface-secondary)', position: 'sticky', top: '0', zIndex: '1' } });
      
      ['Directory', 'Priority', 'Audit', 'Status', 'Build'].forEach(text => {
        const th = GDI.createElement('th', {
          styles: { padding: '10px 14px', textAlign: 'left', fontWeight: 'bold', color: 'var(--gdi-text-muted)', borderBottom: `2px solid var(--gdi-border)`, fontSize: '11px', textTransform: 'uppercase' },
          text
        });
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);

      const tbody = GDI.createElement('tbody');
      
      directories.forEach(dir => {
        const status = savedStatus[dir.id] || 'Unchecked';
        const row = GDI.createElement('tr', {
          styles: { borderBottom: `1px solid var(--gdi-border-light)`, transition: 'background 0.2s', background: status === 'Listed' ? 'var(--gdi-success-light)' : 'transparent' }
        });
        
        row.addEventListener('mouseenter', () => { if(status !== 'Listed') row.style.background = 'var(--gdi-surface-secondary)'; });
        row.addEventListener('mouseleave', () => { row.style.background = status === 'Listed' ? 'var(--gdi-success-light)' : 'transparent'; });

        // Directory
        row.appendChild(GDI.createElement('td', {
          styles: { padding: '12px 14px', fontWeight: 'bold', color: 'var(--gdi-text-primary)' },
          text: dir.name
        }));

        // Priority
        row.appendChild(GDI.createElement('td', {
          styles: { padding: '12px 14px' },
          html: `<span style="color: ${getPriorityColor(dir.priority)}; font-weight: bold; font-size: 11px;">${dir.priority}</span>`
        }));

        // Audit Search
        const tdSearch = GDI.createElement('td', { styles: { padding: '12px 14px' } });
        tdSearch.appendChild(GDI.createButton('🔍 Check', () => {
          const q = encodeURIComponent(`${nameInput.value.trim()} ${zipInput.value.trim()}`);
          window.open(`${dir.searchUrl}${q}`, '_blank');
        }, { variant: 'secondary', size: 'sm', fullWidth: false }));
        row.appendChild(tdSearch);

        // Status Dropdown
        const tdStatus = GDI.createElement('td', { styles: { padding: '12px 14px' } });
        const select = GDI.createElement('select', {
          styles: {
            padding: '4px 8px', borderRadius: '4px', border: `1.5px solid ${getStatusColor(status)}`,
            background: 'var(--gdi-surface)', color: getStatusColor(status), fontWeight: 'bold', fontSize: '12px', outline: 'none', cursor: 'pointer'
          }
        });
        
        ['Unchecked', 'Listed', 'Missing', 'Pending'].forEach(opt => {
          const option = GDI.createElement('option', { attrs: { value: opt }, text: opt });
          if (opt === status) option.selected = true;
          select.appendChild(option);
        });

        select.addEventListener('change', (e) => {
          savedStatus[dir.id] = e.target.value;
          chrome.storage.local.set({ [storageKey]: savedStatus }, () => {
            renderTable();
          });
        });
        tdStatus.appendChild(select);
        row.appendChild(tdStatus);

        // Build / Add Link
        const tdBuild = GDI.createElement('td', { styles: { padding: '12px 14px' } });
        const buildBtn = GDI.createButton('➕ Add', () => {
          window.open(dir.addUrl, '_blank');
        }, { variant: 'primary', size: 'sm', fullWidth: false });
        
        // Disable Add if already listed
        if(status === 'Listed') {
           buildBtn.disabled = true;
           buildBtn.style.opacity = '0.5';
        }
        tdBuild.appendChild(buildBtn);
        row.appendChild(tdBuild);

        tbody.appendChild(row);
      });

      table.appendChild(tbody);
      tableContainer.appendChild(table);
    };

    renderTable();

    // Export Actions
    const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0' } });
    
    actionRow.appendChild(GDI.createButton('📊 Export Audit CSV', () => {
      let csv = 'Directory,Priority,Status,Add URL\n';
      directories.forEach(d => {
        csv += `"${d.name}","${d.priority}","${savedStatus[d.id] || 'Unchecked'}","${d.addUrl}"\n`;
      });
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = url;
      a.download = `citation-audit-${domain}-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      GDI.showNotification('✅ CSV exported!', 'success');
    }, { variant: 'secondary' }));

    actionRow.appendChild(GDI.createButton('🔄 Reset Progress', () => {
      if (confirm(`Reset all citation progress for ${domain}?`)) {
        chrome.storage.local.remove(storageKey, () => {
          for(let k in savedStatus) delete savedStatus[k];
          renderTable();
          GDI.showNotification('Progress reset', 'info');
        });
      }
    }, { variant: 'danger' }));

    content.appendChild(actionRow);
  });

  const { close } = GDI.createModal('Local Citation Auditor', content, { width: '850px', maxWidth: '95vw' });
}


// ==================== TOOL: COLOR THEME EXTRACTOR ====================

function toolExtractColorTheme() {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '🎨 Color Theme Extractor',
    'Scanning page styles and calculating visual dominance...',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // Helper to convert rgb/rgba to HEX
  function rgbToHex(rgbStr) {
    if (!rgbStr || rgbStr === 'rgba(0, 0, 0, 0)' || rgbStr === 'transparent' || rgbStr === 'none') return null;
    
    const match = rgbStr.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/);
    if (!match) return null;
    
    // Ignore highly transparent colors
    if (match[4] && parseFloat(match[4]) < 0.1) return null;
    
    const r = parseInt(match[1]).toString(16).padStart(2, '0');
    const g = parseInt(match[2]).toString(16).padStart(2, '0');
    const b = parseInt(match[3]).toString(16).padStart(2, '0');
    return `#${r}${g}${b}`.toUpperCase();
  }

  // Calculate contrast to determine if text on this color should be black or white
  function getContrastYIQ(hexcolor) {
    if (!hexcolor) return '#000000';
    const r = parseInt(hexcolor.substring(1, 3), 16);
    const g = parseInt(hexcolor.substring(3, 5), 16);
    const b = parseInt(hexcolor.substring(5, 7), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? '#000000' : '#FFFFFF';
  }

  const colorScores = new Map(); // Tracks visual dominance (Area)
  const colorCounts = new Map(); // Tracks number of times used
  const elements = document.querySelectorAll('body *');

  // Scan the DOM
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    // Base area, minimum 1 to ensure tiny text/icons still get counted
    const area = Math.max((rect.width * rect.height), 1); 

    // Check normal element, ::before, and ::after
    ['', '::before', '::after'].forEach(pseudo => {
      const style = window.getComputedStyle(el, pseudo || null);
      if (!style) return;

      const colorsToExtract = [
        rgbToHex(style.backgroundColor),
        rgbToHex(style.color),
        style.borderWidth !== '0px' ? rgbToHex(style.borderColor) : null,
        rgbToHex(style.fill), // For SVGs
        rgbToHex(style.stroke) // For SVGs
      ];
      
      colorsToExtract.forEach(color => {
        if (color) {
          colorScores.set(color, (colorScores.get(color) || 0) + area);
          colorCounts.set(color, (colorCounts.get(color) || 0) + 1);
        }
      });
    });
  });

  // Remove generic greys/whites if they completely overpower the actual brand colors
  // (Optional: You can comment this block out if you want pure white/black included)
  const isBoringColor = (hex) => {
    return ['#FFFFFF', '#000000', '#111111', '#222222', '#EEEEEE', '#F8F9FA', '#F1F5F9'].includes(hex);
  };

  // Sort colors by visual dominance (Area score)
  const sortedColors = [...colorScores.entries()]
    .sort((a, b) => b[1] - a[1])
    // Move boring background colors to the bottom so brand colors pop up first
    .sort((a, b) => (isBoringColor(a[0]) ? 1 : 0) - (isBoringColor(b[0]) ? 1 : 0))
    .slice(0, 24); // Get top 24

  content.appendChild(createStatGrid([
    { label: 'Elements Scanned', value: elements.length.toLocaleString(), icon: '🔍' },
    { label: 'Unique Colors', value: colorScores.size.toLocaleString(), icon: '🎨', color: window.DESIGN_TOKENS.colors.success },
  ]));

  // Swatch Grid
  const grid = GDI.createElement('div', {
    styles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
      gap: '12px',
      marginTop: '20px'
    }
  });

  sortedColors.forEach(([hex, score], index) => {
    const textColor = getContrastYIQ(hex);
    const count = colorCounts.get(hex);
    
    const card = GDI.createElement('div', {
      styles: {
        background: 'var(--gdi-surface)',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.md,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: `all ${DT.transitions.fast}`,
        boxShadow: DT.shadows.xs
      }
    });

    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-2px)';
      card.style.boxShadow = DT.shadows.md;
      card.style.borderColor = window.DESIGN_TOKENS.colors.primary;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = DT.shadows.xs;
      card.style.borderColor = 'var(--gdi-border)';
    });

    card.addEventListener('click', () => {
      GDI.copyToClipboard(hex).then(() => {
        GDI.showNotification(`✅ Copied ${hex}`, 'success');
      });
    });

    // Color Box
    const colorBox = GDI.createElement('div', {
      styles: {
        height: '60px',
        width: '100%',
        backgroundColor: hex,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }
    });

    // Badge inside color box for Top 3 most dominant
    if (index < 3 && !isBoringColor(hex)) {
      colorBox.appendChild(GDI.createElement('span', {
        styles: {
          background: 'rgba(0,0,0,0.4)',
          color: '#fff',
          padding: '3px 8px',
          borderRadius: '12px',
          fontSize: '10px',
          fontWeight: 'bold',
          backdropFilter: 'blur(4px)'
        },
        text: `Dominant`
      }));
    }

    // Info area
    const infoBox = GDI.createElement('div', {
      styles: { padding: '10px', textAlign: 'center' },
      children: [
        GDI.createElement('div', {
          styles: {
            fontSize: DT.typography.sizes.md,
            fontWeight: DT.typography.weights.bold,
            fontFamily: DT.typography.fontMono,
            color: 'var(--gdi-text-primary)',
            marginBottom: '2px'
          },
          text: hex
        }),
        GDI.createElement('div', {
          styles: {
            fontSize: DT.typography.sizes.xs,
            color: 'var(--gdi-text-muted)'
          },
          text: `Used ${count} times`
        })
      ]
    });

    card.appendChild(colorBox);
    card.appendChild(infoBox);
    grid.appendChild(card);
  });

  content.appendChild(GDI.createSection('🎨 Visual Dominance Palette', [grid]));

  // Action Buttons
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px' } });

  btnRow.appendChild(GDI.createButton('📋 Copy All Hex Codes', () => {
    const hexList = sortedColors.map(c => c[0]).join('\n');
    GDI.copyToClipboard(hexList).then(() => GDI.showNotification(`✅ ${sortedColors.length} colors copied!`, 'success'));
  }, { variant: 'primary' }));

  btnRow.appendChild(GDI.createButton('📊 Export Palette (.txt)', () => {
    let txt = `Website Color Palette - ${window.location.hostname}\n${'='.repeat(40)}\n`;
    txt += `Sorted by visual dominance (Area Size & Usage Frequency)\n\n`;
    
    sortedColors.forEach(([hex, score], i) => {
      const timesUsed = colorCounts.get(hex);
      txt += `${i + 1}. ${hex} (Applied to ${timesUsed} elements)\n`;
    });
    
    const blob = new Blob([txt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = `palette-${window.location.hostname}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, { variant: 'secondary' }));

  content.appendChild(btnRow);

  const { close } = GDI.createModal('Website Color Theme', content, { width: '650px' });
}

// ==================== TOOL: TYPOGRAPHY INSPECTOR ====================

function toolExtractTypography() {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '🔤 Typography Inspector',
    'Extracting and analyzing all fonts used on this page...',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  const fonts = new Map();
  const elements = document.querySelectorAll('body *');

  elements.forEach(el => {
    // Only process elements that actually contain text
    if (!el.textContent.trim() || el.children.length === el.childNodes.length) return;

    const style = window.getComputedStyle(el);
    const rawFamily = style.fontFamily;
    
    // Get the primary font (first in the fallback list)
    const primaryFont = rawFamily.split(',')[0].replace(/['"]/g, '').trim();

    if (!fonts.has(primaryFont)) {
      fonts.set(primaryFont, {
        raw: rawFamily,
        weights: new Set(),
        sizes: new Set(),
        count: 0
      });
    }

    const fontData = fonts.get(primaryFont);
    fontData.count++;
    fontData.weights.add(style.fontWeight);
    fontData.sizes.add(style.fontSize);
  });

  const sortedFonts = [...fonts.entries()].sort((a, b) => b[1].count - a[1].count);

  content.appendChild(createStatGrid([
    { label: 'Text Elements', value: elements.length.toLocaleString(), icon: '📝' },
    { label: 'Unique Fonts', value: fonts.size, icon: '🔤', color: window.DESIGN_TOKENS.colors.primary }
  ]));

  const fontList = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }
  });

  sortedFonts.forEach(([name, data]) => {
    const card = GDI.createElement('div', {
      styles: {
        background: 'var(--gdi-surface)',
        border: `1px solid ${'var(--gdi-border)'}`,
        borderRadius: window.DESIGN_TOKENS.radii.lg,
        padding: '16px',
        boxShadow: DT.shadows.xs
      }
    });

    const header = GDI.createElement('div', {
      styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
      children: [
        GDI.createElement('div', {
          styles: { fontSize: '18px', fontWeight: 'bold', color: 'var(--gdi-text-primary)' },
          text: name
        }),
        GDI.createBadge(`Used ${data.count} times`, 'info')
      ]
    });

    // Font Preview
    const preview = GDI.createElement('div', {
      styles: {
        fontFamily: data.raw,
        fontSize: '24px',
        padding: '16px',
        background: 'var(--gdi-surface-secondary)',
        borderRadius: window.DESIGN_TOKENS.radii.md,
        border: `1px solid ${'var(--gdi-border-light)'}`,
        color: 'var(--gdi-text-primary)',
        marginBottom: '12px',
        wordBreak: 'break-word'
      },
      text: 'The quick brown fox jumps over the lazy dog'
    });

    const details = GDI.createElement('div', {
      styles: { display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--gdi-text-secondary)' },
      children: [
        GDI.createElement('span', { text: `📏 Sizes: ${[...data.sizes].sort().join(', ')}` }),
        GDI.createElement('span', { text: `⚖️ Weights: ${[...data.weights].sort().join(', ')}` })
      ]
    });

    card.appendChild(header);
    card.appendChild(preview);
    card.appendChild(details);
    fontList.appendChild(card);
  });

  content.appendChild(GDI.createSection('📐 Font Families', [fontList]));

  const { close } = GDI.createModal('Typography Inspector', content, { width: '700px' });
}

// ==================== TOOL: SOCIAL MEDIA CARD PREVIEW (UPGRADED) ====================

function toolSocialCardPreview() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '📱 Social Card Preview & Debugger',
    'Preview, debug, and optimize how your page looks when shared on social media',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // Extract current OG Data
  const getMeta = (property) => document.querySelector(`meta[property="${property}"], meta[name="${property}"]`)?.getAttribute('content') || '';

  const currentOgTitle = getMeta('og:title') || getMeta('twitter:title') || document.title || '';
  const currentOgDesc = getMeta('og:description') || getMeta('twitter:description') || getMeta('description') || '';
  const currentOgImage = getMeta('og:image') || getMeta('twitter:image') || '';
  const domain = window.location.hostname.replace('www.', '').toLowerCase();

  // --- LIVE EDITING INPUTS ---
  const editorSection = GDI.createElement('div', {
    styles: { display: 'flex', gap: '12px', marginBottom: '16px', flexShrink: '0', flexWrap: 'wrap' }
  });

  const leftCol = GDI.createElement('div', { styles: { flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '12px' } });
  const rightCol = GDI.createElement('div', { styles: { flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '12px' } });

  const { wrapper: titleWrap, input: titleInput } = GDI.createInputField({ label: 'Title (og:title)', id: 'scp-title', defaultValue: currentOgTitle });
  const { wrapper: descWrap, textarea: descInput } = GDI.createTextarea({ label: 'Description (og:description)', id: 'scp-desc', defaultValue: currentOgDesc, rows: 3 });
  const { wrapper: imgWrap, input: imgInput } = GDI.createInputField({ label: 'Image URL (og:image)', id: 'scp-img', defaultValue: currentOgImage });

  titleWrap.style.marginBottom = '0';
  descWrap.style.marginBottom = '0';
  imgWrap.style.marginBottom = '0';

  const titleCount = GDI.createElement('div', { styles: { fontSize: '11px', textAlign: 'right', marginTop: '4px', fontWeight: 'bold' }});
  titleWrap.appendChild(titleCount);

  const descCount = GDI.createElement('div', { styles: { fontSize: '11px', textAlign: 'right', marginTop: '4px', fontWeight: 'bold' }});
  descWrap.appendChild(descCount);

  leftCol.appendChild(titleWrap);
  leftCol.appendChild(imgWrap);
  rightCol.appendChild(descWrap);

  editorSection.appendChild(leftCol);
  editorSection.appendChild(rightCol);

  content.appendChild(GDI.createSection('✏️ Live Editor', [editorSection]));

  // --- PREVIEW RENDERER ---
  const previewScroll = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '24px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  // Facebook / LinkedIn Style Card
  const fbCard = GDI.createElement('div', {
    styles: {
      border: `1px solid var(--gdi-border)`,
      borderRadius: '8px', overflow: 'hidden',
      background: 'var(--gdi-surface)',
      maxWidth: '500px', margin: '0 auto',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)' // Soft shadow independent of theme
    }
  });

  const fbImage = GDI.createElement('div', {
    styles: {
      width: '100%', height: '260px',
      background: 'var(--gdi-surface-tertiary)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--gdi-text-muted)', fontSize: '14px',
      backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
    }
  });

  const fbText = GDI.createElement('div', {
    styles: { padding: '12px 16px', background: 'var(--gdi-surface-secondary)' },
    children: [
      GDI.createElement('div', { styles: { fontSize: '12px', color: 'var(--gdi-text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }, text: domain }),
      GDI.createElement('div', { attrs: { id: 'fb-title' }, styles: { fontSize: '16px', fontWeight: 'bold', color: 'var(--gdi-text-primary)', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }),
      GDI.createElement('div', { attrs: { id: 'fb-desc' }, styles: { fontSize: '14px', color: 'var(--gdi-text-secondary)', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' } })
    ]
  });

  fbCard.appendChild(fbImage);
  fbCard.appendChild(fbText);
  previewScroll.appendChild(GDI.createSection('📘 Facebook / LinkedIn / Slack', [fbCard]));

  // Twitter Style Card (Large)
  const twCard = GDI.createElement('div', {
    styles: {
      border: `1px solid var(--gdi-border)`,
      borderRadius: '16px', overflow: 'hidden',
      background: 'var(--gdi-surface)',
      maxWidth: '500px', margin: '0 auto',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }
  });

  const twImage = GDI.createElement('div', {
    styles: {
      width: '100%', height: '260px',
      background: 'var(--gdi-surface-tertiary)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--gdi-text-muted)', fontSize: '14px',
      borderBottom: `1px solid var(--gdi-border)`,
      backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
    }
  });

  const twText = GDI.createElement('div', {
    styles: { padding: '12px 16px', background: 'var(--gdi-surface)' },
    children: [
      GDI.createElement('div', { attrs: { id: 'tw-title' }, styles: { fontSize: '15px', color: 'var(--gdi-text-primary)', fontWeight: 'bold', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }),
      GDI.createElement('div', { attrs: { id: 'tw-desc' }, styles: { fontSize: '15px', color: 'var(--gdi-text-secondary)', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }),
      GDI.createElement('div', { styles: { fontSize: '15px', color: 'var(--gdi-text-muted)' }, text: domain })
    ]
  });

  twCard.appendChild(twImage);
  twCard.appendChild(twText);
  previewScroll.appendChild(GDI.createSection('🐦 X (Twitter)', [twCard]));

  content.appendChild(previewScroll);

  // --- DIAGNOSTICS WARNINGS ---
  const missingTags = [];
  if (!getMeta('og:title')) missingTags.push('og:title');
  if (!getMeta('og:description')) missingTags.push('og:description');
  if (!getMeta('og:image')) missingTags.push('og:image');
  if (!getMeta('og:url')) missingTags.push('og:url');
  if (!getMeta('twitter:card')) missingTags.push('twitter:card');

  if (missingTags.length > 0) {
    content.appendChild(GDI.createElement('div', {
      styles: { 
        padding: '12px 16px', background: 'var(--gdi-warning-light)', 
        border: '1px solid var(--gdi-warning)', color: '#92400E', 
        borderRadius: window.DESIGN_TOKENS.radii.md, marginTop: '16px', 
        fontSize: '13px', flexShrink: '0' 
      },
      html: `<strong>⚠️ Missing Tags:</strong> This page is missing <code style="background:rgba(255,255,255,0.5);padding:2px 4px;border-radius:4px;">${missingTags.join(', ')}</code>. Social platforms will be forced to guess your content.`
    }));
  }

  // --- LOGIC ---
  const updatePreview = () => {
    const title = titleInput.value.trim();
    const desc = descInput.value.trim();
    const imgUrl = imgInput.value.trim();

    // Update counts
    titleCount.textContent = `${title.length} / 60`;
    titleCount.style.color = title.length > 60 ? 'var(--gdi-error)' : title.length > 0 ? 'var(--gdi-success)' : 'var(--gdi-text-muted)';
    
    descCount.textContent = `${desc.length} / 110`; // FB commonly truncates around 110-120 in this view
    descCount.style.color = desc.length > 120 ? 'var(--gdi-warning)' : desc.length > 0 ? 'var(--gdi-success)' : 'var(--gdi-text-muted)';

    // Update FB
    content.querySelector('#fb-title').textContent = title || 'Page Title';
    content.querySelector('#fb-desc').textContent = desc || 'Description will appear here...';
    fbImage.style.backgroundImage = imgUrl ? `url("${imgUrl}")` : 'none';
    fbImage.textContent = imgUrl ? '' : 'No image provided';

    // Update TW
    content.querySelector('#tw-title').textContent = title || 'Page Title';
    content.querySelector('#tw-desc').textContent = desc || 'Description will appear here...';
    twImage.style.backgroundImage = imgUrl ? `url("${imgUrl}")` : 'none';
    twImage.textContent = imgUrl ? '' : 'No image provided';
  };

  titleInput.addEventListener('input', updatePreview);
  descInput.addEventListener('input', updatePreview);
  imgInput.addEventListener('input', updatePreview);

  // Initial Update
  updatePreview();

  // Action Button
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0' }});
  btnRow.appendChild(GDI.createButton('📋 Copy Optimized Meta Tags', () => {
    const tags = `<meta property="og:type" content="website">
<meta property="og:url" content="${window.location.href.split('#')[0]}">
<meta property="og:title" content="${titleInput.value.replace(/"/g, '&quot;')}">
<meta property="og:description" content="${descInput.value.replace(/"/g, '&quot;')}">
<meta property="og:image" content="${imgInput.value}">

<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${window.location.href.split('#')[0]}">
<meta property="twitter:title" content="${titleInput.value.replace(/"/g, '&quot;')}">
<meta property="twitter:description" content="${descInput.value.replace(/"/g, '&quot;')}">
<meta property="twitter:image" content="${imgInput.value}">`;
    
    GDI.copyToClipboard(tags).then(() => GDI.showNotification('✅ Meta tags copied!', 'success'));
  }, { variant: 'primary', fullWidth: true }));

  content.appendChild(btnRow);

  const { close } = GDI.createModal('Social Card Preview & Debugger', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: BULK IMAGE DOWNLOADER (PRO) ====================

function toolImageDownloader() {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '🖼️ Bulk Image Downloader',
    'Extract images, backgrounds, and media from this page',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // ─── EXTRACTION ENGINE ───
  const imageMap = new Map();
  
  // Helper: resolve relative URLs
  const resolveUrl = (url) => {
    try { return new URL(url, location.href).href; } 
    catch { return null; }
  };

  // Helper: extract filename
  const getFilename = (url) => {
    try {
      const pathname = new URL(url).pathname;
      const name = pathname.split('/').pop() || '';
      return name.split('?')[0].split('#')[0] || `image-${Math.random().toString(36).substring(7)}.jpg`;
    } catch { return 'image.jpg'; }
  };

  // Helper: dedupe key
  const keyOf = (src) => resolveUrl(src) || src;

  // 1. Standard <img> tags
  document.querySelectorAll('img').forEach(img => {
    const src = img.currentSrc || img.src || img.getAttribute('data-src') || 
                img.getAttribute('data-lazy-src') || img.getAttribute('data-original');
    if (src) {
      const url = resolveUrl(src);
      if (url && !url.includes('google-analytics') && !url.startsWith('data:')) {
        imageMap.set(keyOf(url), {
          src: url,
          width: img.naturalWidth || img.width || 0,
          height: img.naturalHeight || img.height || 0,
          alt: img.alt || '',
          type: 'img',
          element: img
        });
      }
    }
  });

  // 2. <picture> / srcset
  document.querySelectorAll('source[srcset], img[srcset]').forEach(el => {
    const srcset = el.getAttribute('srcset');
    if (srcset) {
      const candidates = srcset.split(',').map(s => {
        const [url, w = '1x'] = s.trim().split(' ');
        const descriptor = parseFloat(w.replace(/[wx]/, '')) || 1;
        return { url: resolveUrl(url), descriptor };
      }).filter(c => c.url);
      
      if (candidates.length) {
        const best = candidates.reduce((a, b) => a.descriptor > b.descriptor ? a : b);
        if (!imageMap.has(keyOf(best.url))) {
          imageMap.set(keyOf(best.url), {
            src: best.url,
            width: 0, height: 0,
            alt: el.alt || '',
            type: 'srcset'
          });
        }
      }
    }
  });

  // 3. CSS Background images (Supports multiple backgrounds)
  const checkedNodes = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  while (walker.nextNode()) {
    const el = walker.currentNode;
    if (checkedNodes.has(el)) continue;
    checkedNodes.add(el);
    
    const style = window.getComputedStyle(el);
    const bg = style.backgroundImage;
    if (bg && bg !== 'none') {
      // Use matchAll to catch multiple comma-separated background images
      const matches = [...bg.matchAll(/url\(["']?(.*?)["']?\)/g)];
      matches.forEach(match => {
        const url = resolveUrl(match[1]);
        if (url && !url.startsWith('data:') && !imageMap.has(keyOf(url))) {
          const rect = el.getBoundingClientRect();
          if (rect.width > 50 && rect.height > 50) {
            imageMap.set(keyOf(url), {
              src: url,
              width: Math.round(rect.width),
              height: Math.round(rect.height),
              alt: '',
              type: 'background',
              element: el
            });
          }
        }
      });
    }
  }

  // 4. Video posters
  document.querySelectorAll('video[poster]').forEach(v => {
    const url = resolveUrl(v.poster);
    if (url && !imageMap.has(keyOf(url))) {
      imageMap.set(keyOf(url), {
        src: url, width: v.videoWidth || 0, height: v.videoHeight || 0,
        alt: 'Video poster', type: 'poster'
      });
    }
  });

  let validImages = Array.from(imageMap.values());

  // ─── STATS BAR ───
  const statsContainer = GDI.createElement('div');
  const updateStats = () => {
    const selected = validImages.filter(i => i._selected).length;
    statsContainer.innerHTML = '';
    statsContainer.appendChild(createStatGrid([
      { label: 'Images Found', value: validImages.length.toString(), icon: '📸', color: window.DESIGN_TOKENS.colors.warning },
      { label: 'Selected', value: selected.toString(), icon: '☑️', color: window.DESIGN_TOKENS.colors.primary }
    ]));
  };
  updateStats();
  content.appendChild(statsContainer);

  // ─── TOOLBAR: FILTER + ACTIONS ───
  const toolbar = GDI.createElement('div', {
    styles: {
      display: 'flex', gap: '12px', marginTop: '16px', marginBottom: '12px',
      flexWrap: 'wrap', alignItems: 'center',
      padding: '12px', background: 'var(--gdi-surface)', borderRadius: window.DESIGN_TOKENS.radii.md,
      border: `1px solid ${'var(--gdi-border)'}`, position: 'sticky', top: '0', zIndex: '10'
    }
  });

  const searchInput = GDI.createElement('input', {
    attrs: { type: 'text', placeholder: '🔍 Search filenames/alt text...' },
    styles: {
      flex: '1', minWidth: '180px', padding: '8px 12px', borderRadius: window.DESIGN_TOKENS.radii.sm,
      border: `1px solid ${'var(--gdi-border)'}`, background: 'var(--gdi-surface-secondary)',
      color: 'var(--gdi-text-primary)', fontSize: '13px', outline: 'none'
    }
  });

  const minSizeSelect = GDI.createElement('select', {
    styles: {
      padding: '8px', borderRadius: window.DESIGN_TOKENS.radii.sm, border: `1px solid ${'var(--gdi-border)'}`,
      background: 'var(--gdi-surface-secondary)', color: 'var(--gdi-text-primary)', fontSize: '13px', cursor: 'pointer'
    },
    children: [
      GDI.createElement('option', { attrs: { value: '0' }, text: 'All sizes' }),
      GDI.createElement('option', { attrs: { value: '100' }, text: '≥100px' }),
      GDI.createElement('option', { attrs: { value: '300' }, text: '≥300px' }),
      GDI.createElement('option', { attrs: { value: '500' }, text: '≥500px' }),
      GDI.createElement('option', { attrs: { value: '1000' }, text: '≥1000px' })
    ]
  });

  const sortSelect = GDI.createElement('select', {
    styles: {
      padding: '8px', borderRadius: window.DESIGN_TOKENS.radii.sm, border: `1px solid ${'var(--gdi-border)'}`,
      background: 'var(--gdi-surface-secondary)', color: 'var(--gdi-text-primary)', fontSize: '13px', cursor: 'pointer'
    },
    children: [
      GDI.createElement('option', { attrs: { value: 'default' }, text: 'Default order' }),
      GDI.createElement('option', { attrs: { value: 'largest' }, text: 'Largest first' }),
      GDI.createElement('option', { attrs: { value: 'smallest' }, text: 'Smallest first' }),
      GDI.createElement('option', { attrs: { value: 'name' }, text: 'Name (A-Z)' })
    ]
  });

  const btnStyle = { variant: 'secondary', size: 'sm' };
  const selectAllBtn = GDI.createButton('Select All', null, btnStyle);
  const deselectAllBtn = GDI.createButton('Deselect', null, btnStyle);
  const downloadSelectedBtn = GDI.createButton('⬇️ Download Selected', null, { variant: 'primary', size: 'sm' });
  downloadSelectedBtn.style.fontWeight = 'bold';

  toolbar.appendChild(searchInput);
  toolbar.appendChild(minSizeSelect);
  toolbar.appendChild(sortSelect);
  toolbar.appendChild(selectAllBtn);
  toolbar.appendChild(deselectAllBtn);
  toolbar.appendChild(downloadSelectedBtn);
  content.appendChild(toolbar);

  // ─── GRID CONTAINER ───
  const grid = GDI.createElement('div', {
    styles: {
      display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
      gap: '16px', maxHeight: '55vh', overflowY: 'auto', padding: '4px', minHeight: '100px'
    }
  });
  content.appendChild(grid);

  // ─── RENDER FUNCTION ───
  const renderGrid = () => {
    grid.innerHTML = '';
    const query = searchInput.value.toLowerCase();
    const minSize = parseInt(minSizeSelect.value) || 0;
    const sortMode = sortSelect.value;

    let filtered = validImages.filter(img => {
      const name = getFilename(img.src).toLowerCase();
      const alt = (img.alt || '').toLowerCase();
      const matchesSearch = !query || name.includes(query) || alt.includes(query);
      const matchesSize = Math.max(img.width, img.height) >= minSize;
      return matchesSearch && matchesSize;
    });

    if (sortMode === 'largest') {
      filtered.sort((a, b) => (b.width * b.height) - (a.width * a.height));
    } else if (sortMode === 'smallest') {
      filtered.sort((a, b) => (a.width * a.height) - (b.width * b.height));
    } else if (sortMode === 'name') {
      filtered.sort((a, b) => getFilename(a.src).localeCompare(getFilename(b.src)));
    }

    if (filtered.length === 0) {
      grid.appendChild(GDI.createElement('div', {
        styles: { gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--gdi-text-secondary)', fontSize: '14px' },
        text: 'No images match your filters.'
      }));
      return;
    }

    filtered.forEach((imgData, index) => {
      const card = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)',
          border: `1px solid ${imgData._selected ? window.DESIGN_TOKENS.colors.primary : 'var(--gdi-border)'}`,
          borderRadius: window.DESIGN_TOKENS.radii.md, overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
          transition: 'box-shadow 0.2s, border-color 0.2s',
          boxShadow: imgData._selected ? `0 0 0 2px ${window.DESIGN_TOKENS.colors.primary}20` : 'none',
          position: 'relative'
        }
      });

      const checkbox = GDI.createElement('input', {
        attrs: { type: 'checkbox', checked: !!imgData._selected },
        styles: { position: 'absolute', top: '8px', left: '8px', zIndex: '2', width: '18px', height: '18px', cursor: 'pointer', accentColor: window.DESIGN_TOKENS.colors.primary }
      });
      checkbox.addEventListener('change', (e) => {
        imgData._selected = e.target.checked;
        renderGrid(); 
        updateStats();
      });
      card.appendChild(checkbox);

      const preview = GDI.createElement('div', {
        styles: {
          height: '130px', width: '100%', background: '#F1F5F9', borderBottom: `1px solid ${'var(--gdi-border)'}`,
          cursor: 'zoom-in', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
        }
      });

      const thumb = GDI.createElement('img', {
        attrs: { src: imgData.src, loading: 'lazy' },
        styles: { maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }
      });
      thumb.onerror = () => {
        thumb.style.display = 'none';
        preview.innerHTML = '<span style="font-size:24px;opacity:0.3">🖼️</span>';
        preview.style.background = '#E2E8F0';
      };
      preview.appendChild(thumb);
      preview.addEventListener('click', () => openLightbox(imgData));
      card.appendChild(preview);

      const info = GDI.createElement('div', {
        styles: { padding: '10px', fontSize: '11px', color: 'var(--gdi-text-secondary)', flex: '1', minHeight: '0' }
      });

      const filename = getFilename(imgData.src);
      info.appendChild(GDI.createElement('div', { 
        attrs: { title: filename },
        styles: { fontWeight: '600', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--gdi-text-primary)' }, 
        text: filename 
      }));

      const metaEl = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '4px' } });
      metaEl.appendChild(GDI.createElement('span', { text: (imgData.width && imgData.height) ? `${imgData.width}×${imgData.height}` : 'Size unknown' }));
      
      if (imgData.type !== 'img') {
        metaEl.appendChild(GDI.createElement('span', {
          text: imgData.type,
          styles: { fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.5px', padding: '2px 6px', borderRadius: '4px', background: 'var(--gdi-border)', color: 'var(--gdi-text-secondary)' }
        }));
      }

      info.appendChild(metaEl);
      card.appendChild(info);

      const dlBtn = GDI.createButton('⬇️ Save', () => downloadImage(imgData, index), { variant: 'secondary', size: 'sm' });
      dlBtn.style.borderRadius = '0';
      dlBtn.style.borderLeft = 'none';
      dlBtn.style.borderRight = 'none';
      dlBtn.style.borderBottom = 'none';
      dlBtn.style.width = '100%';

      card.appendChild(dlBtn);
      grid.appendChild(card);
    });
  };

  // ─── DOWNLOAD LOGIC ───
  const downloadImage = async (imgData, index) => {
    const filename = getFilename(imgData.src) || `image-${index + 1}.jpg`;
    
    try {
      const resp = await fetch(imgData.src, { mode: 'cors', credentials: 'omit' });
      if (!resp.ok) throw new Error('HTTP error');
      const blob = await resp.blob();
      triggerDownload(blob, filename);
    } catch (e) {
      // If CORS blocks the fetch, we cannot use fetch or canvas safely.
      // The only bulletproof fallback is to open it in a new tab or use chrome.downloads API.
      window.open(imgData.src, '_blank');
    }
  };

  const triggerDownload = (blob, filename) => {
    const url = window.URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, 100);
  };

  const downloadSelected = async () => {
    const selected = validImages.filter(i => i._selected);
    if (!selected.length) {
      GDI.showNotification('⚠️ No images selected.', 'warning');
      return;
    }

    downloadSelectedBtn.textContent = '⏳ Downloading...';
    downloadSelectedBtn.disabled = true;

    for (let i = 0; i < selected.length; i++) {
      const img = selected[i];
      downloadSelectedBtn.textContent = `⏳ ${i + 1}/${selected.length}...`;
      await downloadImage(img, validImages.indexOf(img));
      // Extended delay to prevent browser triggering the "Multiple files" warning block
      await new Promise(r => setTimeout(r, 600));
    }

    downloadSelectedBtn.textContent = '⬇️ Download Selected';
    downloadSelectedBtn.disabled = false;
  };

  // ─── LIGHTBOX ───
  const openLightbox = (imgData) => {
    const overlay = GDI.createElement('div', {
      styles: {
        position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.9)',
        zIndex: '99999', display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', padding: '20px', cursor: 'zoom-out'
      }
    });

    const fullImg = GDI.createElement('img', {
      attrs: { src: imgData.src },
      styles: { 
        maxWidth: '90vw', maxHeight: '80vh', objectFit: 'contain',
        borderRadius: window.DESIGN_TOKENS.radii.md, boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
      }
    });

    const caption = GDI.createElement('div', {
      styles: { color: '#fff', marginTop: '16px', fontSize: '14px', textAlign: 'center', maxWidth: '80vw', overflow: 'hidden', textOverflow: 'ellipsis' },
      text: `${getFilename(imgData.src)} ${imgData.width ? `• ${imgData.width}×${imgData.height}` : ''}`
    });

    overlay.appendChild(fullImg);
    overlay.appendChild(caption);
    overlay.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });
  };

  // ─── EVENT BINDINGS ───
  searchInput.addEventListener('input', renderGrid);
  minSizeSelect.addEventListener('change', renderGrid);
  sortSelect.addEventListener('change', renderGrid);
  
  selectAllBtn.addEventListener('click', () => {
    validImages.forEach(i => i._selected = true);
    renderGrid();
    updateStats();
  });
  
  deselectAllBtn.addEventListener('click', () => {
    validImages.forEach(i => i._selected = false);
    renderGrid();
    updateStats();
  });
  
  downloadSelectedBtn.addEventListener('click', downloadSelected);

  renderGrid();

  const { close, modal } = GDI.createModal('Image Downloader', content, { width: '850px' });
  
  document.addEventListener('keydown', function escModal(e) {
    if (e.key === 'Escape') {
      if (!document.querySelector('div[style*="z-index: 99999"]')) {
        close();
        document.removeEventListener('keydown', escModal);
      }
    }
  });
}

// ==================== TOOL: CLEAR SITE DATA (UPGRADED) ====================
async function toolClearSiteData() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', maxHeight: '80vh' } });

  content.appendChild(GDI.createToolHeader(
    '🧹 Advanced Site Data Cleaner',
    'Analyze and selectively remove stored data for this website',
    'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)'
  ));

  // ─── LIVE DATA GATHERING ───
  let storageUsage = 'Calculating...';
  let cookieCount = 0;
  let localCount = 0;
  let sessionCount = 0;

  try {
    cookieCount = document.cookie ? document.cookie.split(';').length : 0;
    localCount = window.localStorage ? localStorage.length : 0;
    sessionCount = window.sessionStorage ? sessionStorage.length : 0;
    
    if (navigator.storage && navigator.storage.estimate) {
      const estimate = await navigator.storage.estimate();
      storageUsage = estimate.usage > 0 ? GDI.formatFileSize(estimate.usage) : '0 B';
    } else {
      storageUsage = 'Unknown';
    }
  } catch(e) {
    console.warn("Storage access restricted", e);
  }

  // ─── STATS PANEL ───
  const statsPanel = GDI.createSection('📊 Current Storage Footprint', [
    GDI.createElement('div', {
      styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px' },
      children: [
        GDI.createStatCard({ label: 'Storage Used', value: storageUsage, icon: '💽', color: 'var(--gdi-error)' }),
        GDI.createStatCard({ label: 'Active Cookies', value: cookieCount.toString(), icon: '🍪', color: 'var(--gdi-warning)' }),
        GDI.createStatCard({ label: 'Local Items', value: localCount.toString(), icon: '💾', color: 'var(--gdi-info)' }),
        GDI.createStatCard({ label: 'Session Items', value: sessionCount.toString(), icon: '📋', color: 'var(--gdi-success)' })
      ]
    })
  ]);
  content.appendChild(statsPanel);

  // Info banner
  const banner = GDI.createElement('div', {
    styles: {
      background: 'var(--gdi-error-light)', border: `1px solid var(--gdi-error)`,
      borderRadius: window.DESIGN_TOKENS.radii.md, padding: '12px 16px', marginBottom: '20px',
      fontSize: '13px', color: '#991B1B', lineHeight: '1.5', flexShrink: '0'
    },
    text: '⚠️ This action cannot be undone. You will be logged out of this site and any unsaved work or local preferences may be lost.'
  });
  content.appendChild(banner);

  // ─── STATE (Smart Defaults based on what exists) ───
  const selected = {
    cookies: cookieCount > 0,
    localStorage: localCount > 0,
    sessionStorage: sessionCount > 0,
    indexedDB: true,
    cache: true,
    serviceWorkers: true,
    reload: true
  };

  // ─── CHECKBOX GRID ───
  const gridWrapper = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', marginBottom: '16px', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  const grid = GDI.createElement('div', {
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }
  });

  const createToggle = (key, label, description, icon) => {
    const row = GDI.createElement('label', {
      styles: {
        display: 'flex', alignItems: 'flex-start', gap: '12px',
        padding: '14px', borderRadius: window.DESIGN_TOKENS.radii.md,
        border: `1px solid ${selected[key] ? 'var(--gdi-primary)' : 'var(--gdi-border)'}`,
        background: selected[key] ? 'var(--gdi-primary-light)' : 'var(--gdi-surface)',
        cursor: 'pointer', transition: 'all 0.2s', userSelect: 'none'
      }
    });

    // Handle dark mode contrast for selected backgrounds dynamically
    if (selected[key]) row.style.backgroundColor = 'color-mix(in srgb, var(--gdi-primary) 10%, transparent)';

    const checkbox = GDI.createElement('input', {
      attrs: { type: 'checkbox', checked: selected[key] },
      styles: { width: '18px', height: '18px', marginTop: '2px', accentColor: 'var(--gdi-primary)', cursor: 'pointer' }
    });

    const textWrap = GDI.createElement('div', { styles: { flex: '1' } });
    const title = GDI.createElement('div', { 
      styles: { fontWeight: '600', fontSize: '14px', color: 'var(--gdi-text-primary)', marginBottom: '2px' },
      text: `${icon} ${label}` 
    });
    const desc = GDI.createElement('div', { 
      styles: { fontSize: '12px', color: 'var(--gdi-text-secondary)', lineHeight: '1.4' },
      text: description 
    });

    textWrap.appendChild(title);
    textWrap.appendChild(desc);
    row.appendChild(checkbox);
    row.appendChild(textWrap);

    row.addEventListener('click', (e) => {
      if (e.target !== checkbox) checkbox.checked = !checkbox.checked;
      selected[key] = checkbox.checked;
      
      row.style.borderColor = selected[key] ? 'var(--gdi-primary)' : 'var(--gdi-border)';
      if (selected[key]) {
        row.style.backgroundColor = 'color-mix(in srgb, var(--gdi-primary) 10%, transparent)';
      } else {
        row.style.background = 'var(--gdi-surface)';
      }
    });

    return row;
  };

  grid.appendChild(createToggle('cookies', 'Cookies', `Login sessions, preferences (${cookieCount} found)`, '🍪'));
  grid.appendChild(createToggle('localStorage', 'Local Storage', `Persistent key-value data (${localCount} items)`, '💾'));
  grid.appendChild(createToggle('sessionStorage', 'Session Storage', `Temporary tab-specific data (${sessionCount} items)`, '📋'));
  grid.appendChild(createToggle('indexedDB', 'IndexedDB', 'Databases, offline app data, large structured storage', '🗄️'));
  grid.appendChild(createToggle('cache', 'Cache Storage', 'Cached assets, offline pages, service worker caches', '⚡'));
  grid.appendChild(createToggle('serviceWorkers', 'Service Workers', 'Background scripts, push notifications, offline functionality', '🔧'));

  gridWrapper.appendChild(grid);
  content.appendChild(gridWrapper);

  // Reload toggle
  const reloadWrap = GDI.createElement('label', {
    styles: {
      display: 'flex', alignItems: 'center', gap: '10px',
      padding: '12px', borderRadius: window.DESIGN_TOKENS.radii.sm,
      background: 'var(--gdi-surface-secondary)', border: `1px solid var(--gdi-border)`,
      cursor: 'pointer', marginBottom: '16px', userSelect: 'none', flexShrink: '0'
    }
  });
  const reloadCheckbox = GDI.createElement('input', {
    attrs: { type: 'checkbox', checked: selected.reload },
    styles: { width: '16px', height: '16px', accentColor: 'var(--gdi-primary)', cursor: 'pointer' }
  });
  reloadWrap.appendChild(reloadCheckbox);
  reloadWrap.appendChild(GDI.createElement('span', {
    styles: { fontSize: '13px', color: 'var(--gdi-text-primary)' },
    text: '🔄 Auto-Reload page after clearing (recommended for full effect)'
  }));
  reloadWrap.addEventListener('click', (e) => {
    if (e.target !== reloadCheckbox) reloadCheckbox.checked = !reloadCheckbox.checked;
    selected.reload = reloadCheckbox.checked;
  });
  content.appendChild(reloadWrap);

  // ─── PROGRESS LOG ───
  const logContainer = GDI.createElement('div', {
    styles: {
      background: '#0F172A', borderRadius: window.DESIGN_TOKENS.radii.md, padding: '14px',
      fontFamily: 'monospace', fontSize: '12px', color: '#94A3B8',
      maxHeight: '180px', overflowY: 'auto', marginBottom: '16px',
      lineHeight: '1.6', display: 'none', flexShrink: '0',
      border: '1px solid #1E293B'
    }
  });
  content.appendChild(logContainer);

  const log = (msg, type = 'info') => {
    const line = GDI.createElement('div', {
      styles: {
        color: type === 'success' ? '#4ADE80' : type === 'error' ? '#F87171' : type === 'warn' ? '#FBBF24' : '#94A3B8',
        marginBottom: '4px'
      },
      html: `> ${msg}`
    });
    logContainer.appendChild(line);
    logContainer.scrollTop = logContainer.scrollHeight;
  };

  // ─── ACTION BUTTONS ───
  const btnRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '12px', justifyContent: 'flex-end', flexShrink: '0' }
  });

  const clearBtn = GDI.createButton('🧹 Purge Selected Data', null, { variant: 'danger', size: 'md', fullWidth: false });
  clearBtn.style.fontWeight = 'bold';
  const cancelBtn = GDI.createButton('Cancel', null, { variant: 'secondary', size: 'md', fullWidth: false });

  btnRow.appendChild(cancelBtn);
  btnRow.appendChild(clearBtn);
  content.appendChild(btnRow);

  // ─── MODAL ───
  const { close } = GDI.createModal('Clear Site Data', content, { width: '650px', maxWidth: '95vw' });

  cancelBtn.addEventListener('click', close);

  // ─── CLEAR LOGIC ───
  clearBtn.addEventListener('click', async () => {
    const anySelected = Object.entries(selected).some(([k, v]) => v && k !== 'reload');
    if (!anySelected) {
      GDI.showNotification('⚠️ Select at least one data type to clear.', 'warning');
      return;
    }

    // Confirm for destructive actions
    if (selected.cookies || selected.indexedDB) {
      if (!confirm(`⚠️ You are about to permanently delete local data for ${window.location.hostname}. This will log you out. Continue?`)) return;
    }

    clearBtn.disabled = true;
    clearBtn.textContent = '⏳ Purging Data...';
    logContainer.style.display = 'block';
    logContainer.innerHTML = '';
    
    // Hide grid to make room for logs
    gridWrapper.style.display = 'none';
    statsPanel.style.display = 'none';
    banner.style.display = 'none';

    log(`Starting deep purge for <strong>${window.location.hostname}</strong>...`, 'info');

    let errors = [];
    let clearedCount = 0;

    // 1. Local Storage
    if (selected.localStorage) {
      try {
        const count = localStorage.length;
        localStorage.clear();
        log(`LocalStorage purged (${count} items removed)`, 'success');
        clearedCount++;
      } catch (e) {
        log(`LocalStorage failed: ${e.message}`, 'error');
        errors.push('LocalStorage');
      }
    }

    // 2. Session Storage
    if (selected.sessionStorage) {
      try {
        const count = sessionStorage.length;
        sessionStorage.clear();
        log(`SessionStorage purged (${count} items removed)`, 'success');
        clearedCount++;
      } catch (e) {
        log(`SessionStorage failed: ${e.message}`, 'error');
        errors.push('SessionStorage');
      }
    }

    // 3. Cookies (comprehensive domain/path clearing)
    if (selected.cookies) {
      try {
        const cookies = document.cookie.split("; ").filter(c => c);
        let clearedCookies = 0;
        
        for (const cookie of cookies) {
          const name = cookie.split("=")[0].trim();
          const domainParts = window.location.hostname.split(".");
          const pathParts = location.pathname.split('/').filter(Boolean);
          
          // Try clearing on all domain levels and paths
          while (domainParts.length > 0) {
            const domain = domainParts.join('.');
            const base = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; domain=${domain}; path=`;
            
            // Root path
            document.cookie = base + '/';
            
            // All sub-paths
            let currentPath = '';
            for (const part of pathParts) {
              currentPath += '/' + part;
              document.cookie = base + currentPath;
            }
            
            domainParts.shift();
          }
          
          // Also try without domain attribute
          document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
          clearedCookies++;
        }
        
        log(`Cookies deleted (${clearedCookies} total cookies expired)`, 'success');
        clearedCount++;
      } catch (e) {
        log(`Cookies failed: ${e.message}`, 'error');
        errors.push('Cookies');
      }
    }

    // 4. IndexedDB
    if (selected.indexedDB) {
      try {
        const databases = await window.indexedDB.databases?.() || [];
        let dbCount = 0;
        
        for (const dbInfo of databases) {
          if (dbInfo.name) {
            await new Promise((resolve, reject) => {
              const req = indexedDB.deleteDatabase(dbInfo.name);
              req.onsuccess = () => resolve();
              req.onerror = () => reject(new Error(req.error?.message || 'Unknown error'));
              req.onblocked = () => log(`  DB "${dbInfo.name}" blocked (close other tabs to force clear)`, 'warn');
            });
            log(`  Dropped IndexedDB: ${dbInfo.name}`, 'success');
            dbCount++;
          }
        }
        
        log(`IndexedDB purged (${dbCount} databases removed)`, dbCount > 0 ? 'success' : 'warn');
        clearedCount++;
      } catch (e) {
        log(`IndexedDB failed: ${e.message}`, 'error');
        errors.push('IndexedDB');
      }
    }

    // 5. Cache Storage
    if (selected.cache && 'caches' in window) {
      try {
        const cacheNames = await caches.keys();
        let cacheCount = 0;
        
        for (const name of cacheNames) {
          await caches.delete(name);
          log(`  Dropped Cache: ${name}`, 'success');
          cacheCount++;
        }
        
        log(`Cache Storage purged (${cacheCount} caches cleared)`, cacheCount > 0 ? 'success' : 'warn');
        clearedCount++;
      } catch (e) {
        log(`Cache Storage failed: ${e.message}`, 'error');
        errors.push('Cache Storage');
      }
    }

    // 6. Service Workers
    if (selected.serviceWorkers && 'serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        let swCount = 0;
        
        for (const reg of registrations) {
          await reg.unregister();
          log(`  Unregistered Worker: ${reg.scope}`, 'success');
          swCount++;
        }
        
        log(`Service Workers purged (${swCount} unregistered)`, swCount > 0 ? 'success' : 'warn');
        clearedCount++;
      } catch (e) {
        log(`Service Workers failed: ${e.message}`, 'error');
        errors.push('Service Workers');
      }
    }

    // ─── FINALIZE ───
    const success = errors.length === 0;
    
    if (success) {
      log('<strong>✅ All selected data successfully destroyed!</strong>', 'success');
      GDI.showNotification('🧹 Site data cleared successfully!', 'success');
    } else {
      log(`<strong>⚠️ Completed with errors:</strong> ${errors.join(', ')}`, 'warn');
      GDI.showNotification(`⚠️ Cleared with errors: ${errors.join(', ')}`, 'warning');
    }

    clearBtn.textContent = success ? '✅ Data Cleared' : '⚠️ Cleared with Warnings';
    
    if (selected.reload) {
      log('Reloading page in 3 seconds to apply changes...', 'info');
      setTimeout(() => window.location.reload(true), 3000);
    } else {
      setTimeout(() => {
        close();
      }, 4000);
    }
  });
}

// ==================== TOOL: MULTI-DEVICE EMULATOR ====================

function toolMultiDeviceTester() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', gap: '16px' }
  });

  content.appendChild(GDI.createToolHeader(
    '📱 Multi-Device Emulator',
    'Test responsive design across different breakpoints simultaneously.',
    'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)'
  ));

  const url = window.location.href;

  // Device specifications
  const devices = [
    { id: 'mobile', name: 'Mobile (iPhone 14)', w: 390, h: 844, scale: 0.65, type: 'phone' },
    { id: 'tablet', name: 'Tablet (iPad Pro)', w: 834, h: 1112, scale: 0.45, type: 'tablet' },
    { id: 'desktop', name: 'Desktop (1080p)', w: 1920, h: 1080, scale: 0.28, type: 'monitor' }
  ];

  const dashboard = GDI.createElement('div', {
    styles: {
      display: 'flex', gap: '32px', flex: '1', overflowX: 'auto', overflowY: 'hidden',
      padding: '24px', background: 'var(--gdi-surface-secondary)', borderRadius: window.DESIGN_TOKENS.radii.lg,
      border: `1px solid ${'var(--gdi-border)'}`
    },
    attrs: { className: 'gdi-scrollbar' }
  });

  devices.forEach(dev => {
    const col = GDI.createElement('div', {
      styles: { display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 'fit-content' }
    });

    // Device Header (Title & Actions)
    const header = GDI.createElement('div', {
      styles: { display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '16px', alignItems: 'center' }
    });

    const title = GDI.createElement('div', {
      styles: { fontWeight: DT.typography.weights.bold, color: 'var(--gdi-text-primary)', fontSize: '14px' },
      text: dev.name
    });

    const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' } });

    // Rotate Button
    const rotateBtn = GDI.createButton('🔄', () => {
      // Swap dimensions
      const temp = dev.w;
      dev.w = dev.h;
      dev.h = temp;

      // Update UI elements
      frameContainer.style.width = `${dev.w * dev.scale}px`;
      frameContainer.style.height = `${dev.h * dev.scale}px`;
      iframe.style.width = `${dev.w}px`;
      iframe.style.height = `${dev.h}px`;
      dims.textContent = `${dev.w} × ${dev.h} px`;
    }, { variant: 'ghost', size: 'sm', fullWidth: false });
    rotateBtn.style.padding = '4px 8px';
    rotateBtn.title = 'Rotate Device';

    // Pop Out Button
    const popOutBtn = GDI.createButton('↗️ Pop Out', () => {
      window.open(url, `gdi_emu_${dev.id}`, `width=${dev.w},height=${dev.h},resizable=yes,scrollbars=yes`);
    }, { variant: 'secondary', size: 'sm', fullWidth: false });
    popOutBtn.style.padding = '4px 10px';

    actions.appendChild(rotateBtn);
    actions.appendChild(popOutBtn);
    header.appendChild(title);
    header.appendChild(actions);

    // Physical Device Frame (Bezels)
    const frameContainer = GDI.createElement('div', {
      styles: {
        width: `${dev.w * dev.scale}px`,
        height: `${dev.h * dev.scale}px`,
        border: dev.type === 'monitor' ? '12px solid #1E293B' : '14px solid #0F172A',
        borderBottomWidth: dev.type === 'monitor' ? '24px' : '14px',
        borderRadius: dev.type === 'monitor' ? '8px' : '32px',
        position: 'relative',
        boxShadow: DT.shadows.xl,
        backgroundColor: '#FFFFFF',
        transition: 'width 0.3s ease, height 0.3s ease',
        overflow: 'hidden' // Cuts off the scaled iframe bleed
      }
    });

    // Actual Iframe
    const iframe = GDI.createElement('iframe', {
      attrs: { src: url },
      styles: {
        width: `${dev.w}px`,
        height: `${dev.h}px`,
        border: 'none',
        transform: `scale(${dev.scale})`,
        transformOrigin: 'top left',
        position: 'absolute',
        top: '0',
        left: '0',
        transition: 'width 0.3s ease, height 0.3s ease'
      }
    });

    frameContainer.appendChild(iframe);

    // Dimensions Label
    const dims = GDI.createElement('div', {
      styles: { marginTop: '16px', fontSize: '12px', color: 'var(--gdi-text-muted)', fontFamily: DT.typography.fontMono, fontWeight: 'bold' },
      text: `${dev.w} × ${dev.h} px`
    });

    col.appendChild(header);
    col.appendChild(frameContainer);
    col.appendChild(dims);
    dashboard.appendChild(col);
  });

  content.appendChild(dashboard);

  // Fallback Warning
  const footer = GDI.createElement('div', {
    styles: { marginTop: '8px', fontSize: '12px', color: 'var(--gdi-text-muted)', textAlign: 'center', background: window.DESIGN_TOKENS.colors.warningLight, color: '#92400E', padding: '10px', borderRadius: window.DESIGN_TOKENS.radii.md }
  });
  footer.innerHTML = '<strong>Note:</strong> If the frames refuse to load, the website has strict <code style="background: rgba(0,0,0,0.1); padding: 2px 4px; border-radius: 4px;">X-Frame-Options</code> security enabled. Use the <strong>Pop Out</strong> buttons instead.';
  content.appendChild(footer);

  const { close } = GDI.createModal('Multi-Device Emulator', content, { width: '95vw', maxWidth: '1400px' });
}


// ==================== TOOL: BULK CURRENCY CONVERTER ====================

function toolBulkCurrencyConverter() {
  const content = GDI.createElement('div');

  content.appendChild(GDI.createToolHeader(
    '💱 Bulk Currency Converter',
    'Paste a list of numbers to convert them instantly',
    'linear-gradient(135deg, #10B981 0%, #047857 100%)'
  ));

  const currencies = [
    { value: 'usd', label: 'USD - US Dollar' },
    { value: 'eur', label: 'EUR - Euro' },
    { value: 'gbp', label: 'GBP - British Pound' },
    { value: 'php', label: 'PHP - Philippine Peso' },
    { value: 'aud', label: 'AUD - Australian Dollar' },
    { value: 'cad', label: 'CAD - Canadian Dollar' },
    { value: 'sgd', label: 'SGD - Singapore Dollar' },
    { value: 'jpy', label: 'JPY - Japanese Yen' },
    { value: 'inr', label: 'INR - Indian Rupee' },
    { value: 'cny', label: 'CNY - Chinese Yuan' }
  ];

  // --- Configuration Section ---
  const configRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }
  });

  const fromSelect = GDI.createSelect({ label: 'From Currency', id: 'bcc-from', options: currencies, defaultValue: 'usd' });
  const toSelect = GDI.createSelect({ label: 'To Currency', id: 'bcc-to', options: currencies, defaultValue: 'php' });
  
  fromSelect.wrapper.style.flex = '1';
  toSelect.wrapper.style.flex = '1';

  const rateInput = GDI.createInputField({
    label: 'Exchange Rate',
    id: 'bcc-rate',
    type: 'number',
    placeholder: 'e.g., 55.50'
  });
  rateInput.wrapper.style.flex = '1';

  configRow.appendChild(fromSelect.wrapper);
  configRow.appendChild(toSelect.wrapper);
  configRow.appendChild(rateInput.wrapper);

  // Fetch Live Rates Button
  const fetchRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', marginBottom: '20px' }});
  const fetchBtn = GDI.createButton('🔄 Fetch Live Rate', async () => {
    const from = fromSelect.select.value;
    const to = toSelect.select.value;
    fetchBtn.textContent = '⏳ Fetching...';
    
    try {
      // Using a highly reliable, free CDN API for currency rates
      const res = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`);
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      const rate = data[from][to];
      
      rateInput.input.value = rate.toFixed(4);
      GDI.showNotification(`Live rate applied: 1 ${from.toUpperCase()} = ${rate.toFixed(4)} ${to.toUpperCase()}`, 'success');
      processConversion();
    } catch (err) {
      GDI.showNotification('Failed to fetch live rates. Please enter manually.', 'error');
    } finally {
      fetchBtn.textContent = '🔄 Fetch Live Rate';
    }
  }, { variant: 'secondary', size: 'sm', fullWidth: false });

  fetchRow.appendChild(fetchBtn);
  
  content.appendChild(GDI.createSection('⚙️ Conversion Settings', [configRow, fetchRow]));

  // --- Input & Output Section ---
  const textRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '16px', flexWrap: 'wrap' }
  });

  const inputArea = GDI.createTextarea({
    label: 'Input Amounts (one per line)',
    id: 'bcc-input',
    placeholder: '100\n250.50\n1,000',
    rows: 10
  });
  inputArea.wrapper.style.flex = '1';
  inputArea.wrapper.style.minWidth = '250px';

  const outputArea = GDI.createTextarea({
    label: 'Converted Amounts',
    id: 'bcc-output',
    placeholder: 'Results will appear here...',
    rows: 10
  });
  outputArea.textarea.setAttribute('readonly', 'true');
  outputArea.textarea.style.background = GDI.ThemeEngine.token('colors.surfaceSecondary');
  outputArea.wrapper.style.flex = '1';
  outputArea.wrapper.style.minWidth = '250px';

  textRow.appendChild(inputArea.wrapper);
  textRow.appendChild(outputArea.wrapper);
  
  content.appendChild(GDI.createSection('📝 Data Entry', [textRow]));

  // --- Logic ---
  function processConversion() {
    const rate = parseFloat(rateInput.input.value);
    if (isNaN(rate) || rate <= 0) {
      outputArea.textarea.value = '';
      return;
    }

    const rawText = inputArea.textarea.value;
    const lines = rawText.split('\n');
    
    const results = lines.map(line => {
      if (!line.trim()) return '';
      // Extract the first valid number from the line (ignores currency symbols, handles commas)
      const match = line.match(/[\d,]+(\.\d+)?/);
      if (!match) return line; // Return original text if no number found
      
      const num = parseFloat(match[0].replace(/,/g, ''));
      if (isNaN(num)) return line;
      
      return (num * rate).toFixed(2);
    });

    outputArea.textarea.value = results.join('\n');
  }

  inputArea.textarea.addEventListener('input', processConversion);
  rateInput.input.addEventListener('input', processConversion);
  fromSelect.select.addEventListener('change', () => rateInput.input.value = '');
  toSelect.select.addEventListener('change', () => rateInput.input.value = '');

  // --- Actions ---
  const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px' } });
  
  actionRow.appendChild(GDI.createButton('📋 Copy Results', () => {
    if (!outputArea.textarea.value.trim()) return;
    GDI.copyToClipboard(outputArea.textarea.value).then(() => {
      GDI.showNotification('✅ Converted amounts copied!', 'success');
    });
  }, { variant: 'primary' }));

  content.appendChild(actionRow);

  GDI.createModal('Bulk Currency Converter', content, { width: '750px' });
}

// ==================== TOOL: CUSTOM TEMPLATE (DYNAMIC) ====================

function toolCustomTemplate(templateId, settings = {}, templates = {}) {
  const template = templates[templateId];
  if (!template) {
    GDI.showNotification('Template not found!', 'error');
    return;
  }

  const content = GDI.createElement('div');
  content.appendChild(GDI.createToolHeader(
    '📋 ' + template.name,
    template.description || 'Fill in the details to generate your email',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  const varRegex = /\{\{([^}]+)\}\}/g;
  let match;
  const variables = new Set();
  while ((match = varRegex.exec(template.content)) !== null) {
    variables.add(match[1]);
  }

  const inputs = {};
  if (variables.size > 0) {
    const formSection = GDI.createSection('📝 Variables', [
      GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } })
    ]);
    
    variables.forEach(v => {
      let def = '';
      if (v === 'yourName') def = settings.userName || '';
      if (v === 'amount') def = settings.defaultAmount || '';
      if (v === 'currency') def = settings.defaultCurrency || '';
      if (v === 'website') def = window.location.hostname.replace(/^www\./, '');
      
      const { wrapper, input } = GDI.createInputField({
        label: v.charAt(0).toUpperCase() + v.slice(1).replace(/([A-Z])/g, ' $1'),
        id: 'var-' + v,
        defaultValue: def
      });
      formSection.querySelector('div').appendChild(wrapper);
      inputs[v] = input;
    });
    content.appendChild(formSection);
  }

  const previewSection = GDI.createSection('👁️ Preview', [
    GDI.createElement('div', {
      attrs: { id: 'custom-preview' },
      styles: { padding: '16px', background: 'var(--gdi-surface-secondary)', borderRadius: window.DESIGN_TOKENS.radii.md, whiteSpace: 'pre-wrap', fontSize: DT.typography.sizes.base, border: `1px solid ${'var(--gdi-border)'}`, color: 'var(--gdi-text-primary)', minHeight: '100px' }
    })
  ]);
  content.appendChild(previewSection);

  function updatePreview() {
    let text = template.content;
    variables.forEach(v => {
      const val = inputs[v] ? inputs[v].value : '';
      text = text.replace(new RegExp('\\{\\{' + v + '\\}\\}', 'g'), val);
    });
    const previewEl = document.getElementById('custom-preview') || content.querySelector('#custom-preview');
    if(previewEl) previewEl.textContent = text;
  }

  Object.values(inputs).forEach(input => input.addEventListener('input', updatePreview));
  setTimeout(updatePreview, 100);

  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px' } });
  btnRow.appendChild(GDI.createButton('📋 Copy Email', () => {
    const previewEl = document.getElementById('custom-preview') || content.querySelector('#custom-preview');
    GDI.copyToClipboard(previewEl.textContent).then(() => GDI.showNotification('✅ Email copied!', 'success'));
  }, { variant: 'primary' }));
  
  content.appendChild(btnRow);
  GDI.createModal(template.name, content, { width: '600px' });
}

// ==================== TOOL: GENERIC AGENCY REPORT BUILDER (SLIDES & PDF) ====================

function toolReportBuilder() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '📄 Universal Report Builder',
    'Paste ANY custom data or tables to generate a dynamic PDF or Google Slides presentation.',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  const scrollArea = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '16px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  // --- 0. Template Engine ---
  const templateSection = GDI.createSection('📋 Select Report Template', [
    GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } })
  ]);
  
  const templateSelect = GDI.createSelect({
    label: 'Auto-Fill Headers For',
    id: 'rep-template',
    options: [
      { value: 'monthly_seo', label: '📅 Monthly SEO Report' },
      { value: 'preliminary_audit', label: '🔎 Preliminary SEO Audit' },
      { value: 'full_audit', label: '🔬 Full Technical SEO Audit' },
      { value: 'ppc', label: '💰 PPC & Ads Campaign' },
      { value: 'social', label: '📱 Social Media & Engagement' },
      { value: 'pr', label: '🤝 PR & Link Building Outreach' },
      { value: 'ecommerce', label: '🛒 E-Commerce Sales' },
      { value: 'custom', label: '⚙️ Custom / Blank' }
    ],
    defaultValue: 'monthly_seo'
  });
  templateSelect.wrapper.style.flex = '1';
  templateSelect.wrapper.style.marginBottom = '0';
  templateSection.querySelector('div').appendChild(templateSelect.wrapper);
  scrollArea.appendChild(templateSection);

  // --- 1. General Info & API Hook ---
  const generalSection = GDI.createSection('1️⃣ Client, Branding & API', [
    GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } })
  ]);
  
  const webhookHint = '<div style="font-size: 11px; color: var(--gdi-text-muted); margin-bottom: 4px;">To generate Google Slides, ensure your Webhook URL is set here or in Settings.</div>';
  const webhookInput = GDI.createInputField({ 
    label: 'Google Slides Webhook URL', 
    id: 'rep-webhook', 
    placeholder: 'https://script.google.com/macros/s/...' 
  });
  webhookInput.wrapper.insertAdjacentHTML('afterbegin', webhookHint);

  // Auto-load Webhook URL from settings and auto-save on change
  chrome.storage.sync.get({ slidesWebhookUrl: '' }, (res) => {
    if (res.slidesWebhookUrl) webhookInput.input.value = res.slidesWebhookUrl;
  });
  webhookInput.input.addEventListener('change', (e) => {
    chrome.storage.sync.set({ slidesWebhookUrl: e.target.value.trim() });
  });

  const topRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', flexWrap: 'wrap' } });
  const domainInput = GDI.createInputField({ label: 'Project / Domain', id: 'rep-domain', placeholder: 'example.com', defaultValue: window.location.hostname.replace(/^www\./, '') });
  const clientInput = GDI.createInputField({ label: 'Client Name', id: 'rep-client', placeholder: 'e.g., Acme Corp' });
  const themeColorInput = GDI.createInputField({ label: 'Brand Theme Color', id: 'rep-theme', type: 'color', defaultValue: '#2563EB' });
  
  domainInput.wrapper.style.flex = '2'; clientInput.wrapper.style.flex = '2'; themeColorInput.wrapper.style.flex = '1';
  domainInput.wrapper.style.marginBottom = '0'; clientInput.wrapper.style.marginBottom = '0'; themeColorInput.wrapper.style.marginBottom = '0';
  themeColorInput.input.style.height = '42px'; themeColorInput.input.style.padding = '2px';
  topRow.append(domainInput.wrapper, clientInput.wrapper, themeColorInput.wrapper);
  
  const dateRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', flexWrap: 'wrap' } });
  const reportDateInput = GDI.createInputField({ label: 'Report Date', id: 'rep-date', type: 'date', defaultValue: new Date().toISOString().split('T')[0] });
  const dateRangeInput = GDI.createInputField({ label: 'Data Range (Text)', id: 'rep-range', placeholder: 'e.g., Q1 2026 or February 1 - 28' });
  
  reportDateInput.wrapper.style.flex = '1'; dateRangeInput.wrapper.style.flex = '1';
  dateRow.append(reportDateInput.wrapper, dateRangeInput.wrapper);

  generalSection.querySelector('div').append(webhookInput.wrapper, topRow, dateRow);
  scrollArea.appendChild(generalSection);

  // --- 2. Dynamic Text Sections ---
  const textSection = GDI.createSection('2️⃣ Text & Summary Sections', [
    GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '16px' } })
  ]);
  
  const textHint = GDI.createElement('div', { styles: { fontSize: '12px', color: 'var(--gdi-text-secondary)', marginBottom: '8px' }, text: 'Add paragraphs, summaries, or bullet points here. Leave fields blank to skip them.' });
  textSection.querySelector('div').appendChild(textHint);

  const t1Row = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', alignItems: 'flex-start' } });
  const t1Title = GDI.createInputField({ label: 'Section 1 Title', id: 't1-title', defaultValue: 'Monthly Performance Summary' });
  const t1Content = GDI.createTextarea({ label: 'Section 1 Content', id: 't1-content', rows: 4 });
  t1Title.wrapper.style.flex = '1'; t1Content.wrapper.style.flex = '3';
  t1Row.append(t1Title.wrapper, t1Content.wrapper);

  const t2Row = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', alignItems: 'flex-start' } });
  const t2Title = GDI.createInputField({ label: 'Section 2 Title', id: 't2-title', defaultValue: 'Completed SEO Tasks' });
  const t2Content = GDI.createTextarea({ label: 'Section 2 Content', id: 't2-content', rows: 3 });
  t2Title.wrapper.style.flex = '1'; t2Content.wrapper.style.flex = '3';
  t2Row.append(t2Title.wrapper, t2Content.wrapper);

  textSection.querySelector('div').append(t1Row, t2Row);
  scrollArea.appendChild(textSection);

  // --- 3. Dynamic Data Tables ---
  const tablesSection = GDI.createSection('3️⃣ Custom Data Tables (Paste from Excel/Sheets)', [
    GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '16px' } })
  ]);

  const tblHint = GDI.createElement('div', { styles: { fontSize: '12px', color: 'var(--gdi-text-secondary)', marginBottom: '8px' }, text: 'Paste ANY table directly from Excel/Sheets. You can also add insights/descriptions that will appear above the table!' });
  tablesSection.querySelector('div').appendChild(tblHint);

  const tbl1Title = GDI.createInputField({ label: 'Table 1 Title', id: 'tbl1-title', defaultValue: 'Keyword Rankings' });
  const tbl1Desc = GDI.createTextarea({ label: 'Insights & Description (Optional)', id: 'tbl1-desc', rows: 2, placeholder: 'e.g., We saw a 20% growth in core terms...' });
  const tbl1Content = GDI.createTextarea({ label: 'Table 1 Data', id: 'tbl1-content', rows: 4, placeholder: 'Header 1\tHeader 2\tHeader 3\nData A\tData B\tData C' });
  tbl1Title.wrapper.style.marginBottom = '4px'; tbl1Desc.wrapper.style.marginBottom = '4px';

  const tbl2Title = GDI.createInputField({ label: 'Table 2 Title', id: 'tbl2-title', defaultValue: 'Organic Traffic & Conversions' });
  const tbl2Desc = GDI.createTextarea({ label: 'Insights & Description (Optional)', id: 'tbl2-desc', rows: 2 });
  const tbl2Content = GDI.createTextarea({ label: 'Table 2 Data', id: 'tbl2-content', rows: 4 });
  tbl2Title.wrapper.style.marginBottom = '4px'; tbl2Desc.wrapper.style.marginBottom = '4px';

  tablesSection.querySelector('div').append(
    tbl1Title.wrapper, tbl1Desc.wrapper, tbl1Content.wrapper, 
    GDI.createElement('hr', {styles: {border:'0', borderBottom:'1px solid var(--gdi-border)', margin: '10px 0'}}), 
    tbl2Title.wrapper, tbl2Desc.wrapper, tbl2Content.wrapper
  );
  
  scrollArea.appendChild(tablesSection);
  content.appendChild(scrollArea);

  // --- Template Engine Logic ---
  templateSelect.select.addEventListener('change', (e) => {
    const val = e.target.value;
    const templates = {
      monthly_seo: { t1: 'Monthly Performance Summary', t2: 'Completed SEO Tasks', tb1: 'Keyword Rankings', tb2: 'Organic Traffic & Conversions' },
      preliminary_audit: { t1: 'Executive Summary', t2: 'Quick Wins & Red Flags', tb1: 'Initial Technical Checks', tb2: 'Basic Keyword Visibility' },
      full_audit: { t1: 'Comprehensive SEO Overview', t2: 'Technical & On-Page Analysis', tb1: 'Site Architecture & Indexability', tb2: 'Backlink Profile & Authority' },
      ppc: { t1: 'Campaign Overview', t2: 'Ad Copy & Creative Insights', tb1: 'Cost & Conversions', tb2: 'Top Performing Ads' },
      social: { t1: 'Audience Growth', t2: 'Engagement Highlights', tb1: 'Platform Metrics', tb2: 'Top Posts' },
      pr: { t1: 'Outreach Summary', t2: 'Key Responses & Wins', tb1: 'Acquired Backlinks', tb2: 'Prospecting Pipeline' },
      ecommerce: { t1: 'Revenue Overview', t2: 'Product Insights', tb1: 'Sales by Channel', tb2: 'Top Selling Products' },
      custom: { t1: 'Section 1 Title', t2: 'Section 2 Title', tb1: 'Table 1 Title', tb2: 'Table 2 Title' }
    };

    const t = templates[val];
    if (t) {
      t1Title.input.value = t.t1;
      t2Title.input.value = t.t2;
      tbl1Title.input.value = t.tb1;
      tbl2Title.input.value = t.tb2;

      // Visual flash effect to show it updated
      [t1Title.input, t2Title.input, tbl1Title.input, tbl2Title.input].forEach(el => {
        el.style.background = 'var(--gdi-success-light)';
        el.style.borderColor = 'var(--gdi-success)';
        setTimeout(() => {
          el.style.background = 'var(--gdi-surface)';
          el.style.borderColor = 'var(--gdi-border)';
        }, 400);
      });
      GDI.showNotification(`Loaded ${e.target.options[e.target.selectedIndex].text} headers!`, 'success');
    }
  });

  // --- Dynamic TSV Parser ---
  const parseDynamicTSV = (text) => {
    if (!text || !text.trim()) return null;
    const lines = text.replace(/\r\n/g, '\n').split('\n').filter(l => l.trim());
    if (lines.length === 0) return null;
    
    // Assume first row is headers
    const headers = lines[0].split('\t').map(h => h.trim().replace(/^"|"$/g, ''));
    const rows = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split('\t').map(v => {
        let val = v.trim();
        if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1).trim();
        return val !== '' ? val : '-';
      });
      while (values.length < headers.length) values.push('-');
      rows.push(values.slice(0, headers.length));
    }
    return { headers, rows };
  };

  const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', marginTop: '16px', flexShrink: '0' } });

  const getClientData = () => {
    return {
      domain: domainInput.input.value.trim(),
      clientName: clientInput.input.value.trim() || 'Valued Client',
      themeColor: themeColorInput.input.value,
      reportDate: reportDateInput.input.value,
      dateRange: dateRangeInput.input.value.trim(),
      textSections: [
        { title: t1Title.input.value.trim(), content: t1Content.textarea.value.trim() },
        { title: t2Title.input.value.trim(), content: t2Content.textarea.value.trim() }
      ].filter(s => s.title || s.content),
      tableSections: [
        { title: tbl1Title.input.value.trim(), description: tbl1Desc.textarea.value.trim(), data: parseDynamicTSV(tbl1Content.textarea.value) },
        { title: tbl2Title.input.value.trim(), description: tbl2Desc.textarea.value.trim(), data: parseDynamicTSV(tbl2Content.textarea.value) }
      ].filter(s => s.title || s.data)
    };
  };

  // BUTTON 1: GENERATE PDF
  const pdfBtn = GDI.createButton('📄 Generate PDF', () => {
    chrome.storage.sync.get({ agencyName: 'SearchWorks.ph', agencyWebsite: 'https://searchworks.ph', agencyLogoUrl: '' }, (agencySettings) => {
      toolExportAgencyReport(getClientData(), agencySettings);
      closeModal();
    });
  }, { variant: 'secondary', size: 'lg' });
  pdfBtn.style.flex = '1';

  // BUTTON 2: GENERATE GOOGLE SLIDES
  const slidesBtn = GDI.createButton('📊 Generate Google Slides', async () => {
    const webhook = webhookInput.input.value.trim();
    if (!webhook) {
      GDI.showNotification('Please enter the Google Apps Script Webhook URL.', 'error');
      webhookInput.input.focus();
      return;
    }

    slidesBtn.textContent = '⏳ Generating Presentation...';
    slidesBtn.disabled = true;

    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(getClientData())
      });
      const result = await res.json();
      
      if (result.success) {
        window.open(result.url, '_blank');
        GDI.showNotification('✅ Google Slides generated successfully!', 'success');
        closeModal();
      } else {
        throw new Error(result.error);
      }
    } catch (e) {
      console.error(e);
      GDI.showNotification('❌ Failed: ' + e.message, 'error');
    } finally {
      slidesBtn.textContent = '📊 Generate Google Slides';
      slidesBtn.disabled = false;
    }

  }, { variant: 'primary', size: 'lg' });
  slidesBtn.style.flex = '1';

  actionRow.append(pdfBtn, slidesBtn);
  content.appendChild(actionRow);

  const { close: closeModal } = GDI.createModal('Universal Report Builder', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: UNIVERSAL REPORT EXPORTER (PDF VERSION) ====================

function toolExportAgencyReport(clientData, agencySettings) {

  const generateDynamicTable = (tableData) => {
    if (!tableData || !tableData.headers || tableData.headers.length === 0) return '';
    
    let html = '<table><thead><tr>';
    tableData.headers.forEach(h => { html += `<th>${h}</th>`; });
    html += '</tr></thead><tbody>';
    
    if (tableData.rows.length === 0) {
      html += `<tr><td colspan="${tableData.headers.length}" style="text-align:center; padding: 20px; color: #64748B; font-style: italic;">No data provided.</td></tr>`;
    } else {
      tableData.rows.forEach(row => {
        html += '<tr>';
        row.forEach(val => {
          if (val.startsWith('http') || val.startsWith('/')) {
            html += `<td style="word-break: break-all; max-width: 200px;"><a href="${val}" target="_blank" style="color: var(--theme-color); text-decoration: none;">${val.length > 50 ? val.substring(0,47)+'...' : val}</a></td>`;
          } else {
            html += `<td>${val}</td>`;
          }
        });
        html += '</tr>';
      });
    }
    html += '</tbody></table>';
    return html;
  };

  const hex = clientData.themeColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const themeLight = `rgba(${r}, ${g}, ${b}, 0.1)`;

  let dynamicContentHTML = '';

  // Generate Text Pages
  if (clientData.textSections) {
    clientData.textSections.forEach(sec => {
      dynamicContentHTML += `
        <div class="page">
          <div class="page-header-band"></div>
          ${sec.title ? `<h2 class="section-title">${sec.title}</h2>` : ''}
          ${sec.content ? `<div class="summary-box" style="white-space: pre-wrap; background: white;">${sec.content}</div>` : ''}
          <div class="page-footer"><span>${clientData.clientName} — Report</span><span>${agencySettings.agencyName}</span></div>
        </div>
      `;
    });
  }

  // Generate Table Pages (Now includes the Insights/Description properly formatted)
  if (clientData.tableSections) {
    clientData.tableSections.forEach(tbl => {
      dynamicContentHTML += `
        <div class="page">
          <div class="page-header-band"></div>
          ${tbl.title ? `<h2 class="section-title">${tbl.title}</h2>` : ''}
          ${tbl.description ? `<div class="summary-box" style="margin-bottom: 24px; padding: 16px 20px; background: white;"><strong style="color: var(--text-main); font-size: 14px; margin-bottom: 8px; display: block;">💡 Insights & Summary:</strong>${tbl.description}</div>` : ''}
          ${generateDynamicTable(tbl.data)}
          <div class="page-footer"><span>${clientData.clientName} — Report</span><span>${agencySettings.agencyName}</span></div>
        </div>
      `;
    });
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Report - ${clientData.clientName}</title>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
      <style>
        :root {
          --theme-color: ${clientData.themeColor};
          --theme-light: ${themeLight};
          --text-main: #1E293B;
          --text-muted: #64748B;
          --border: #E2E8F0;
          --bg-light: #F8FAFC;
        }
        body { font-family: 'Inter', sans-serif; color: var(--text-main); margin: 0; padding: 0; background: #ffffff; line-height: 1.6; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        @page { size: A4; margin: 0; }
        .page { position: relative; width: 210mm; min-height: 297mm; padding: 30mm 20mm 20mm 20mm; box-sizing: border-box; page-break-after: always; margin: 0 auto; background: white; }
        .page:last-child { page-break-after: auto; }
        .cover-page { padding: 0; display: flex; flex-direction: column; background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); color: white; position: relative; overflow: hidden; }
        .cover-bg-shape { position: absolute; top: -10%; right: -10%; width: 500px; height: 500px; border-radius: 50%; background: var(--theme-color); opacity: 0.15; filter: blur(40px); }
        .cover-content { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 0 40mm; position: relative; z-index: 2; }
        .cover-logo { max-width: 250px; max-height: 100px; margin-bottom: 60px; filter: brightness(0) invert(1); }
        .cover-subtitle { font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; color: var(--theme-color); margin-bottom: 16px; }
        .cover-title { font-size: 48px; font-weight: 800; margin-bottom: 16px; line-height: 1.1; letter-spacing: -1px; }
        .cover-domain { font-size: 20px; font-weight: 500; color: #94A3B8; margin-bottom: 60px; }
        .cover-meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding-top: 40px; border-top: 1px solid rgba(255,255,255,0.1); }
        .meta-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #64748B; margin-bottom: 8px; font-weight: 700; }
        .meta-value { font-size: 16px; font-weight: 500; color: white; }
        .page-header-band { position: absolute; top: 0; left: 0; width: 100%; height: 8mm; background: var(--theme-color); }
        .section-title { font-size: 24px; font-weight: 800; color: var(--text-main); margin-top: 0; margin-bottom: 24px; letter-spacing: -0.5px; display: flex; align-items: center; gap: 12px; }
        .section-title::before { content: ''; display: block; width: 6px; height: 24px; background: var(--theme-color); border-radius: 4px; }
        h3 { font-size: 16px; font-weight: 700; margin-top: 32px; margin-bottom: 16px; color: var(--text-main); border-bottom: 2px solid var(--border); padding-bottom: 8px; }
        .summary-box { background: var(--bg-light); padding: 24px; border-radius: 12px; border: 1px solid var(--border); border-left: 4px solid var(--theme-color); font-size: 13px; white-space: pre-wrap; margin-bottom: 30px; }
        table { width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 32px; font-size: 11px; border-radius: 8px; overflow: hidden; border: 1px solid var(--border); }
        th { background: var(--bg-light); color: var(--text-muted); text-align: left; padding: 12px 16px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; font-size: 10px; border-bottom: 1px solid var(--border); }
        td { padding: 12px 16px; border-bottom: 1px solid var(--border); color: var(--text-main); }
        tr:last-child td { border-bottom: none; }
        tbody tr:nth-child(even) { background: #F8FAFC; }
        .page-footer { position: absolute; bottom: 15mm; left: 20mm; right: 20mm; display: flex; justify-content: space-between; font-size: 9px; color: #94A3B8; font-weight: 500; border-top: 1px solid var(--border); padding-top: 10px; }
        @media screen { body { background: #E2E8F0; padding: 40px 0; } .page { box-shadow: 0 10px 30px rgba(0,0,0,0.1); border-radius: 4px; margin-bottom: 40px; } }
      </style>
    </head>
    <body>
      <div class="page cover-page">
        <div class="cover-bg-shape"></div>
        <div class="cover-content">
          ${agencySettings.agencyLogoUrl ? `<img src="${agencySettings.agencyLogoUrl}" class="cover-logo" alt="${agencySettings.agencyName}">` : `<h2 style="font-size:24px; margin-bottom:60px;">${agencySettings.agencyName}</h2>`}
          <div class="cover-subtitle">Performance Report</div>
          <div class="cover-title">${clientData.clientName}</div>
          <div class="cover-domain">${clientData.domain}</div>
          <div class="cover-meta-grid">
            <div><div class="meta-label">Report Period</div><div class="meta-value">${clientData.dateRange}</div></div>
            <div><div class="meta-label">Generated On</div><div class="meta-value">${clientData.reportDate}</div></div>
          </div>
        </div>
      </div>

      ${dynamicContentHTML}

      <script>window.onload = () => { setTimeout(() => { window.print(); }, 800); };</script>
    </body>
    </html>
  `;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  if (chrome.tabs && chrome.tabs.create) {
    chrome.tabs.create({ url: url });
  } else {
    window.open(url, '_blank');
  }
}

// ==================== TOOL: LINK BUILDING CHECKLIST ====================

function toolLinkBuildingChecklist() {
  const content = GDI.createElement('div');
  
  // Custom Link Building Process based on the 7-Phase SOP
  const checklist = [
    { category: 'Phase 1: Research & Prospecting', items: [
      'Client Familiarization: Understand industry, goals, budget, and competitors.',
      'Keyword Research: Find 100+ keywords using Ahrefs, SEMrush, or Keyword Planner.',
      'Link Prospecting: Find sites and check metrics (DA, DR, Organic Traffic).',
      'Filter with PBN Buster: Mark PBNs in the Filtered Tracker.',
      'Remove Duplicates: Ensure no site is contacted twice.',
      'The Eye Test: Manually check for red flags (bad design, grammar, no "About" page).'
    ]},
    { category: 'Phase 2: Outreach', items: [
      'Find Emails: Use Hunter.io, Contact pages, or LinkedIn.',
      'Create Drafts: Write highly personalized emails (No copy-pasting!).',
      'Send Outreach: Send emails personally, one at a time.',
      'Follow-Up: Send polite follow-ups after 2-3 days if no reply (Max 2-3 times).'
    ]},
    { category: 'Phase 3 & 4: Negotiation & Approval', items: [
      'Check Database: Search Linktool Database for price history upon webmaster reply.',
      'Negotiate Price: Haggle below Linktool price, or aim for 50% if not in database.',
      'Update Personal Tracker: Log website, contact, metrics, and negotiation outcome.',
      'Manager Review: Verify metrics are still good and site wasn\'t used before.',
      'Propose to Manager: Present metrics, agreed price, and get final approval.'
    ]},
    { category: 'Phase 5: Content Creation', items: [
      'Article Request: Submit brief to content team with keywords and guidelines.',
      'Double Check #1: Verify website is still relevant to the client account.',
      'Double Check #2: Final verify that the website hasn\'t been used before.',
      'Publish Article: Send approved article to webmaster and ask for publication date.',
      'Check Responsiveness: Send gentle follow-up if webmaster goes quiet for 1-2 days.'
    ]},
    { category: 'Phase 6 & 7: Payment & Completion', items: [
      'Payment Processing: Send payment request and forward invoice to Webmaster.',
      'Update Expenses: Log transaction in the Link Building Expenses tracker.',
      'Update Linktool Database: Record new website, final price, and publication date.',
      'Deadline Check: Ensure the account is on track (ask for help early if not!).',
      'Completion: Report to Manager In-Charge and mark Workload Tracker as DONE. 🎉'
    ]},
  ];
  
  content.appendChild(GDI.createToolHeader(
    '🔗 SOP Link Building Process',
    'Track your 7-Phase Outreach & Placement Campaign.'
  ));
  
  // Progress bar
  const progressSection = GDI.createElement('div', { styles: { marginBottom: '20px' } });
  
  const progressLabel = GDI.createElement('div', {
    styles: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: DT.typography.sizes.base },
    children: [
      GDI.createElement('span', { styles: { fontWeight: DT.typography.weights.semibold, color: 'var(--gdi-text-primary)' }, text: 'Campaign Progress' }),
      GDI.createElement('span', { attrs: { id: 'lb-progress-text' }, styles: { fontWeight: DT.typography.weights.bold, color: window.DESIGN_TOKENS.colors.primary }, text: '0% Complete' }),
    ],
  });
  
  const { container: progressBar, fill: progressFill } = GDI.createProgressBar(0, window.DESIGN_TOKENS.colors.primary, 10);
  
  progressSection.appendChild(progressLabel);
  progressSection.appendChild(progressBar);
  content.appendChild(progressSection);
  
  // Load saved state from Chrome Storage
  chrome.storage.local.get(['linkBuildingChecklist'], (result) => {
    const savedState = result.linkBuildingChecklist || {};
    
    const checklistContainer = GDI.createElement('div', {
      styles: { display: 'flex', flexDirection: 'column', gap: '16px' },
    });
    
    checklist.forEach((cat, catIndex) => {
      const catSection = GDI.createSection(cat.category, [
        GDI.createElement('div', {
          styles: { display: 'flex', flexDirection: 'column', gap: '6px' },
          children: cat.items.map((item, itemIndex) => {
            const key = `lb-${catIndex}-${itemIndex}`;
            const checked = savedState[key] || false;
            
            const label = GDI.createElement('label', {
              styles: {
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 14px',
                background: checked ? 'var(--gdi-success-light)' : 'var(--gdi-surface)',
                border: `1px solid ${checked ? 'var(--gdi-success)' : 'var(--gdi-border)'}`,
                borderRadius: window.DESIGN_TOKENS.radii.md,
                cursor: 'pointer',
                transition: `all ${DT.transitions.fast}`,
              },
            });
            
            const checkbox = GDI.createElement('input', {
              attrs: { type: 'checkbox', 'data-key': key },
              styles: { cursor: 'pointer', width: '16px', height: '16px', accentColor: window.DESIGN_TOKENS.colors.success }
            });
            checkbox.checked = checked;
            
            const textSpan = GDI.createElement('span', {
              styles: {
                flex: '1',
                fontSize: DT.typography.sizes.base,
                color: checked ? 'var(--gdi-text-muted)' : 'var(--gdi-text-primary)',
                textDecoration: checked ? 'line-through' : 'none',
              },
              text: item,
            });
            
            label.appendChild(checkbox);
            label.appendChild(textSpan);
            
            label.addEventListener('change', () => {
              const allCheckboxes = content.querySelectorAll('input[type="checkbox"]');
              const state = {};
              let totalChecked = 0;
              
              allCheckboxes.forEach(cb => {
                state[cb.dataset.key] = cb.checked;
                if (cb.checked) totalChecked++;
              });
              
              chrome.storage.local.set({ linkBuildingChecklist: state });
              
              // Update progress bar
              const total = allCheckboxes.length;
              const percent = total > 0 ? Math.round((totalChecked / total) * 100) : 0;
              progressFill.style.width = `${percent}%`;
              const progressText = content.querySelector('#lb-progress-text');
              if (progressText) progressText.textContent = `${totalChecked}/${total} steps (${percent}%)`;
              
              // Update UI Styles
              if (checkbox.checked) {
                label.style.background = 'var(--gdi-success-light)';
                label.style.borderColor = 'var(--gdi-success)';
                textSpan.style.textDecoration = 'line-through';
                textSpan.style.color = 'var(--gdi-text-muted)';
              } else {
                label.style.background = 'var(--gdi-surface)';
                label.style.borderColor = 'var(--gdi-border)';
                textSpan.style.textDecoration = 'none';
                textSpan.style.color = 'var(--gdi-text-primary)';
              }
            });
            
            return label;
          }),
        }),
      ]);
      
      checklistContainer.appendChild(catSection);
    });
    
    content.appendChild(checklistContainer);
    
    // Initial progress render
    const allCheckboxes = content.querySelectorAll('input[type="checkbox"]');
    let totalChecked = 0;
    allCheckboxes.forEach(cb => { if (cb.checked) totalChecked++; });
    const percent = allCheckboxes.length > 0 ? Math.round((totalChecked / allCheckboxes.length) * 100) : 0;
    progressFill.style.width = `${percent}%`;
    const initProgressText = content.querySelector('#lb-progress-text');
    if (initProgressText) initProgressText.textContent = `${totalChecked}/${allCheckboxes.length} steps (${percent}%)`;
    
    // Action buttons
    const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px' } });
    
    btnRow.appendChild(GDI.createButton('🔄 Reset Workflow', () => {
      if (confirm('Clear your link building progress?')) {
        content.querySelectorAll('input[type="checkbox"]').forEach(cb => {
          cb.checked = false;
          cb.dispatchEvent(new Event('change', { bubbles: true }));
        });
        chrome.storage.local.remove('linkBuildingChecklist');
        GDI.showNotification('✅ Progress reset!', 'success');
      }
    }, { variant: 'danger' }));
    
    btnRow.appendChild(GDI.createButton('📤 Export Checklist', () => {
      const state = {};
      let checkedNum = 0, totalNum = 0;
      content.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        state[cb.dataset.key] = cb.checked;
        totalNum++; if (cb.checked) checkedNum++;
      });
      
      const report = `SOP Link Building Campaign Workflow\n${'='.repeat(40)}\nDate: ${new Date().toLocaleDateString()}\nProgress: ${checkedNum}/${totalNum} (${Math.round(checkedNum/totalNum*100)}%)\n\n` +
        checklist.map((cat, catIdx) =>
          `${cat.category}\n${'-'.repeat(30)}\n${cat.items.map((item, itemIdx) => `[${state[`lb-${catIdx}-${itemIdx}`] ? 'x' : ' '}] ${item}`).join('\n')}`
        ).join('\n\n');
      
      const blob = new Blob([report], { type: 'text/plain' });
      const blobUrl = URL.createObjectURL(blob);
      const a = GDI.createElement('a');
      a.href = blobUrl;
      a.download = `sop-link-building-process-${new Date().toISOString().split('T')[0]}.txt`;
      a.click();
      URL.revokeObjectURL(blobUrl);
      GDI.showNotification('✅ Exported successfully!', 'success');
    }, { variant: 'secondary' }));
    
    content.appendChild(btnRow);
  });
  
  const { close } = GDI.createModal('Link Building Checklist', content, { width: '700px' });
}

// ==================== TOOL: 1-CLICK CORE AUDITS ====================

function toolCoreAuditsDashboard() {
  const content = GDI.createElement('div');
  
  const url = window.location.href;
  const encodedUrl = encodeURIComponent(url);
  const origin = window.location.origin;
  
  const auditUrls = [
    { name: '🚀 PageSpeed Insights', url: `https://developers.google.com/speed/pagespeed/insights/?url=${encodedUrl}` },
    { name: '✨ Rich Results Test', url: `https://search.google.com/test/rich-results?url=${encodedUrl}` },
    { name: '📋 Schema Validator', url: `https://validator.schema.org/#url=${encodedUrl}` },
    { name: '🤖 Robots.txt', url: `${origin}/robots.txt` },
    { name: '🗺️ Sitemap.xml', url: `${origin}/sitemap.xml` }
  ];
  
  content.appendChild(GDI.createToolHeader(
    '⚡ 1-Click Core Audits',
    'Open all essential technical SEO checks at once',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));
  
  content.appendChild(GDI.createSection('🔗 Tools to Open', [
    GDI.createElement('div', {
      styles: { display: 'grid', gap: '10px' },
      children: auditUrls.map(tool => {
        const card = GDI.createElement('div', {
          styles: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
            background: 'var(--gdi-surface)',
            border: `1px solid var(--gdi-border)`,
            borderRadius: window.DESIGN_TOKENS.radii.md,
            cursor: 'pointer',
            transition: `all ${DT.transitions.fast}`,
          },
        });
        
        card.addEventListener('click', () => window.open(tool.url, '_blank'));
        
        card.addEventListener('mouseenter', () => {
          card.style.borderColor = window.DESIGN_TOKENS.colors.primary;
          card.style.transform = 'translateX(4px)';
        });
        
        card.addEventListener('mouseleave', () => {
          card.style.borderColor = 'var(--gdi-border)';
          card.style.transform = 'translateX(0)';
        });
        
        card.appendChild(GDI.createElement('span', {
          styles: {
            fontSize: DT.typography.sizes.md,
            fontWeight: DT.typography.weights.semibold,
            color: 'var(--gdi-text-primary)',
          },
          text: tool.name,
        }));
        
        card.appendChild(GDI.createElement('span', {
          styles: { color: window.DESIGN_TOKENS.colors.primary },
          text: 'Open →',
        }));
        
        return card;
      }),
    }),
  ]));
  
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px' } });
  
  btnRow.appendChild(GDI.createButton('🚀 Open All at Once', () => {
    auditUrls.forEach((tool, i) => {
      // Stagger tab creation by 250ms to bypass browser popup blockers
      setTimeout(() => window.open(tool.url, '_blank'), i * 250);
    });
    GDI.showNotification('Opening core audits...', 'success');
  }, { variant: 'primary' }));

  // Bonus: Add your existing deep sitemap scanner as a backup
  btnRow.appendChild(GDI.createButton('🔍 Deep Sitemap Search', () => {
    toolCheckSitemap();
  }, { variant: 'secondary' }));

  content.appendChild(btnRow);
  
  const { close } = GDI.createModal('1-Click Core Audits', content, { width: '500px' });
}

// ==================== TOOL: LINKTOOL DATABASE IMPORTER ====================
function toolDatabaseImporter() {
  // Use window.open instead of chrome.tabs to avoid context/permission errors
  window.open(chrome.runtime.getURL('database.html'), '_blank');
}

// ==================== TOOL: HTML CLEANER & LIVE PREVIEW (UPGRADED) ====================

function toolHtmlCleaner() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '🧹 HTML Cleaner & Live Preview',
    'Sanitize, format, and preview raw HTML code instantly.',
    'linear-gradient(135deg, #10B981 0%, #047857 100%)'
  ));

  // --- ⚙️ OPTIONS TOOLBAR ---
  const optionsRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '8px', flexShrink: '0' }
  });

  const removeStyles = GDI.createToggle({ label: 'Strip Styles', checked: true });
  const removeClasses = GDI.createToggle({ label: 'Strip Classes/IDs', checked: false });
  const removeScripts = GDI.createToggle({ label: 'Strip Scripts/Iframes', checked: true });
  const removeEmpty = GDI.createToggle({ label: 'Strip Empty Tags', checked: true });
  const removeImages = GDI.createToggle({ label: 'Strip Images', checked: false });
  const removeLinks = GDI.createToggle({ label: 'Unlink Text', checked: false });
  const fixUrls = GDI.createToggle({ label: 'Fix Relative URLs', checked: true });

  optionsRow.append(
    removeStyles.wrapper, removeClasses.wrapper, removeScripts.wrapper, 
    removeEmpty.wrapper, removeImages.wrapper, removeLinks.wrapper, fixUrls.wrapper
  );
  
  const configSection = GDI.createSection('⚙️ Cleaning Options', [optionsRow]);
  configSection.style.flexShrink = '0';
  configSection.style.marginBottom = '16px';
  content.appendChild(configSection);

  // --- 🖥️ SPLIT VIEW LAYOUT ---
  const splitView = GDI.createElement('div', {
    styles: { display: 'flex', flex: '1', gap: '16px', minHeight: '0', overflow: 'hidden' }
  });

  // Left: Raw HTML Input
  const leftCol = GDI.createElement('div', { styles: { flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', minHeight: '0' }});
  const { wrapper: inputWrap, textarea: inputArea } = GDI.createTextarea({
    label: '📝 Raw HTML Input', id: 'html-input', rows: 10, placeholder: 'Paste your messy HTML here...'
  });
  
  inputWrap.style.flex = '1';
  inputWrap.style.display = 'flex';
  inputWrap.style.flexDirection = 'column';
  inputWrap.style.marginBottom = '0';
  inputArea.style.flex = '1';
  inputArea.style.fontFamily = 'var(--gdi-font-mono)';
  inputArea.style.whiteSpace = 'pre';
  inputArea.style.overflowY = 'auto'; // Ensures the textarea scrolls properly
  leftCol.appendChild(inputWrap);

  // Right: Live Preview
  const rightCol = GDI.createElement('div', { styles: { flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', minHeight: '0' }});
  const previewLabel = GDI.createElement('label', {
    styles: { fontSize: '12px', fontWeight: '700', color: 'var(--gdi-text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' },
    text: '👁️ Live Visual Preview'
  });
  
  const previewFrame = GDI.createElement('div', {
    styles: {
      flex: '1', background: 'var(--gdi-surface)', border: '1.5px solid var(--gdi-border)',
      borderRadius: window.DESIGN_TOKENS.radii.lg, padding: '16px', overflowY: 'auto', 
      color: 'var(--gdi-text-primary)', wordBreak: 'break-word', lineHeight: '1.6'
    },
    attrs: { className: 'gdi-scrollbar html-preview-content' }
  });
  
  // Inject CSS into the shadow root specifically for this preview so images don't overflow
  if (!GDI.ShadowRoot.querySelector('#html-preview-styles')) {
    const pStyle = document.createElement('style');
    pStyle.id = 'html-preview-styles';
    pStyle.textContent = `
      .html-preview-content img { max-width: 100% !important; height: auto !important; border-radius: 8px; }
      .html-preview-content a { color: var(--gdi-primary); text-decoration: underline; }
      .html-preview-content table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; }
      .html-preview-content td, .html-preview-content th { border: 1px solid var(--gdi-border); padding: 8px; }
    `;
    GDI.ShadowRoot.appendChild(pStyle);
  }

  rightCol.appendChild(previewLabel);
  rightCol.appendChild(previewFrame);

  splitView.appendChild(leftCol);
  splitView.appendChild(rightCol);
  content.appendChild(splitView);

  // --- 🧹 CLEANING ENGINE ---
  function cleanHtml(raw) {
    if (!raw) return '';
    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, 'text/html');

    // 1. Remove dangerous elements
    if (removeScripts.getValue()) {
      const scripts = doc.querySelectorAll('script, iframe, noscript, style, object, embed');
      scripts.forEach(s => s.remove());
      const allEls = doc.querySelectorAll('*');
      allEls.forEach(el => {
        Array.from(el.attributes).forEach(attr => {
          if (attr.name.toLowerCase().startsWith('on')) el.removeAttribute(attr.name);
        });
      });
    }

    // 2. Remove inline CSS
    if (removeStyles.getValue()) {
      doc.querySelectorAll('*').forEach(el => el.removeAttribute('style'));
    }

    // 3. Remove classes and IDs
    if (removeClasses.getValue()) {
      doc.querySelectorAll('*').forEach(el => {
        el.removeAttribute('class');
        el.removeAttribute('id');
      });
    }
    
    // 4. Strip out images entirely
    if (removeImages.getValue()) {
      doc.querySelectorAll('img, picture, svg, figure').forEach(el => el.remove());
    }

    // 5. Unlink text (remove <a> tags but keep the text)
    if (removeLinks.getValue()) {
      doc.querySelectorAll('a').forEach(el => {
        const text = document.createTextNode(el.textContent);
        el.parentNode.replaceChild(text, el);
      });
    }

    // 6. Fix Relative URLs so preview images load
    if (fixUrls.getValue()) {
      const baseUrl = window.location.origin;
      doc.querySelectorAll('img, a').forEach(el => {
        if (el.tagName === 'IMG' && el.getAttribute('src')) {
          try { el.src = new URL(el.getAttribute('src'), baseUrl).href; } catch(e){}
        }
        if (el.tagName === 'A' && el.getAttribute('href')) {
          try { el.href = new URL(el.getAttribute('href'), baseUrl).href; } catch(e){}
        }
      });
    }

    // 7. Strip empty tags
    if (removeEmpty.getValue()) {
      const emptyTags = doc.querySelectorAll('p:empty, span:empty, div:empty, a:empty, b:empty, i:empty, strong:empty, h1:empty, h2:empty, h3:empty');
      emptyTags.forEach(t => {
          if (t.tagName !== 'IMG' && t.tagName !== 'BR' && t.tagName !== 'HR') t.remove();
      });
    }

    return doc.body.innerHTML;
  }

  function updatePreview() {
    previewFrame.innerHTML = cleanHtml(inputArea.value);
  }

  // Bind live updates
  inputArea.addEventListener('input', updatePreview);
  [removeStyles, removeClasses, removeScripts, removeEmpty, removeImages, removeLinks, fixUrls].forEach(t => {
    t.wrapper.addEventListener('change', updatePreview);
  });

  // --- 🚀 ACTION BUTTONS ---
  const btnRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0' } });
  
  btnRow.appendChild(GDI.createButton('🧹 Sanitize & Format', () => {
    const cleanedText = cleanHtml(inputArea.value);
    
    // Simple HTML formatting (Adds newlines around block elements)
    const formatted = cleanedText
      .replace(/(>)(<)(\/*)/g, '$1\n$2')
      .replace(/(<[a-z0-9]+[^>]*>)/gi, '\n$1')
      .replace(/(<\/[a-z0-9]+>)/gi, '$1\n')
      .replace(/\n\s*\n/g, '\n')
      .trim();
    
    inputArea.value = formatted;
    updatePreview();
    
    inputArea.style.background = 'var(--gdi-success-light)';
    setTimeout(() => inputArea.style.background = 'var(--gdi-surface)', 400);
    GDI.showNotification('HTML Sanitized & Formatted!', 'success');
  }, { variant: 'primary', fullWidth: true }));
  
  btnRow.appendChild(GDI.createButton('📦 Minify HTML', () => {
    const cleanedText = cleanHtml(inputArea.value);
    const minified = cleanedText.replace(/\n/g, '').replace(/\s{2,}/g, ' ').replace(/>\s+</g, '><').trim();
    
    inputArea.value = minified;
    updatePreview();
    GDI.showNotification('HTML Minified!', 'info');
  }, { variant: 'secondary', fullWidth: true }));

  btnRow.appendChild(GDI.createButton('📋 Copy Code', () => {
    GDI.copyToClipboard(inputArea.value).then(() => GDI.showNotification('Copied to clipboard!', 'success'));
  }, { variant: 'secondary', fullWidth: true }));

  content.appendChild(btnRow);

  GDI.createModal('HTML Cleaner & Live Preview', content, { width: '1000px', maxWidth: '95vw' });
}

// ==================== EXPORT ====================

    Object.assign(window.SEOTools, {
      toolCustomTemplate,
      toolCopyUrl, toolCopyDomain, toolScrollToBottom, toolUrlSlugGenerator,
      toolWhatsappLinkGenerator, toolEmailExtractor, toolHighlightDoFollow,
      toolRemoveHighlights,
      toolExtractLinks, toolExtractDomains, toolExtractSocial, toolFindBlog,
      toolFindGuestPost, toolFillContactForm, toolSearchOperators,
      toolPaymentForm, toolArticleForm, toolFollowupForm, toolOutreachTemplates,
      toolCancelForm, toolNextPage, toolDeclinedResponse, toolInvoiceForm,
      toolBulkUrlOpener, toolFullPageCapture, toolCheckPageSpeed, toolCheckRobotsTxt,
      toolCheckSitemap, toolAnalyzeKeywordDensity, toolShowSerpPreview,
      toolCheckBrokenLinks, toolExtractBulkGoogleDomains,
      toolShowMetrics, toolCurrencyCopier, toolOptimizeUrl, 
      toolGenerateTitles, toolCheckPublicationDate, toolTestMobileUsability, 
      toolGenerateAIMeta, toolGenerateAltText, toolGenerateAITopics, 
      toolFindLinkProspects, toolFindResourcePages, toolFindLocalKeywords, 
      toolGenerateHreflang,
     toolAuditChecklist,  toolFindLocalCitations,
      
      // ADD THE MISSING ADVANCED TOOLS HERE:
      toolExtractColorTheme, 
      toolExtractTypography, toolSocialCardPreview, toolImageDownloader,
      toolClearSiteData, toolMultiDeviceTester, toolBulkCurrencyConverter, toolReportBuilder, 
      toolExportAgencyReport, toolLinkBuildingChecklist, toolCoreAuditsDashboard,
      toolDatabaseImporter, toolHtmlCleaner
    });
    
  })();
}
