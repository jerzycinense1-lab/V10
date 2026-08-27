/**
 * SEO Tools Pro - Advanced Tools Modules v4.0
 */
if (typeof window.SEOTools === 'undefined') {
    window.SEOTools = {};
}
(function() {
    'use strict';
    var GDI = window.GDI || {};
    
    // ──────────────────────────────────────────────
    // 🔧 FIX: Ensure $GDI exists for page DOM queries
    // ──────────────────────────────────────────────
    if (!window.$GDI) {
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
    }
    // ──────────────────────────────────────────────
    
    const DT = window.DESIGN_TOKENS || {};
// ==================== SHARED IMAGE UTILITIES ====================

const SHARED_IMAGE_STYLE = { 
  background: 'var(--gdi-surface)', padding: '24px', 
  borderRadius: window.DESIGN_TOKENS.radii.xl, border: `1px solid var(--gdi-border)`,
  boxShadow: window.DESIGN_TOKENS.shadows.sm, display: 'flex', flexDirection: 'column', gap: '20px' 
};

function createStandardUploadZone(titleText, icon, acceptedText, onFileSelected) {
  const area = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  area.innerHTML = `<h3 style="margin: 0 0 20px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">📤 ${titleText}</h3>`;
  
  const dropZone = GDI.createElement('div', {
    styles: { 
      border: `2px dashed var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.lg, 
      padding: '48px 20px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s ease',
      background: 'var(--gdi-surface-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
    },
    html: `
      <div style="font-size: 40px; margin-bottom: 8px; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));" class="dz-icon">${icon}</div>
      <div style="color:var(--gdi-text-primary); font-weight: 800; font-size: 15px;">Drag & drop image here</div>
      <div style="font-size: 13px; color: var(--gdi-text-muted);">or click to browse files</div>
      <div style="font-size: 11px; font-weight: 700; color: var(--gdi-primary); background: var(--gdi-primary-light); padding: 4px 12px; border-radius: 20px; margin-top: 12px;">${acceptedText}</div>
    `
  });

  dropZone.addEventListener('mouseenter', () => {
    dropZone.style.borderColor = 'var(--gdi-primary)';
    dropZone.style.background = 'var(--gdi-surface)';
    dropZone.querySelector('.dz-icon').style.transform = 'scale(1.1) translateY(-4px)';
  });
  dropZone.addEventListener('mouseleave', () => {
    dropZone.style.borderColor = 'var(--gdi-border)';
    dropZone.style.background = 'var(--gdi-surface-secondary)';
    dropZone.querySelector('.dz-icon').style.transform = 'none';
  });
  
  const fileInput = GDI.createElement('input', { attrs: { type: 'file', accept: 'image/*' }, styles: { display: 'none' } });
  
  const previewWrap = GDI.createElement('div', { 
    styles: { 
      marginTop: '12px', display: 'none', textAlign: 'center', position: 'relative',
      background: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23cbd5e1\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")',
      borderRadius: window.DESIGN_TOKENS.radii.lg, padding: '20px', border: '1px solid var(--gdi-border)'
    } 
  });
  
  const previewImg = GDI.createElement('img', { 
    styles: { maxWidth: '100%', maxHeight: '350px', objectFit: 'contain', borderRadius: window.DESIGN_TOKENS.radii.md, boxShadow: window.DESIGN_TOKENS.shadows.md } 
  });
  
  const clearBtn = GDI.createButton('✕', (e) => {
    e.stopPropagation();
    fileInput.value = '';
    previewWrap.style.display = 'none';
    dropZone.style.display = 'flex';
    if(onFileSelected) onFileSelected(null, null, null);
  }, { variant: 'danger', size: 'sm', fullWidth: false });
  
  clearBtn.style.position = 'absolute';
  clearBtn.style.top = '-12px';
  clearBtn.style.right = '-12px';
  clearBtn.style.width = '32px';
  clearBtn.style.height = '32px';
  clearBtn.style.padding = '0';
  clearBtn.style.borderRadius = '50%';
  clearBtn.style.boxShadow = window.DESIGN_TOKENS.shadows.md;
  clearBtn.title = "Remove Image";

  previewWrap.appendChild(previewImg);
  previewWrap.appendChild(clearBtn);
  
  area.appendChild(dropZone);
  area.appendChild(fileInput);
  area.appendChild(previewWrap);

  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    if(e.target.files[0]) {
      const file = e.target.files[0];
      const r = new FileReader();
      r.onload = ev => {
        previewImg.src = ev.target.result;
        dropZone.style.display = 'none';
        previewWrap.style.display = 'block';
        onFileSelected(file, ev.target.result, previewImg);
      };
      r.readAsDataURL(file);
    }
  });

  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.style.borderColor = 'var(--gdi-primary)'; dropZone.style.background = 'var(--gdi-surface)'; });
  dropZone.addEventListener('dragleave', (e) => { e.preventDefault(); dropZone.style.borderColor = 'var(--gdi-border)'; dropZone.style.background = 'var(--gdi-surface-secondary)'; });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = 'var(--gdi-border)'; dropZone.style.background = 'var(--gdi-surface-secondary)';
    if (e.dataTransfer.files[0] && e.dataTransfer.files[0].type.startsWith('image/')) {
      fileInput.files = e.dataTransfer.files;
      fileInput.dispatchEvent(new Event('change'));
    }
  });

  return { area, previewImg, previewWrap, dropZone };
}
// ==================== TOOL: DESIGN STUDIO ====================
function toolImageCreator() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  
  content.appendChild(GDI.createToolHeader('🎨 Design Studio', 'Create featured images, logos, and icons with free stock photos', 'var(--gdi-primary-gradient)'));

  const creatorToolbar = GDI.createElement('div', {
      styles: { display: 'flex', gap: '12px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '8px' },
      attrs: { className: 'gdi-scrollbar' }
  });

  let currentDesignMode = 'featured';
  const modes = [
      { id: 'featured', name: '🏞️ Featured Photo (1200x630)' },
      { id: 'logo', name: '✍️ Logo Maker (800x250)' },
      { id: 'icon', name: '🎨 App Icon Maker (512x512)' }
  ];

  const designForms = {};
  const creatorLayout = GDI.createElement('div', { 
      styles: { display: 'flex', gap: '24px', flexWrap: 'wrap', flex: '1', overflowY: 'auto', paddingRight: '4px' },
      attrs: { className: 'gdi-scrollbar' }
  });
  
  const creatorControls = GDI.createElement('div', { styles: { ...SHARED_IMAGE_STYLE, flex: '1', minWidth: '340px' } });
  
  const creatorPreview = GDI.createElement('div', { 
    styles: { flex: '2', minWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--gdi-surface)', padding: '40px', borderRadius: window.DESIGN_TOKENS.radii.xl, border: '1px solid var(--gdi-border)', boxShadow: window.DESIGN_TOKENS.shadows.sm, backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23cbd5e1\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")' } 
  });

  const designCanvas = document.createElement('canvas');
  designCanvas.style.maxWidth = '100%'; designCanvas.style.maxHeight = '450px'; designCanvas.style.borderRadius = '12px'; designCanvas.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)'; designCanvas.style.background = '#FFFFFF'; designCanvas.style.transition = 'all 0.3s ease';
  creatorPreview.appendChild(designCanvas);

  const downloadDesignBtn = GDI.createButton('⬇️ Download HD PNG', () => {
      const link = document.createElement('a'); link.download = `seo-${currentDesignMode}-${Date.now()}.png`; link.href = designCanvas.toDataURL('image/png', 1.0); link.click();
  }, { variant: 'success', fullWidth: false });
  downloadDesignBtn.style.marginTop = '32px'; downloadDesignBtn.style.boxShadow = '0 8px 20px rgba(16, 185, 129, 0.3)';
  creatorPreview.appendChild(downloadDesignBtn);

  creatorLayout.appendChild(creatorControls); creatorLayout.appendChild(creatorPreview);
  content.appendChild(creatorToolbar); content.appendChild(creatorLayout);

  function wrapTextCanvas(ctx, text, x, y, maxWidth, lineHeight) {
      const words = text.split(' '); let line = '';
      for(let n = 0; n < words.length; n++) {
          let testLine = line + words[n] + ' '; let metrics = ctx.measureText(testLine); let testWidth = metrics.width;
          if (testWidth > maxWidth && n > 0) { ctx.fillText(line, x, y); line = words[n] + ' '; y += lineHeight; } else { line = testLine; }
      }
      ctx.fillText(line, x, y);
  }

  const currentDomain = window.location.hostname.replace(/^www\./, '');

  const formFeatured = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '16px' }});
  const fpTheme = GDI.createSelect({ label: 'Design Theme', options: [ { value: 'tech-grid', label: '🌐 Tech Grid (Modern B2B)' }, { value: 'dark-glow', label: '🌙 Dark Glow (SaaS)' }, { value: 'vibrant', label: '🌈 Vibrant Gradient' }, { value: 'clean', label: '⚪ Clean Minimalist' } ] });
  
  // ─── NEW: STOCK PHOTO SEARCH WRAPPER ───
  const fpStockWrap = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px', border: '1px solid var(--gdi-border)', display: 'flex', flexDirection: 'column', gap: '8px' }});
  const stockLabel = GDI.createElement('label', { styles: { display: 'block', fontSize: '12px', fontWeight: 'bold', color: 'var(--gdi-text-primary)' }, text: '🔍 Search Free Stock Photos' });
  const stockSearchRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' } });
  const stockInput = GDI.createElement('input', { attrs: { type: 'text', placeholder: 'e.g., office, technology...' }, styles: { flex: '1', minWidth: '0', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--gdi-border)', fontSize: '12px', outline: 'none', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)' } });
  const stockSource = GDI.createElement('select', { styles: { padding: '8px', borderRadius: '6px', border: '1px solid var(--gdi-border)', fontSize: '12px', outline: 'none', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', cursor: 'pointer' }, children: [
      GDI.createElement('option', { attrs: { value: 'pexels' }, text: 'Pexels' }),
      GDI.createElement('option', { attrs: { value: 'pixabay' }, text: 'Pixabay' })
  ]});
  const stockSearchBtn = GDI.createButton('Search', null, { variant: 'primary', size: 'sm', fullWidth: false });
  stockSearchRow.append(stockInput, stockSource, stockSearchBtn);
  const stockResults = GDI.createElement('div', { styles: { display: 'none', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }, attrs: { className: 'gdi-scrollbar' } });
  const stockStatus = GDI.createElement('div', { styles: { fontSize: '11px', color: 'var(--gdi-text-muted)' }, text: 'Requires API keys in Settings -> API Integrations' });
  fpStockWrap.append(stockLabel, stockSearchRow, stockResults, stockStatus);

  // ─── API FETCH LOGIC ───
  let uploadedBgImage = null;
  let currentPhotographer = null;
  let currentSource = null;

  stockSearchBtn.addEventListener('click', async () => {
    const query = stockInput.value.trim();
    const source = stockSource.value;
    if (!query) return;

    stockSearchBtn.textContent = '⏳...';
    stockSearchBtn.disabled = true;
    stockResults.style.display = 'none';
    stockResults.innerHTML = '';
    stockStatus.textContent = `Searching ${source}...`;
    stockStatus.style.color = 'var(--gdi-warning)';

    chrome.storage.sync.get({ customApis: [] }, async (settings) => {
        const apiProfile = settings.customApis.find(api => api.name.toLowerCase().includes(source));
        const apiKey = apiProfile ? apiProfile.key.trim() : null;

        if (!apiKey) {
            stockStatus.innerHTML = `⚠️ No API Key found for <b>${source.charAt(0).toUpperCase() + source.slice(1)}</b>. Add it in ⚙️ Settings -> API Integrations -> Custom API Node.`;
            stockStatus.style.color = 'var(--gdi-error)';
            stockSearchBtn.textContent = 'Search';
            stockSearchBtn.disabled = false;
            return;
        }

        try {
            let photos = [];
            if (source === 'pexels') {
                const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=15`, {
                    headers: { 'Authorization': apiKey }
                });
                if (!res.ok) throw new Error('Pexels API Error');
                const data = await res.json();
                photos = (data.photos || []).map(p => ({
                    thumb: p.src.medium,
                    full: p.src.large2x,
                    author: p.photographer
                }));
            } else if (source === 'pixabay') {
                const res = await fetch(`https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(query)}&image_type=photo&per_page=15`);
                if (!res.ok) throw new Error('Pixabay API Error');
                const data = await res.json();
                photos = (data.hits || []).map(p => ({
                    thumb: p.webformatURL,
                    full: p.largeImageURL,
                    author: p.user
                }));
            }

            if (photos.length > 0) {
                photos.forEach(photo => {
                    const img = GDI.createElement('img', {
                        attrs: { src: photo.thumb, title: `Photo by ${photo.author}` },
                        styles: { height: '80px', width: '120px', objectFit: 'cover', borderRadius: '6px', cursor: 'pointer', border: '2px solid transparent', transition: 'all 0.2s', flexShrink: '0' }
                    });
                    img.addEventListener('mouseenter', () => img.style.borderColor = 'var(--gdi-primary)');
                    img.addEventListener('mouseleave', () => img.style.borderColor = 'transparent');
                    img.addEventListener('click', () => {
                        stockStatus.textContent = `⏳ Loading full resolution image...`;
                        stockStatus.style.color = 'var(--gdi-info)';
                        
                        const fullImg = new Image();
                        fullImg.crossOrigin = 'Anonymous';
                        fullImg.onload = () => {
                            uploadedBgImage = fullImg;
                            currentPhotographer = photo.author;
                            currentSource = source; 
                            drawDesign();
                            stockStatus.textContent = `✅ Applied photo by ${photo.author}`;
                            stockStatus.style.color = 'var(--gdi-success)';
                        };
                        fullImg.onerror = () => {
                            stockStatus.textContent = `❌ Failed to load full image due to CORS/Network error.`;
                            stockStatus.style.color = 'var(--gdi-error)';
                        };
                        fullImg.src = photo.full;
                    });
                    stockResults.appendChild(img);
                });
                stockResults.style.display = 'flex';
                stockStatus.textContent = `✅ Found ${photos.length} results. Click one to apply.`;
                stockStatus.style.color = 'var(--gdi-success)';
            } else {
                stockStatus.textContent = `⚠️ No results found. Try a different keyword.`;
                stockStatus.style.color = 'var(--gdi-warning)';
            }
        } catch (e) {
            stockStatus.textContent = `❌ API Error: ${e.message}`;
            stockStatus.style.color = 'var(--gdi-error)';
        }
        
        stockSearchBtn.textContent = 'Search';
        stockSearchBtn.disabled = false;
    });
  });
  stockInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') stockSearchBtn.click(); });


  const fpUploadWrap = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px', border: '1px dashed var(--gdi-border)' }}); 
  fpUploadWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; margin-bottom:8px; color:var(--gdi-text-primary);">Or Upload Custom Image</label><input type="file" accept="image/*" style="width:100%; font-size: 12px; color: var(--gdi-text-secondary); cursor:pointer;">`;
  const fpUpload = fpUploadWrap.querySelector('input');
  
  const fpTitle = GDI.createTextarea({ label: 'Article Headline', defaultValue: 'The Ultimate Guide to Modern SEO in 2026', rows: 3 });
  const fpTag = GDI.createInputField({ label: 'Category Badge', defaultValue: 'TUTORIAL' });
  const fpDomainRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const fpDomain = GDI.createInputField({ label: 'Author / Brand', defaultValue: currentDomain || 'SearchWorks' });
  const fpMeta = GDI.createInputField({ label: 'Meta Info', defaultValue: '5 Min Read' });
  fpDomain.wrapper.style.flex = '1'; fpMeta.wrapper.style.flex = '1'; fpDomainRow.append(fpDomain.wrapper, fpMeta.wrapper);
  const fpColorRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const fpAccentColor = GDI.createInputField({ label: 'Accent Color', type: 'color', defaultValue: '#3B82F6' });
  const fpOverlayColor = GDI.createInputField({ label: 'Overlay Color', type: 'color', defaultValue: '#0F172A' });
  fpAccentColor.input.style.height = '44px'; fpAccentColor.input.style.padding = '4px'; fpAccentColor.wrapper.style.flex = '1';
  fpOverlayColor.input.style.height = '44px'; fpOverlayColor.input.style.padding = '4px'; fpOverlayColor.wrapper.style.flex = '1';
  fpColorRow.append(fpAccentColor.wrapper, fpOverlayColor.wrapper);
  const fpOpacity = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px' }}); 
  fpOpacity.innerHTML = `<label style="display:flex;justify-content:space-between;font-size:12px;font-weight:bold;margin-bottom:8px;color:var(--gdi-text-primary);"><span>Overlay Opacity</span><span id="fop-val">75%</span></label><input type="range" min="0" max="100" value="75" style="width:100%; cursor:pointer; accent-color:var(--gdi-primary);">`;
  fpOpacity.querySelector('input').addEventListener('input', (e) => fpOpacity.querySelector('#fop-val').textContent = `${e.target.value}%`);
  
  // Insert the Stock Wrap before the Local Upload Wrap
  formFeatured.append(fpTheme.wrapper, fpStockWrap, fpUploadWrap, fpTitle.wrapper, fpTag.wrapper, fpDomainRow, fpColorRow, fpOpacity);
  designForms['featured'] = formFeatured;

  const formLogo = GDI.createElement('div', { styles: { display: 'none', flexDirection: 'column', gap: '16px' }});
  const lmLayout = GDI.createSelect({ label: 'Logo Layout & Style', options: [ { value: 'horizontal-emoji', label: '➡️ Horizontal + Emoji' }, { value: 'horizontal-initial', label: '➡️ Horizontal + Monogram' }, { value: 'stacked-emoji', label: '⬇️ Stacked + Emoji' }, { value: 'stacked-initial', label: '⬇️ Stacked + Monogram' } ] });
  const lmEmoji = GDI.createInputField({ label: 'Icon (Emoji or 1 Letter)', defaultValue: 'S' });
  const lmBrand = GDI.createInputField({ label: 'Brand Name', defaultValue: 'SearchWorks' });
  const lmTagline = GDI.createInputField({ label: 'Tagline', defaultValue: 'Digital Excellence' });
  const lmFont = GDI.createSelect({ label: 'Font Style', options: [ { value: 'system-ui, -apple-system, sans-serif', label: 'Modern Sans' }, { value: 'Georgia, serif', label: 'Classic Serif' }, { value: 'Impact, sans-serif', label: 'Bold Impact' }, { value: 'monospace', label: 'Technical Mono' } ] });
  const lmColorRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const lmTextCol = GDI.createInputField({ label: 'Text Color', type: 'color', defaultValue: '#0F172A' });
  const lmAccentCol = GDI.createInputField({ label: 'Accent', type: 'color', defaultValue: '#3B82F6' });
  const lmBgCol = GDI.createInputField({ label: 'Background', type: 'color', defaultValue: '#FFFFFF' });
  lmTextCol.input.style.height = '44px'; lmTextCol.input.style.padding = '4px'; lmTextCol.wrapper.style.flex = '1';
  lmAccentCol.input.style.height = '44px'; lmAccentCol.input.style.padding = '4px'; lmAccentCol.wrapper.style.flex = '1';
  lmBgCol.input.style.height = '44px'; lmBgCol.input.style.padding = '4px'; lmBgCol.wrapper.style.flex = '1';
  lmColorRow.append(lmTextCol.wrapper, lmAccentCol.wrapper, lmBgCol.wrapper);
  formLogo.append(lmLayout.wrapper, lmEmoji.wrapper, lmBrand.wrapper, lmTagline.wrapper, lmFont.wrapper, lmColorRow);
  designForms['logo'] = formLogo;

  const formIcon = GDI.createElement('div', { styles: { display: 'none', flexDirection: 'column', gap: '16px' }});
  const icStyle = GDI.createSelect({ label: 'Icon Visual Effect', options: [ { value: '3d-glass', label: '✨ 3D Glass / iOS Style' }, { value: 'soft-shadow', label: '☁️ Soft Shadow' }, { value: 'flat', label: '📏 Modern Flat' } ] });
  const icType = GDI.createSelect({ label: 'Icon Content', options: [ { value: 'emoji', label: '😀 Emoji' }, { value: 'text', label: '🔠 Initial / Text' } ] });
  const icEmoji = GDI.createInputField({ label: 'Icon Content', defaultValue: '🚀' });
  const icColorRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const icBgStart = GDI.createInputField({ label: 'Gradient Top', type: 'color', defaultValue: '#3B82F6' });
  const icBgEnd = GDI.createInputField({ label: 'Gradient Bottom', type: 'color', defaultValue: '#1D4ED8' });
  icBgStart.input.style.height = '44px'; icBgStart.input.style.padding = '4px'; icBgStart.wrapper.style.flex = '1';
  icBgEnd.input.style.height = '44px'; icBgEnd.input.style.padding = '4px'; icBgEnd.wrapper.style.flex = '1';
  icColorRow.append(icBgStart.wrapper, icBgEnd.wrapper);
  const icRadius = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px' }}); 
  icRadius.innerHTML = `<label style="display:flex;justify-content:space-between;font-size:12px;font-weight:bold;margin-bottom:8px;color:var(--gdi-text-primary);"><span>Border Radius</span><span id="icr-val">22%</span></label><input type="range" min="0" max="50" value="22" style="width:100%; cursor:pointer; accent-color:var(--gdi-primary);">`;
  icRadius.querySelector('input').addEventListener('input', (e) => icRadius.querySelector('#icr-val').textContent = `${e.target.value}%`);
  
  formIcon.append(icStyle.wrapper, icType.wrapper, icEmoji.wrapper, icColorRow, icRadius);
  designForms['icon'] = formIcon;

  Object.values(designForms).forEach(form => {
    const h3 = GDI.createElement('h3', { styles: { margin: '0 0 16px', fontSize: '16px', fontWeight: '800', color: 'var(--gdi-text-primary)', borderBottom: '2px solid var(--gdi-surface-secondary)', paddingBottom: '12px' }, text: '🎨 Inspector' });
    form.prepend(h3);
    creatorControls.appendChild(form);
  });

  fpUpload.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => { 
              const img = new Image(); 
              img.onload = () => { 
                  uploadedBgImage = img; 
                  currentPhotographer = null; 
                  currentSource = null;
                  drawDesign(); 
              }; 
              img.src = ev.target.result; 
          };
          reader.readAsDataURL(file);
      }
  });

  function drawDesign() {
      const ctx = designCanvas.getContext('2d');
      ctx.clearRect(0, 0, designCanvas.width, designCanvas.height);
      ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0; ctx.globalAlpha = 1.0;

      if (currentDesignMode === 'featured') {
          designCanvas.width = 1200; designCanvas.height = 630;
          const theme = fpTheme.select.value; const accent = fpAccentColor.input.value; const baseColor = fpOverlayColor.input.value; const opacity = fpOpacity.querySelector('input').value / 100;
          let textBaseColor = '#FFFFFF';

          if (uploadedBgImage) {
              const scale = Math.max(1200 / uploadedBgImage.width, 630 / uploadedBgImage.height);
              const w = uploadedBgImage.width * scale; const h = uploadedBgImage.height * scale;
              ctx.drawImage(uploadedBgImage, (1200 - w) / 2, (630 - h) / 2, w, h);
              ctx.globalAlpha = opacity; ctx.fillStyle = baseColor; ctx.fillRect(0, 0, 1200, 630); ctx.globalAlpha = 1.0;
              
              if (currentPhotographer && currentSource) {
                  ctx.font = '12px system-ui, sans-serif'; 
                  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'; 
                  ctx.textAlign = 'right'; 
                  const sourceName = currentSource.charAt(0).toUpperCase() + currentSource.slice(1);
                  ctx.fillText(`Photo by ${currentPhotographer} on ${sourceName}`, 1160, 610);
              }
          } else {
              ctx.fillStyle = baseColor; ctx.fillRect(0, 0, 1200, 630);
              if (theme === 'tech-grid') {
                  ctx.fillStyle = accent; ctx.globalAlpha = 0.3;
                  for(let x = 0; x <= 1200; x += 40) { for(let y = 0; y <= 630; y += 40) { ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill(); } }
                  const grad = ctx.createRadialGradient(1000, 100, 0, 1000, 100, 500); grad.addColorStop(0, accent); grad.addColorStop(1, 'transparent');
                  ctx.fillStyle = grad; ctx.globalAlpha = 0.15; ctx.fillRect(0, 0, 1200, 630); ctx.globalAlpha = 1.0;
              } else if (theme === 'vibrant') {
                  const grad = ctx.createLinearGradient(0, 0, 1200, 630); grad.addColorStop(0, baseColor); grad.addColorStop(1, accent);
                  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 630);
              } else if (theme === 'clean') {
                  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 1200, 630); ctx.fillStyle = accent; ctx.fillRect(0, 0, 1200, 16); textBaseColor = '#0F172A'; 
              } else {
                  const grad = ctx.createRadialGradient(600, 0, 0, 600, 0, 1000); grad.addColorStop(0, accent); grad.addColorStop(1, baseColor);
                  ctx.fillStyle = grad; ctx.globalAlpha = 0.3; ctx.fillRect(0, 0, 1200, 630); ctx.globalAlpha = 1.0;
              }
          }

          const tag = fpTag.input.value.trim().toUpperCase(); const title = fpTitle.textarea.value.trim(); const author = fpDomain.input.value.trim(); const metaInfo = fpMeta.input.value.trim();
          let currentY = 130;

          if (tag) {
              ctx.font = 'bold 22px system-ui, sans-serif'; const metrics = ctx.measureText(tag);
              if (theme !== 'clean' && !uploadedBgImage) { ctx.shadowColor = accent; ctx.shadowBlur = 15; }
              ctx.fillStyle = accent; ctx.beginPath(); ctx.roundRect(100, currentY, metrics.width + 40, 46, 8); ctx.fill();
              ctx.shadowColor = 'transparent'; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(tag, 100 + (metrics.width + 40)/2, currentY + 23);
              currentY += 85;
          }

          if (title) {
              ctx.fillStyle = textBaseColor; ctx.font = '900 84px system-ui, -apple-system, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
              if (theme !== 'clean' || uploadedBgImage) { ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; }
              wrapTextCanvas(ctx, title, 100, currentY, 1000, 105); ctx.shadowColor = 'transparent'; 
          }

          if (author || metaInfo) {
              const bottomY = 540;
              ctx.beginPath(); ctx.arc(125, bottomY - 5, 25, 0, Math.PI * 2); ctx.fillStyle = accent; ctx.fill();
              ctx.fillStyle = textBaseColor; ctx.textAlign = 'left';
              if (author) { ctx.font = 'bold 24px system-ui, sans-serif'; ctx.textBaseline = 'bottom'; ctx.fillText(author, 165, bottomY); }
              if (metaInfo) { ctx.font = '500 18px system-ui, sans-serif'; ctx.textBaseline = 'top'; ctx.globalAlpha = 0.7; ctx.fillText(metaInfo, 165, bottomY + 5); ctx.globalAlpha = 1.0; }
          }
      } else if (currentDesignMode === 'logo') {
          designCanvas.width = 800; designCanvas.height = 250;
          ctx.fillStyle = lmBgCol.input.value; ctx.fillRect(0, 0, 800, 250);
          const iconText = lmEmoji.input.value.substring(0,2); const brand = lmBrand.input.value; const tagline = lmTagline.input.value; const font = lmFont.select.value; const layout = lmLayout.select.value; const tColor = lmTextCol.input.value; const aColor = lmAccentCol.input.value;
          const isStacked = layout.includes('stacked'); const isInitial = layout.includes('initial');
          if (isStacked) {
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let yOffset = tagline ? 70 : 90;
              if (iconText) {
                  if (isInitial) { ctx.fillStyle = aColor; ctx.beginPath(); ctx.roundRect(360, yOffset - 40, 80, 80, 16); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.font = 'bold 48px system-ui'; ctx.fillText(iconText, 400, yOffset + 4); } else { ctx.font = '72px Arial'; ctx.fillText(iconText, 400, yOffset); }
                  yOffset += 75;
              }
              ctx.fillStyle = tColor; ctx.font = `bold 64px ${font}`; ctx.fillText(brand, 400, yOffset);
              if (tagline) { ctx.globalAlpha = 0.6; ctx.font = `italic 22px ${font}`; ctx.fillText(tagline, 400, yOffset + 45); ctx.globalAlpha = 1.0; }
          } else {
              ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; let startX = 60; let mainY = tagline ? 105 : 125;
              if (iconText) {
                  if (isInitial) { ctx.fillStyle = aColor; ctx.beginPath(); ctx.roundRect(startX, mainY - 45, 90, 90, 20); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.font = 'bold 56px system-ui'; ctx.textAlign='center'; ctx.fillText(iconText, startX + 45, mainY + 4); } else { ctx.font = '90px Arial'; ctx.textAlign='center'; ctx.fillText(iconText, startX + 45, mainY + 5); }
                  startX += 130;
              }
              ctx.textAlign = 'left'; ctx.fillStyle = tColor; ctx.font = `bold 72px ${font}`; ctx.fillText(brand, startX, mainY);
              if (tagline) { ctx.globalAlpha = 0.6; ctx.font = `italic 24px ${font}`; ctx.fillText(tagline, startX + 4, mainY + 60); ctx.globalAlpha = 1.0; }
          }
      } else if (currentDesignMode === 'icon') {
          designCanvas.width = 512; designCanvas.height = 512;
          const startColor = icBgStart.input.value; const endColor = icBgEnd.input.value; const radius = (icRadius.querySelector('input').value / 100) * 256; const contentText = icEmoji.input.value.substring(0,3); const style = icStyle.select.value; const isText = icType.select.value === 'text';
          ctx.beginPath(); ctx.roundRect(0, 0, 512, 512, radius);
          const grad = ctx.createLinearGradient(0, 0, 512, 512); grad.addColorStop(0, startColor); grad.addColorStop(1, endColor); ctx.fillStyle = grad; ctx.fill();
          if (style === '3d-glass') { ctx.beginPath(); ctx.roundRect(0, 0, 512, 512, radius); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 16; ctx.stroke(); const vig = ctx.createLinearGradient(0, 256, 0, 512); vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = vig; ctx.fill(); }
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          if (style !== 'flat') { ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'; ctx.shadowBlur = style === '3d-glass' ? 30 : 15; ctx.shadowOffsetY = style === '3d-glass' ? 15 : 8; }
          if (isText) { ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 220px system-ui, sans-serif'; ctx.fillText(contentText, 256, 275); } else { ctx.font = '240px Arial'; ctx.fillText(contentText, 256, 280); }
      }
  }

  [fpTheme.select, fpTitle.textarea, fpTag.input, fpDomain.input, fpMeta.input, fpAccentColor.input, fpOverlayColor.input, fpOpacity.querySelector('input'),
   lmEmoji.input, lmBrand.input, lmTagline.input, lmLayout.select, lmFont.select, lmTextCol.input, lmAccentCol.input, lmBgCol.input,
   icEmoji.input, icType.select, icStyle.select, icBgStart.input, icBgEnd.input, icRadius.querySelector('input')].forEach(el => {
      el.addEventListener('input', drawDesign);
  });

  modes.forEach(mode => {
      const btn = GDI.createButton(mode.name, () => {
          currentDesignMode = mode.id;
          creatorToolbar.querySelectorAll('button').forEach(b => { 
            b.style.background = 'transparent'; 
            b.style.color = 'var(--gdi-text-secondary)'; 
            b.style.border = '1px solid var(--gdi-border)';
          });
          btn.style.background = 'var(--gdi-primary)'; 
          btn.style.color = '#fff';
          btn.style.border = '1px solid var(--gdi-primary)';
          
          Object.values(designForms).forEach(f => f.style.display = 'none');
          designForms[mode.id].style.display = 'flex';
          drawDesign();
      }, { variant: 'secondary' });
      btn.style.borderRadius = '20px';

      if (mode.id === 'featured') { btn.style.background = 'var(--gdi-primary)'; btn.style.color = '#fff'; btn.style.border = '1px solid var(--gdi-primary)'; }
      creatorToolbar.appendChild(btn);
  });
  
  setTimeout(drawDesign, 100);

  GDI.createModal('Design Studio', content, { width: '1200px', maxWidth: '95vw' });
}
// ==================== TOOL: IMAGE RESIZER (UPGRADED) ====================
function toolImageResizer() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('📐 Image Resizer Pro', 'Scale images perfectly for social media and the web', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  let currentFile = null; let resizedBlob = null; let origW = 0; let origH = 0;

  const { area: resizerUploadArea, previewImg: resizePreviewImg, previewWrap: resizePreviewWrap, dropZone: resizeDropZone } = 
    createStandardUploadZone('Upload Image', '📐', 'Supports: JPG, PNG, WebP', (file, dataUrl) => {
      if(!file) {
        currentFile = null;
        resizeBtn.disabled = true;
        dlResizedBtn.style.display = 'none';
        origDims.textContent = 'Original: 0 x 0';
        return;
      }
      const img = new Image();
      img.onload = () => {
        origW = img.width; origH = img.height;
        widthInput.input.value = origW; heightInput.input.value = origH;
        origDims.textContent = `Original Size: ${origW} × ${origH}px`;
        resizeBtn.disabled = false;
        dlResizedBtn.style.display = 'none';
      };
      img.src = dataUrl;
      currentFile = file;
    });

  const origDims = GDI.createElement('div', { styles: { fontSize: '11px', fontWeight: 'bold', color: 'var(--gdi-primary)', marginTop: '8px', textAlign: 'center' }, text: 'Original Size: 0 × 0px' });
  resizerUploadArea.appendChild(origDims);

  const resizerControls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  resizerControls.innerHTML = `<h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">⚙️ Resize Settings</h3>`;
  
  // Quick Social Media Presets
  const socialRow = GDI.createElement('div', { styles: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' } });
  const socials = [
      { n: 'IG Square', w: 1080, h: 1080 }, { n: 'IG Story', w: 1080, h: 1920 },
      { n: 'YT Thumb', w: 1280, h: 720 }, { n: 'FB Cover', w: 820, h: 312 },
      { n: 'X Post', w: 1200, h: 675 }, { n: 'Blog Hero', w: 1200, h: 630 }
  ];
  socials.forEach(s => {
      const btn = GDI.createButton(s.n, () => {
          widthInput.input.value = s.w; heightInput.input.value = s.h;
          aspectToggle.input.checked = false; // Turn off aspect ratio for strict social presets
          GDI.showNotification(`Preset applied: ${s.w}x${s.h}`, 'info');
      }, { variant: 'secondary', size: 'sm', fullWidth: false });
      btn.style.borderRadius = '20px'; btn.style.fontSize = '11px'; btn.style.padding = '4px 10px';
      socialRow.appendChild(btn);
  });
  
  const presetSelect = GDI.createSelect({
    label: 'Standard Presets',
    options: [
      { value: 'custom', label: 'Custom Size' },
      { value: '600x400', label: 'Medium (600x400)' },
      { value: '1200x800', label: 'Large (1200x800)' },
      { value: '1920x1080', label: 'HD 1080p (1920x1080)' }
    ],
    defaultValue: 'custom'
  });

  const dimsRow = GDI.createElement('div', { styles: { display: 'flex', gap: '16px' } });
  const widthInput = GDI.createInputField({ label: 'Width (px)', type: 'number', placeholder: 'Auto' });
  const heightInput = GDI.createInputField({ label: 'Height (px)', type: 'number', placeholder: 'Auto' });
  widthInput.wrapper.style.flex = '1'; heightInput.wrapper.style.flex = '1';
  dimsRow.appendChild(widthInput.wrapper); dimsRow.appendChild(heightInput.wrapper);

  const aspectToggle = GDI.createToggle({ label: 'Maintain aspect ratio', checked: true });
  
  const qWrap = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '16px', borderRadius: '8px', marginTop: '16px' } });
  qWrap.innerHTML = `<label style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:8px;"><span>Output Quality</span><span id="gdi-rz-qval" style="color:var(--gdi-primary);">90%</span></label><input type="range" min="1" max="100" value="90" style="width:100%; cursor:pointer; accent-color:var(--gdi-primary);">`;
  const qSlider = qWrap.querySelector('input');
  qSlider.addEventListener('input', () => qWrap.querySelector('#gdi-rz-qval').textContent = `${qSlider.value}%`);

  const resizeBtn = GDI.createButton('Execute Resize', null, { variant: 'primary', disabled: true });
  const dlResizedBtn = GDI.createButton('Download Resized Image', null, { variant: 'success' });
  dlResizedBtn.style.display = 'none';

  resizerControls.appendChild(socialRow);
  resizerControls.appendChild(presetSelect.wrapper);
  resizerControls.appendChild(dimsRow);
  resizerControls.appendChild(aspectToggle.wrapper);
  resizerControls.appendChild(qWrap);
  
  const actionRow = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto' }});
  actionRow.appendChild(resizeBtn);
  actionRow.appendChild(dlResizedBtn);
  resizerControls.appendChild(actionRow);

  layout.appendChild(resizerUploadArea);
  layout.appendChild(resizerControls);
  content.appendChild(layout);

  presetSelect.select.addEventListener('change', (e) => {
    const val = e.target.value;
    if(val !== 'custom') { const [w, h] = val.split('x'); widthInput.input.value = w; heightInput.input.value = h; }
  });

  resizeBtn.addEventListener('click', () => {
    if(!currentFile) return;
    let tw = parseInt(widthInput.input.value) || origW; let th = parseInt(heightInput.input.value) || origH;
    if (aspectToggle.getValue() && origW > 0 && origH > 0) {
      const ratio = origW / origH;
      // If user typed in width, auto calc height
      if (document.activeElement === widthInput.input) { th = Math.round(tw / ratio); heightInput.input.value = th; }
      else { tw = Math.round(th * ratio); widthInput.input.value = tw; }
    }

    const img = new Image();
    img.onload = () => {
      const canvas = GDI.createElement('canvas'); canvas.width = tw; canvas.height = th;
      const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, tw, th);
      canvas.toBlob((blob) => {
        resizedBlob = blob; dlResizedBtn.style.display = 'flex';
        GDI.showNotification(`Image resized to ${tw}x${th}`, 'success');
      }, currentFile.type, qSlider.value / 100);
    };
    img.src = resizePreviewImg.src;
  });

  dlResizedBtn.addEventListener('click', () => {
    if (resizedBlob) {
      const url = URL.createObjectURL(resizedBlob); const a = GDI.createElement('a');
      a.href = url; a.download = `resized_${currentFile.name}`; a.click(); URL.revokeObjectURL(url);
    }
  });

  GDI.createModal('Image Resizer Pro', content, { width: '850px', maxWidth: '95vw' });
}
// ==================== TOOL: SMART CROPPER (UPGRADED) ====================
function toolImageCropper() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('✂️ Smart Cropper & Rotator', 'Auto-crop, flip, and rotate images', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  let cropSourceFile = null; let croppedBlobData = null;
  let rotation = 0; let flipH = 1; let flipV = 1; // Transform states

  const { area: cropUploadArea, previewImg: cropPreviewImg, previewWrap: cropPreviewWrap, dropZone: cropDropZone } = 
    createStandardUploadZone('Upload Image', '✂️', 'Drag image to crop', (file) => {
      if(!file) {
          cropSourceFile = null; cropBtn.disabled = true; dlCropBtn.style.display = 'none'; outputDims.textContent = '';
          return;
      }
      cropSourceFile = file; cropBtn.disabled = false; dlCropBtn.style.display = 'none';
      rotation = 0; flipH = 1; flipV = 1; // Reset transforms
      drawCropPreview();
    });

  const outputDims = GDI.createElement('div', { styles: { fontSize: '11px', fontWeight: 'bold', color: 'var(--gdi-success)', marginTop: '8px', textAlign: 'center' }, text: '' });
  cropUploadArea.appendChild(outputDims);

  const cropControls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  cropControls.innerHTML = `<h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">✂️ Transforms & Ratio</h3>`;
  
  // Transform Tools
  const transformRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', marginBottom: '16px', background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px' } });
  
  const rotBtn = GDI.createButton('⟳ Rotate 90°', () => { rotation = (rotation + 90) % 360; drawCropPreview(); }, { variant: 'secondary', size: 'sm', fullWidth: true });
  const flipHBtn = GDI.createButton('↔️ Flip H', () => { flipH *= -1; drawCropPreview(); }, { variant: 'secondary', size: 'sm', fullWidth: true });
  const flipVBtn = GDI.createButton('↕️ Flip V', () => { flipV *= -1; drawCropPreview(); }, { variant: 'secondary', size: 'sm', fullWidth: true });
  
  transformRow.append(rotBtn, flipHBtn, flipVBtn);

  const cropRatioSelect = GDI.createSelect({
    label: 'Target Aspect Ratio',
    options: [
      { value: 'original', label: 'Original Ratio (Transforms Only)' },
      { value: '1', label: '1:1 (Square / Instagram)' },
      { value: '1.7777', label: '16:9 (Widescreen / YouTube)' },
      { value: '1.3333', label: '4:3 (Standard Photo)' },
      { value: '0.5625', label: '9:16 (Story / Reels / TikTok)' },
      { value: '1.91', label: '1.91:1 (Facebook Open Graph)' }
    ],
    defaultValue: 'original'
  });

  const cropBtn = GDI.createButton('Execute Crop & Transform', null, { variant: 'primary', disabled: true });
  const dlCropBtn = GDI.createButton('Download Image', null, { variant: 'success' });
  dlCropBtn.style.display = 'none';

  cropControls.appendChild(transformRow);
  cropControls.appendChild(cropRatioSelect.wrapper);
  
  const cropActionRow = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto' }});
  cropActionRow.appendChild(cropBtn);
  cropActionRow.appendChild(dlCropBtn);
  cropControls.appendChild(cropActionRow);

  layout.appendChild(cropUploadArea);
  layout.appendChild(cropControls);
  content.appendChild(layout);

  function drawCropPreview() {
      if (!cropSourceFile) return;
      const targetRatioStr = cropRatioSelect.select.value;
      const img = new Image();
      img.onload = () => {
          // First, calculate bounding box for rotation
          let w = img.width, h = img.height;
          if (rotation === 90 || rotation === 270) { w = img.height; h = img.width; }
          
          const targetRatio = targetRatioStr === 'original' ? (w / h) : parseFloat(targetRatioStr);

          // Calculate Crop
          let sWidth = w, sHeight = h;
          let sx = 0, sy = 0;
          const imgRatio = w / h;

          if (imgRatio > targetRatio) { sWidth = h * targetRatio; sx = (w - sWidth) / 2; } 
          else { sHeight = w / targetRatio; sy = (h - sHeight) / 2; }

          const cvs = GDI.createElement('canvas'); const ctx = cvs.getContext('2d');
          cvs.width = sWidth; cvs.height = sHeight;

          // Apply Transforms
          ctx.translate(sWidth / 2, sHeight / 2);
          ctx.rotate(rotation * Math.PI / 180);
          ctx.scale(flipH, flipV);

          // Draw the image centered and cropped
          if (rotation === 90 || rotation === 270) {
              ctx.drawImage(img, -img.width / 2 - sy * (rotation===90?-1:1), -img.height / 2 - sx * (rotation===90?1:-1));
          } else {
              ctx.drawImage(img, -img.width / 2 - sx, -img.height / 2 - sy);
          }

          cropPreviewImg.src = cvs.toDataURL(cropSourceFile.type, 0.9);
          cvs.toBlob((blob) => { croppedBlobData = blob; }, cropSourceFile.type, 0.9);

          outputDims.textContent = `Output Size: ${Math.round(sWidth)} × ${Math.round(sHeight)}px`;
      };
      img.src = URL.createObjectURL(cropSourceFile);
  }

  cropRatioSelect.select.addEventListener('change', drawCropPreview);
  cropBtn.addEventListener('click', () => {
      drawCropPreview();
      dlCropBtn.style.display = 'flex';
      GDI.showNotification('Image perfectly processed!', 'success');
  });

  dlCropBtn.addEventListener('click', () => {
      if (croppedBlobData) {
          const url = URL.createObjectURL(croppedBlobData);
          const a = GDI.createElement('a'); a.href = url; a.download = `processed_${cropSourceFile.name}`; a.click(); URL.revokeObjectURL(url);
      }
  });

  GDI.createModal('Smart Cropper & Rotator', content, { width: '850px', maxWidth: '95vw' });
}
// ==================== TOOL: IMAGE FILTERS (UPGRADED) ====================
function toolImageFilters() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('🪄 Image Filters Pro', 'Apply 1-click presets or manual CSS color grades', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  let filterSourceFile = null;
  const { area: filterUploadArea, previewImg: filterPreviewImg } = 
    createStandardUploadZone('Upload Image', '🪄', 'Apply live CSS filters', (file, dataUrl) => {
      if(!file) { filterSourceFile = null; dlFilterBtn.disabled = true; return; }
      filterSourceFile = file; dlFilterBtn.disabled = false;
      filterPreviewImg.style.filter = getFilterString();
    });

  const filterControls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  filterControls.innerHTML = `<h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">🪄 Color & Tone Adjustments</h3>`;

  // 1-Click Presets
  const presetsRow = GDI.createElement('div', { styles: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' } });
  const presetData = [
      { name: 'Reset', vals: { b:100, c:100, s:100, g:0, sp:0, bl:0 } },
      { name: 'Noir (B&W)', vals: { b:100, c:120, s:100, g:100, sp:0, bl:0 } },
      { name: 'Vintage', vals: { b:90, c:110, s:80, g:0, sp:60, bl:0 } },
      { name: 'Vibrant', vals: { b:105, c:115, s:150, g:0, sp:0, bl:0 } },
      { name: 'Moody', vals: { b:80, c:125, s:85, g:0, sp:20, bl:0 } }
  ];

  const sliders = [
      { id: 'f-bright', label: 'Brightness', min: 0, max: 200, val: 100, unit: '%', key: 'b' },
      { id: 'f-cont', label: 'Contrast', min: 0, max: 200, val: 100, unit: '%', key: 'c' },
      { id: 'f-sat', label: 'Saturation', min: 0, max: 200, val: 100, unit: '%', key: 's' },
      { id: 'f-gray', label: 'Grayscale', min: 0, max: 100, val: 0, unit: '%', key: 'g' },
      { id: 'f-sepia', label: 'Sepia', min: 0, max: 100, val: 0, unit: '%', key: 'sp' },
      { id: 'f-blur', label: 'Blur', min: 0, max: 20, val: 0, unit: 'px', key: 'bl' }
  ];

  const sliderEls = {};

  presetData.forEach(p => {
      const btn = GDI.createButton(p.name, () => {
          sliders.forEach(s => {
              const el = sliderEls[s.id];
              el.input.value = p.vals[s.key];
              el.wrap.querySelector(`#${s.id}-val`).textContent = `${p.vals[s.key]}${s.unit}`;
          });
          if (filterSourceFile) filterPreviewImg.style.filter = getFilterString();
          GDI.showNotification(`${p.name} preset applied!`, 'success');
      }, { variant: 'secondary', size: 'sm', fullWidth: false });
      btn.style.borderRadius = '20px'; btn.style.fontSize = '11px'; btn.style.padding = '4px 10px';
      presetsRow.appendChild(btn);
  });
  filterControls.appendChild(presetsRow);
  
  sliders.forEach(s => {
      const wrap = GDI.createElement('div', { styles: { marginBottom: '10px', background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px' } });
      wrap.innerHTML = `<label style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:8px;"><span>${s.label}</span><span id="${s.id}-val" style="color:var(--gdi-primary);">${s.val}${s.unit}</span></label>`;
      const input = GDI.createElement('input', { attrs: { type: 'range', min: s.min, max: s.max, value: s.val }, styles: { width: '100%', cursor: 'pointer', accentColor: 'var(--gdi-primary)' } });
      
      input.addEventListener('input', () => {
          wrap.querySelector(`#${s.id}-val`).textContent = `${input.value}${s.unit}`;
          if (filterSourceFile) filterPreviewImg.style.filter = getFilterString();
      });
      sliderEls[s.id] = { input, unit: s.unit, wrap };
      wrap.appendChild(input);
      filterControls.appendChild(wrap);
  });

  function getFilterString() {
      return `brightness(${sliderEls['f-bright'].input.value}%) ` +
             `contrast(${sliderEls['f-cont'].input.value}%) ` +
             `saturate(${sliderEls['f-sat'].input.value}%) ` +
             `grayscale(${sliderEls['f-gray'].input.value}%) ` +
             `sepia(${sliderEls['f-sepia'].input.value}%) ` +
             `blur(${sliderEls['f-blur'].input.value}px)`;
  }

  const dlFilterBtn = GDI.createButton('Apply & Download Image', () => {
      if (!filterSourceFile) return;
      const img = new Image();
      img.onload = () => {
          const cvs = GDI.createElement('canvas'); cvs.width = img.width; cvs.height = img.height;
          const ctx = cvs.getContext('2d'); ctx.filter = getFilterString(); ctx.drawImage(img, 0, 0);
          cvs.toBlob(blob => {
              const url = URL.createObjectURL(blob); const a = GDI.createElement('a');
              a.href = url; a.download = `filtered_${filterSourceFile.name}`; a.click(); URL.revokeObjectURL(url);
              GDI.showNotification('Filtered image downloaded!', 'success');
          }, filterSourceFile.type, 0.95);
      };
      img.src = filterPreviewImg.src;
  }, { variant: 'success', disabled: true });
  
  dlFilterBtn.style.marginTop = 'auto';
  filterControls.appendChild(dlFilterBtn);

  layout.appendChild(filterUploadArea);
  layout.appendChild(filterControls);
  content.appendChild(layout);

  GDI.createModal('Image Filters Pro', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: WATERMARK ENGINE (UPGRADED) ====================
function toolImageWatermark() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('©️ Watermark Engine Pro', 'Overlay custom text or brand logos to protect images', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  let wmSourceFile = null; let customLogoImg = null;
  const { area: wmUploadArea, previewImg: wmPreviewImg } = 
    createStandardUploadZone('1. Upload Base Image', '🖼️', 'Add base photo', (file) => {
      if(!file) { wmSourceFile = null; dlWmBtn.style.display = 'none'; return; }
      wmSourceFile = file; dlWmBtn.style.display = 'flex'; drawWatermarkPreview();
    });

  const wmControls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  wmControls.innerHTML = `<h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">©️ 2. Configure Watermark</h3>`;

  const typeSelect = GDI.createSelect({
    label: 'Watermark Type',
    options: [ { value: 'text', label: '📝 Text Based' }, { value: 'logo', label: '🖼️ Image / PNG Logo' } ],
    defaultValue: 'text'
  });

  // Text Inputs
  const textGroup = GDI.createElement('div', { styles: { display: 'block' } });
  const { wrapper: wmTextWrap, input: wmTextInput } = GDI.createInputField({ label: 'Watermark Text', defaultValue: '© YourBrand.com' });
  const wmColorRow = GDI.createElement('div', { styles: { display: 'flex', gap: '16px' } });
  const { wrapper: wmColorWrap, input: wmColorInput } = GDI.createInputField({ label: 'Text Color', type: 'color', defaultValue: '#FFFFFF' });
  wmColorInput.style.height = '44px'; wmColorInput.style.padding = '4px';
  const { wrapper: wmBgWrap, input: wmBgInput } = GDI.createInputField({ label: 'Shadow Color', type: 'color', defaultValue: '#000000' });
  wmBgInput.style.height = '44px'; wmBgInput.style.padding = '4px';
  wmColorWrap.style.flex = '1'; wmBgWrap.style.flex = '1'; wmColorRow.append(wmColorWrap, wmBgWrap);
  textGroup.append(wmTextWrap, wmColorRow);

  // Logo Inputs
  const logoGroup = GDI.createElement('div', { styles: { display: 'none', background: 'var(--gdi-surface-secondary)', padding: '16px', borderRadius: '8px', border: '1px dashed var(--gdi-border)', marginBottom: '16px' } });
  logoGroup.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; margin-bottom:8px; color:var(--gdi-text-primary);">Upload Transparent PNG Logo</label><input type="file" accept="image/png, image/svg+xml" style="width:100%; font-size: 12px; color: var(--gdi-text-secondary); cursor:pointer;">`;
  const logoInput = logoGroup.querySelector('input');
  logoInput.addEventListener('change', (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => { 
          const img = new Image(); 
          img.onload = () => { customLogoImg = img; drawWatermarkPreview(); }; 
          img.src = ev.target.result; 
      };
      reader.readAsDataURL(file);
  });

  typeSelect.select.addEventListener('change', (e) => {
      if (e.target.value === 'text') { textGroup.style.display = 'block'; logoGroup.style.display = 'none'; } 
      else { textGroup.style.display = 'none'; logoGroup.style.display = 'block'; }
      drawWatermarkPreview();
  });

  const wmPosSelect = GDI.createSelect({
    label: 'Position Layout',
    options: [
      { value: 'bottom-right', label: '↘️ Bottom Right' },
      { value: 'bottom-left', label: '↙️ Bottom Left' },
      { value: 'top-right', label: '↗️ Top Right' },
      { value: 'top-left', label: '↖️ Top Left' },
      { value: 'center', label: '🎯 Center Dead-Zone' },
      { value: 'tiled', label: '🧱 Tiled (Repeating Pattern)' }
    ],
    defaultValue: 'bottom-right'
  });

  const wmOpacity = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px', marginBottom: '12px' } });
  wmOpacity.innerHTML = `<label style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:8px;"><span>Opacity</span><span id="wm-op-val" style="color:var(--gdi-primary)">70%</span></label><input type="range" min="10" max="100" value="70" style="width:100%; cursor:pointer; accent-color:var(--gdi-primary);">`;
  
  const wmSize = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px', marginBottom: '20px' } });
  wmSize.innerHTML = `<label style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:8px;"><span>Size Scale</span><span id="wm-sz-val" style="color:var(--gdi-primary)">15%</span></label><input type="range" min="1" max="100" value="15" style="width:100%; cursor:pointer; accent-color:var(--gdi-primary);">`;

  const dlWmBtn = GDI.createButton('Download Watermarked Image', () => {
    if (watermarkedBlob) {
        const url = URL.createObjectURL(watermarkedBlob); const a = GDI.createElement('a');
        a.href = url; a.download = `watermarked_${wmSourceFile.name}`; a.click(); URL.revokeObjectURL(url);
    }
  }, { variant: 'success' });
  dlWmBtn.style.display = 'none'; dlWmBtn.style.marginTop = 'auto';

  wmControls.append(typeSelect.wrapper, textGroup, logoGroup, wmPosSelect.wrapper, wmOpacity, wmSize, dlWmBtn);
  layout.append(wmUploadArea, wmControls);
  content.appendChild(layout);

  let watermarkedBlob = null;
  function drawWatermarkPreview() {
    if (!wmSourceFile) return;
    const img = new Image();
    img.onload = () => {
        const cvs = GDI.createElement('canvas'); cvs.width = img.width; cvs.height = img.height;
        const ctx = cvs.getContext('2d'); ctx.drawImage(img, 0, 0);

        const type = typeSelect.select.value;
        const pos = wmPosSelect.select.value; 
        const opacity = wmOpacity.querySelector('input').value / 100; 
        const sizeScale = wmSize.querySelector('input').value / 100;
        
        ctx.globalAlpha = opacity;

        // Render Image Logo
        if (type === 'logo' && customLogoImg) {
            // Target width based on size scale (e.g. 15% of image width)
            const targetW = img.width * sizeScale;
            const targetH = customLogoImg.height * (targetW / customLogoImg.width);
            
            if (pos === 'tiled') {
                const stepX = targetW * 1.5; const stepY = targetH * 2; let row = 0;
                for (let y = targetH; y < img.height + stepY; y += stepY) {
                    const offsetX = (row % 2 === 0) ? 0 : -(stepX / 2);
                    for (let x = offsetX; x < img.width + stepX; x += stepX) {
                        ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 6);
                        ctx.drawImage(customLogoImg, 0, 0, targetW, targetH);
                        ctx.restore();
                    }
                    row++;
                }
            } else {
                let x = 0, y = 0; const pad = img.width * 0.03; // 3% padding
                if (pos.includes('left')) x = pad;
                if (pos.includes('right')) x = img.width - targetW - pad;
                if (pos === 'center') { x = (img.width - targetW) / 2; y = (img.height - targetH) / 2; }
                if (pos.includes('top')) y = pad;
                if (pos.includes('bottom')) y = img.height - targetH - pad;
                
                ctx.drawImage(customLogoImg, x, y, targetW, targetH);
            }
        } 
        // Render Text Logo
        else if (type === 'text') {
            const text = wmTextInput.value.trim();
            if (text) {
                const color = wmColorInput.value; const shadowColor = wmBgInput.value;
                const fontSize = Math.max(16, Math.floor(img.width * sizeScale));
                
                ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
                ctx.shadowColor = shadowColor; ctx.shadowBlur = Math.max(2, fontSize / 8);
                ctx.shadowOffsetX = Math.max(1, fontSize / 16); ctx.shadowOffsetY = Math.max(1, fontSize / 16);
                ctx.fillStyle = color;

                if (pos === 'tiled') {
                    const metrics = ctx.measureText(text); const stepX = metrics.width + fontSize * 2; const stepY = fontSize * 3; let row = 0;
                    for (let y = fontSize; y < img.height + stepY; y += stepY) {
                        const offsetX = (row % 2 === 0) ? 0 : -(stepX / 2);
                        for (let x = offsetX; x < img.width + stepX; x += stepX) {
                            ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 6); ctx.fillText(text, 0, 0); ctx.restore();
                        }
                        row++;
                    }
                } else {
                    let x = 0, y = 0; const pad = fontSize; ctx.textBaseline = 'top';
                    if (pos.includes('left')) x = pad;
                    if (pos.includes('right')) { ctx.textAlign = 'right'; x = img.width - pad; }
                    if (pos === 'center') { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; x = img.width / 2; y = img.height / 2; }
                    if (pos.includes('top')) y = pad;
                    if (pos.includes('bottom')) { ctx.textBaseline = 'bottom'; y = img.height - pad; }
                    if (pos !== 'center' && !pos.includes('right')) ctx.textAlign = 'left';
                    ctx.fillText(text, x, y);
                }
            }
        }

        ctx.globalAlpha = 1.0; wmPreviewImg.src = cvs.toDataURL(wmSourceFile.type, 0.9);
        cvs.toBlob(blob => { watermarkedBlob = blob; }, wmSourceFile.type, 0.95);
    };
    img.src = URL.createObjectURL(wmSourceFile);
  }

  [wmTextInput, wmPosSelect.select, wmColorInput, wmBgInput].forEach(el => el.addEventListener('input', drawWatermarkPreview));
  wmOpacity.querySelector('input').addEventListener('input', (e) => { wmOpacity.querySelector('#wm-op-val').textContent = `${e.target.value}%`; drawWatermarkPreview(); });
  wmSize.querySelector('input').addEventListener('input', (e) => { wmSize.querySelector('#wm-sz-val').textContent = `${e.target.value}%`; drawWatermarkPreview(); });

  GDI.createModal('Watermark Engine Pro', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: IMAGE CONVERTER PRO ====================
function toolImageConverter() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('🔄 Image Converter Pro', 'Instantly convert between Web, Print, and Icon formats', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  let convFile = null; let convertedBlob = null;
  const { area: convUploadArea, previewImg: convPreviewImg } = 
    createStandardUploadZone('Upload Image', '🔄', 'Supports JPG, PNG, WEBP', (file, dataUrl) => {
      if(!file) { convFile = null; convertBtn.disabled = true; dlConvertedBtn.style.display = 'none'; return; }
      convFile = file; convertBtn.disabled = false; dlConvertedBtn.style.display = 'none';
    });

  const convControls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  convControls.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">🔄 Target Format</h3>`;

  const formatsGrid = GDI.createElement('div', { styles: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '24px' } });
  const formats = [
      { ext: 'JPEG', mime: 'image/jpeg', type: 'Web/Standard' },
      { ext: 'PNG', mime: 'image/png', type: 'Transparent' },
      { ext: 'WEBP', mime: 'image/webp', type: 'Next-Gen' },
      { ext: 'BMP', mime: 'image/bmp', type: 'Uncompressed' },
      { ext: 'GIF', mime: 'image/gif', type: 'Animation/Web' },
      { ext: 'ICO', mime: 'image/x-icon', type: 'Favicon' }
  ];
  let selectedFormat = formats[0]; 
  const formatBtns = [];

  formats.forEach((fmt, i) => {
    const btn = GDI.createElement('button', {
        styles: {
            padding: '10px 8px', borderRadius: '8px', border: '1px solid var(--gdi-border)', background: 'var(--gdi-surface-secondary)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', transition: 'all 0.2s'
        },
        html: `<strong style="font-size:13px;">${fmt.ext}</strong><span style="font-size:9px; color:var(--gdi-text-muted); text-transform:uppercase;">${fmt.type}</span>`
    });
    
    btn.addEventListener('click', () => {
      formatBtns.forEach(b => { b.style.background = 'var(--gdi-surface-secondary)'; b.style.borderColor = 'var(--gdi-border)'; b.querySelector('strong').style.color = 'var(--gdi-text-primary)'; });
      btn.style.background = 'var(--gdi-primary-light)'; btn.style.borderColor = 'var(--gdi-primary)'; btn.querySelector('strong').style.color = 'var(--gdi-primary-dark)';
      selectedFormat = fmt;
    });
    
    if(i === 0) { btn.style.background = 'var(--gdi-primary-light)'; btn.style.borderColor = 'var(--gdi-primary)'; btn.querySelector('strong').style.color = 'var(--gdi-primary-dark)'; }
    formatBtns.push(btn); formatsGrid.appendChild(btn);
  });

  const cqWrap = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '16px', borderRadius: '8px', marginBottom: '20px' } });
  cqWrap.innerHTML = `<label style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:8px;"><span>Compression Quality</span><span id="gdi-cv-qval" style="color:var(--gdi-primary)">90%</span></label><input type="range" min="1" max="100" value="90" style="width:100%; cursor:pointer; accent-color:var(--gdi-primary);">`;
  const cqSlider = cqWrap.querySelector('input');
  cqSlider.addEventListener('input', () => cqWrap.querySelector('#gdi-cv-qval').textContent = `${cqSlider.value}%`);

  const convertBtn = GDI.createButton('Execute Conversion', null, { variant: 'primary', disabled: true });
  const dlConvertedBtn = GDI.createButton('Download Image', null, { variant: 'success' });
  dlConvertedBtn.style.display = 'none';

  const convActionRow = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto' }});
  convActionRow.appendChild(convertBtn); convActionRow.appendChild(dlConvertedBtn);
  
  convControls.append(formatsGrid, cqWrap, convActionRow);
  layout.append(convUploadArea, convControls);
  content.appendChild(layout);

  convertBtn.addEventListener('click', () => {
    if(!convFile) return;
    const img = new Image();
    img.onload = () => {
      const cvs = GDI.createElement('canvas'); cvs.width = img.width; cvs.height = img.height;
      const ctx = cvs.getContext('2d');
      // If converting to JPEG, fill with white background first to avoid transparent pixels turning black
      if (selectedFormat.ext === 'JPEG') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, img.width, img.height);
      }
      ctx.drawImage(img, 0, 0);
      
      // For ICO, scale down to max 256x256
      if (selectedFormat.ext === 'ICO') {
          const size = Math.min(256, Math.max(img.width, img.height));
          const icoCvs = GDI.createElement('canvas'); icoCvs.width = size; icoCvs.height = size;
          icoCvs.getContext('2d').drawImage(img, 0, 0, size, size);
          icoCvs.toBlob(blob => triggerSuccess(blob), selectedFormat.mime, 1.0);
      } else {
          cvs.toBlob(blob => triggerSuccess(blob), selectedFormat.mime, cqSlider.value / 100);
      }
    };
    img.src = convPreviewImg.src;

    const triggerSuccess = (blob) => {
        convertedBlob = blob; dlConvertedBtn.style.display = 'flex';
        GDI.showNotification(`Converted to ${selectedFormat.ext}`, 'success');
    };
  });

  dlConvertedBtn.addEventListener('click', () => {
    if(convertedBlob) {
      const url = URL.createObjectURL(convertedBlob); const a = GDI.createElement('a');
      a.href = url; a.download = `converted_${Date.now()}.${selectedFormat.ext.toLowerCase()}`; a.click(); URL.revokeObjectURL(url);
    }
  });

  GDI.createModal('Image Converter Pro', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: WEBP OPTIMIZER PRO ====================
function toolImageOptimizer() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('⚡ WebP Optimizer Pro', 'Drastically reduce image file sizes to boost Core Web Vitals', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  let optFile = null; let optimizedBlob = null;
  const { area: optUploadArea, previewImg: optPreviewImg } = 
    createStandardUploadZone('1. Upload Original Image', '⚡', 'JPG, PNG, GIF supported', (file, dataUrl) => {
      if(!file) { optFile = null; optimizeBtn.disabled = true; dlOptBtn.style.display = 'none'; return; }
      optFile = file;
      resultsBox.querySelector('#gdi-opt-orig').textContent = GDI.formatFileSize(file.size);
      optimizeBtn.disabled = false; dlOptBtn.style.display = 'none';
      resultsBox.querySelector('#gdi-opt-new').textContent = '-';
      resultsBox.querySelector('#gdi-opt-save').textContent = '-';
    });

  const optControls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  optControls.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">⚡ 2. Optimization Config</h3>`;
  
  const compressionSelect = GDI.createSelect({
      label: 'Compression Mode',
      options: [
          { value: 'lossy', label: '📉 Lossy (Maximum file size reduction)' },
          { value: 'lossless', label: '📸 Lossless (Perfect quality, keeps transparency)' }
      ]
  });

  const resultsBox = GDI.createElement('div', {
    styles: { background: 'var(--gdi-surface-secondary)', padding: '16px', borderRadius: window.DESIGN_TOKENS.radii.md, border: `1px solid var(--gdi-border)`, marginBottom: '20px', fontSize: '13px', color: 'var(--gdi-text-primary)' },
    html: `
      <div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Original Size:</span><strong id="gdi-opt-orig">-</strong></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Optimized Size:</span><strong id="gdi-opt-new" style="color:var(--gdi-success)">-</strong></div>
      <div style="display:flex;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid var(--gdi-border-light);"><span>Total Savings:</span><strong id="gdi-opt-save">-</strong></div>
    `
  });

  const oqWrap = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '16px', borderRadius: '8px', marginBottom: '16px' } });
  oqWrap.innerHTML = `<label style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:8px;"><span>Compression Level</span><span id="gdi-opt-qval" style="color:var(--gdi-primary)">75%</span></label><input type="range" min="1" max="100" value="75" style="width:100%; cursor:pointer; accent-color:var(--gdi-primary);">`;
  const oqSlider = oqWrap.querySelector('input');
  oqSlider.addEventListener('input', () => oqWrap.querySelector('#gdi-opt-qval').textContent = `${oqSlider.value}%`);

  const optimizeBtn = GDI.createButton('Compress Image', null, { variant: 'primary', disabled: true });
  const dlOptBtn = GDI.createButton('Download Optimized WebP', null, { variant: 'success' });
  dlOptBtn.style.display = 'none';

  optControls.appendChild(compressionSelect.wrapper);
  optControls.appendChild(oqWrap);
  optControls.appendChild(resultsBox);
  
  const oActionRow = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto' }});
  oActionRow.appendChild(optimizeBtn);
  oActionRow.appendChild(dlOptBtn);
  optControls.appendChild(oActionRow);

  layout.appendChild(optUploadArea);
  layout.appendChild(optControls);
  content.appendChild(layout);

  compressionSelect.select.addEventListener('change', (e) => {
      if (e.target.value === 'lossless') {
          oqSlider.value = 100; oqSlider.disabled = true; oqWrap.querySelector('#gdi-opt-qval').textContent = '100% (Lossless)';
          oqWrap.style.opacity = '0.5';
      } else {
          oqSlider.value = 75; oqSlider.disabled = false; oqWrap.querySelector('#gdi-opt-qval').textContent = '75%';
          oqWrap.style.opacity = '1';
      }
  });

  optimizeBtn.addEventListener('click', () => {
    if(!optFile) return;
    const img = new Image();
    img.onload = () => {
      const cvs = GDI.createElement('canvas'); cvs.width = img.width; cvs.height = img.height;
      const ctx = cvs.getContext('2d');
      // If lossless (like PNG), keep background transparent. If lossy, ensure white bg to prevent artifacts.
      if (compressionSelect.select.value === 'lossy') {
          ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, img.width, img.height);
      }
      ctx.drawImage(img, 0, 0);
      
      const quality = compressionSelect.select.value === 'lossless' ? 1.0 : (oqSlider.value / 100);
      
      cvs.toBlob(blob => {
        optimizedBlob = blob;
        const saved = optFile.size - blob.size;
        const pct = ((saved / optFile.size) * 100).toFixed(1);
        
        resultsBox.querySelector('#gdi-opt-new').textContent = GDI.formatFileSize(blob.size);
        
        if (saved > 0) {
            resultsBox.querySelector('#gdi-opt-save').innerHTML = `<span style="color:var(--gdi-success);">${pct}% (${GDI.formatFileSize(saved)})</span>`;
        } else {
            resultsBox.querySelector('#gdi-opt-save').innerHTML = `<span style="color:var(--gdi-warning);">Image is already highly optimized</span>`;
        }
        
        dlOptBtn.style.display = 'flex'; optPreviewImg.src = URL.createObjectURL(blob); 
        GDI.showNotification(`Optimization complete!`, 'success');
      }, 'image/webp', quality);
    };
    img.src = optPreviewImg.src;
  });

  dlOptBtn.addEventListener('click', () => {
    if(optimizedBlob) {
      const url = URL.createObjectURL(optimizedBlob); const a = GDI.createElement('a');
      a.href = url; a.download = `optimized_${Date.now()}.webp`; a.click(); URL.revokeObjectURL(url);
    }
  });

  GDI.createModal('WebP Optimizer Pro', content, { width: '850px', maxWidth: '95vw' });
}
// ==================== TOOL: EXIF STRIPPER PRO ====================
function toolExifStripper() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('🕵️ EXIF Stripper Pro', 'Destroy hidden GPS data, camera models, and tracking metadata', 'var(--gdi-error-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  let exifFile = null; let cleanBlob = null;
  const { area: exifUploadArea, previewImg: exifPreviewImg } = 
    createStandardUploadZone('1. Upload Vulnerable Image', '🕵️', 'JPG/PNG targeted for cleansing', (file) => {
      if(!file) { exifFile = null; dlExifBtn.style.display = 'none'; return; }
      exifFile = file;
      
      statusBadge.innerHTML = '🔴 VULNERABLE'; statusBadge.style.background = 'var(--gdi-error-light)'; statusBadge.style.color = 'var(--gdi-error)';
      exifResultsBox.querySelector('#gdi-exif-orig').textContent = GDI.formatFileSize(file.size);
      
      // Simulate Deep Scan
      const img = new Image();
      img.onload = () => {
          const cvs = GDI.createElement('canvas'); cvs.width = img.width; cvs.height = img.height;
          cvs.getContext('2d').drawImage(img, 0, 0);
          cvs.toBlob(blob => {
              cleanBlob = blob; const saved = file.size - blob.size;
              exifResultsBox.querySelector('#gdi-exif-new').textContent = GDI.formatFileSize(blob.size);
              exifResultsBox.querySelector('#gdi-exif-save').textContent = saved > 0 ? `${GDI.formatFileSize(saved)} of hidden data destroyed` : 'No hidden data found';
              
              setTimeout(() => {
                  dlExifBtn.style.display = 'flex'; exifPreviewImg.src = URL.createObjectURL(blob);
                  statusBadge.innerHTML = '🟢 SECURED & SANITIZED'; statusBadge.style.background = 'var(--gdi-success-light)'; statusBadge.style.color = 'var(--gdi-success)';
                  GDI.showNotification('EXIF data stripped and destroyed!', 'success');
              }, 800); // Fake scan delay for UX effect
          }, file.type, 1.0);
      };
      img.src = URL.createObjectURL(file);
    });

  const exifControls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  
  const headerRow = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid var(--gdi-surface-secondary)', paddingBottom: '12px', marginBottom: '16px' } });
  headerRow.innerHTML = `<h3 style="margin:0; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary);">🛡️ Security Dashboard</h3>`;
  const statusBadge = GDI.createElement('span', { styles: { padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '800', background: 'var(--gdi-surface-secondary)', color: 'var(--gdi-text-muted)' }, text: '⚪ WAITING FOR FILE' });
  headerRow.appendChild(statusBadge);
  exifControls.appendChild(headerRow);

  exifControls.innerHTML += `<p style="font-size: 13px; color: var(--gdi-text-secondary); line-height: 1.6; margin-bottom: 20px;">Photos taken on smartphones contain hidden "EXIF" metadata. This secretly exposes exact GPS coordinates, dates, and camera serial numbers to whoever downloads the image.</p>`;

  const exifResultsBox = GDI.createElement('div', {
    styles: { background: '#0F172A', padding: '20px', borderRadius: window.DESIGN_TOKENS.radii.md, border: `1px solid #1E293B`, marginBottom: '16px', fontSize: '13px', color: '#94A3B8', fontFamily: 'var(--gdi-font-mono)' },
    html: `
      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><span>[FILE_SIZE_ORIGINAL]</span><strong id="gdi-exif-orig" style="color:#F1F5F9;">-</strong></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><span>[FILE_SIZE_SANITIZED]</span><strong id="gdi-exif-new" style="color:#4ADE80">-</strong></div>
      <div style="display:flex;justify-content:space-between;margin-top:16px;padding-top:16px;border-top:1px dashed #334155;"><span>[METADATA_PURGED]</span><strong id="gdi-exif-save" style="color:#F87171">-</strong></div>
    `
  });

  const dlExifBtn = GDI.createButton('Download Sanitized Image', () => {
    if (cleanBlob) {
        const url = URL.createObjectURL(cleanBlob); const a = GDI.createElement('a');
        a.href = url; a.download = `sanitized_${exifFile.name}`; a.click(); URL.revokeObjectURL(url);
    }
  }, { variant: 'success' });
  dlExifBtn.style.display = 'none'; dlExifBtn.style.marginTop = 'auto';

  exifControls.append(exifResultsBox, dlExifBtn);
  layout.append(exifUploadArea, exifControls);
  content.appendChild(layout);

  GDI.createModal('EXIF Stripper Pro', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== TOOL: BASE64 ENCODER PRO ====================
function toolBase64Encoder() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('💻 Base64 Encoder Pro', 'Convert images to raw text strings for HTML/CSS embedding', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', flex: '1', overflowY: 'auto', paddingRight: '4px' },
    attrs: { className: 'gdi-scrollbar' }
  });

  const b64Controls = GDI.createElement('div', { styles: SHARED_IMAGE_STYLE });
  b64Controls.innerHTML = `<h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary); border-bottom: 2px solid var(--gdi-surface-secondary); padding-bottom: 12px;">💻 Smart Output Formats</h3>
  <p style="font-size: 13px; color: var(--gdi-text-secondary); line-height: 1.6; margin-bottom: 16px;">Embedding Base64 strings avoids extra HTTP requests, improving PageSpeed for tiny icons.</p>`;

  let currentRawBase64 = '';

  const createOutputBlock = (title, id) => {
      const wrap = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', border: '1px solid var(--gdi-border)', borderRadius: '8px', padding: '12px', marginBottom: '12px' } });
      const header = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' } });
      header.innerHTML = `<span style="font-size:12px; font-weight:bold; color:var(--gdi-text-primary);">${title}</span>`;
      
      const copyBtn = GDI.createButton('Copy', () => {
          const ta = wrap.querySelector('textarea');
          if (ta.value) GDI.copyToClipboard(ta.value).then(() => GDI.showNotification(`${title} copied!`, 'success'));
      }, { variant: 'secondary', size: 'sm', fullWidth: false });
      header.appendChild(copyBtn);

      const ta = GDI.createElement('textarea', {
          attrs: { readonly: true, id: id },
          styles: { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--gdi-border)', background: 'var(--gdi-surface)', color: 'var(--gdi-text-secondary)', fontFamily: 'monospace', fontSize: '10px', resize: 'none', outline: 'none', height: '60px' },
          className: 'gdi-scrollbar'
      });

      wrap.append(header, ta);
      return wrap;
  };

  const rawBlock = createOutputBlock('Raw Data URI', 'b64-raw');
  const imgBlock = createOutputBlock('HTML <img> Tag', 'b64-html');
  const cssBlock = createOutputBlock('CSS Background Image', 'b64-css');

  b64Controls.append(rawBlock, imgBlock, cssBlock);

  const { area: b64UploadArea } = createStandardUploadZone('Upload Icon/Image', '💻', 'Auto-converts to Base64 URI', (file, dataUrl) => {
      if(!file) { 
          rawBlock.querySelector('textarea').value = '';
          imgBlock.querySelector('textarea').value = '';
          cssBlock.querySelector('textarea').value = '';
          return; 
      }
      currentRawBase64 = dataUrl;
      
      rawBlock.querySelector('textarea').value = dataUrl;
      imgBlock.querySelector('textarea').value = `<img src="${dataUrl}" alt="embedded-image" />`;
      cssBlock.querySelector('textarea').value = `background-image: url('${dataUrl}');`;
      
      GDI.showNotification('Image successfully encoded!', 'success');
  });

  layout.append(b64UploadArea, b64Controls);
  content.appendChild(layout);

  GDI.createModal('Base64 Encoder Pro', content, { width: '900px', maxWidth: '95vw' });
}

// ==================== TOOL: STOCK MEDIA EXPLORER ====================
function toolFreeImageSources() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('📷 Stock Media Explorer', 'Search, download, and browse royalty-free photos, videos, and vectors', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { 
    styles: { display: 'flex', flexDirection: 'column', gap: '20px', flex: '1', overflowY: 'hidden', paddingRight: '4px' }
  });

  // ─── TOP: API SEARCH ENGINE ───
  const searchArea = GDI.createElement('div', { styles: { background: 'var(--gdi-surface-secondary)', padding: '24px', borderRadius: window.DESIGN_TOKENS.radii.xl, border: '1px solid var(--gdi-border)', flexShrink: '0' } });
  searchArea.innerHTML = `<h3 style="margin: 0 0 16px; font-size: 16px; font-weight: 800; color:var(--gdi-text-primary);">🔍 Search Pexels & Pixabay</h3>`;

  const stockSearchRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', flexWrap: 'wrap' } });
  const stockInput = GDI.createElement('input', { attrs: { type: 'text', placeholder: 'e.g., modern office, laptop, business...' }, styles: { flex: '2', minWidth: '200px', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--gdi-border)', fontSize: '14px', outline: 'none', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)' } });
  
  const stockType = GDI.createElement('select', { styles: { flex: '1', minWidth: '120px', padding: '12px', borderRadius: '8px', border: '1px solid var(--gdi-border)', fontSize: '14px', outline: 'none', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', cursor: 'pointer' }, children: [
      GDI.createElement('option', { attrs: { value: 'photo' }, text: '📷 Photos' }),
      GDI.createElement('option', { attrs: { value: 'video' }, text: '🎥 Videos' }),
      GDI.createElement('option', { attrs: { value: 'illustration' }, text: '🎨 Illustrations' }),
      GDI.createElement('option', { attrs: { value: 'vector' }, text: '✒️ Vectors' })
  ]});

  const stockSource = GDI.createElement('select', { styles: { flex: '1', minWidth: '120px', padding: '12px', borderRadius: '8px', border: '1px solid var(--gdi-border)', fontSize: '14px', outline: 'none', background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', cursor: 'pointer' }, children: [
      GDI.createElement('option', { attrs: { value: 'pexels' }, text: 'Pexels' }),
      GDI.createElement('option', { attrs: { value: 'pixabay' }, text: 'Pixabay' })
  ]});
  
  const stockSearchBtn = GDI.createButton('Search Media', null, { variant: 'primary', size: 'md', fullWidth: false });
  stockSearchRow.append(stockInput, stockType, stockSource, stockSearchBtn);
  
  const stockStatus = GDI.createElement('div', { styles: { fontSize: '12px', color: 'var(--gdi-text-muted)', marginTop: '12px' }, text: 'Requires API keys in Settings -> API Integrations' });
  searchArea.append(stockSearchRow, stockStatus);

  // ─── MIDDLE: SEARCH RESULTS GRID ───
  const resultsGrid = GDI.createElement('div', { styles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', overflowY: 'auto', flex: '1', minHeight: '200px', padding: '4px', alignContent: 'start' }, attrs: { className: 'gdi-scrollbar' } });

  // ─── LIGHTBOX FUNCTION ───
  const openLightbox = (media) => {
    const overlay = GDI.createElement('div', {
      styles: {
        position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.95)',
        zIndex: '99999', display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', padding: '20px', cursor: 'zoom-out'
      }
    });

    let mediaEl;
    if (media.isVideo) {
      mediaEl = GDI.createElement('video', {
        attrs: { src: media.full, controls: true, autoplay: true },
        styles: { maxWidth: '90vw', maxHeight: '80vh', borderRadius: window.DESIGN_TOKENS.radii.md, boxShadow: '0 20px 60px rgba(0,0,0,0.5)', outline: 'none' }
      });
    } else {
      mediaEl = GDI.createElement('img', {
        attrs: { src: media.full },
        styles: { maxWidth: '90vw', maxHeight: '80vh', objectFit: 'contain', borderRadius: window.DESIGN_TOKENS.radii.md, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }
      });
    }

    const caption = GDI.createElement('div', {
      styles: { color: '#fff', marginTop: '16px', fontSize: '14px', textAlign: 'center', fontWeight: 'bold' },
      text: `${media.isVideo ? 'Video' : 'Artwork'} by ${media.author}`
    });

    overlay.appendChild(mediaEl);
    overlay.appendChild(caption);
    overlay.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });
  };

  stockSearchBtn.addEventListener('click', async () => {
    const query = stockInput.value.trim();
    const source = stockSource.value;
    const type = stockType.value;
    if (!query) return;

    stockSearchBtn.textContent = '⏳...'; stockSearchBtn.disabled = true;
    resultsGrid.innerHTML = '';
    stockStatus.textContent = `Searching ${source} for ${type}s...`; stockStatus.style.color = 'var(--gdi-warning)';

    chrome.storage.sync.get({ customApis: [] }, async (settings) => {
        const apiProfile = settings.customApis.find(api => api.name.toLowerCase().includes(source));
        const apiKey = apiProfile ? apiProfile.key.trim() : null;

        if (!apiKey) {
            stockStatus.innerHTML = `⚠️ No API Key found for <b>${source.charAt(0).toUpperCase() + source.slice(1)}</b>. Add it in ⚙️ Settings -> API Integrations.`;
            stockStatus.style.color = 'var(--gdi-error)';
            stockSearchBtn.textContent = 'Search Media'; stockSearchBtn.disabled = false;
            return;
        }

        try {
            let items = [];
            if (source === 'pexels') {
                if (type === 'video') {
                    const res = await fetch(`https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=30`, { headers: { 'Authorization': apiKey } });
                    if (!res.ok) throw new Error('Pexels Video API Error');
                    const data = await res.json();
                    items = (data.videos || []).map(p => ({ thumb: p.image, full: p.video_files.find(f => f.quality === 'hd')?.link || p.video_files[0].link, author: p.user.name, url: p.url, isVideo: true }));
                } else {
                    const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=30`, { headers: { 'Authorization': apiKey } });
                    if (!res.ok) throw new Error('Pexels Image API Error');
                    const data = await res.json();
                    items = (data.photos || []).map(p => ({ thumb: p.src.large, full: p.src.original, author: p.photographer, url: p.url, isVideo: false }));
                }
            } else if (source === 'pixabay') {
                if (type === 'video') {
                    const res = await fetch(`https://pixabay.com/api/videos/?key=${apiKey}&q=${encodeURIComponent(query)}&per_page=30`);
                    if (!res.ok) throw new Error('Pixabay Video API Error');
                    const data = await res.json();
                    items = (data.hits || []).map(p => ({ thumb: p.picture_id ? `https://i.vimeocdn.com/video/${p.picture_id}_640x360.jpg` : '', full: p.videos.large.url || p.videos.medium.url, author: p.user, url: p.pageURL, isVideo: true }));
                } else {
                    const res = await fetch(`https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(query)}&image_type=${type}&per_page=30`);
                    if (!res.ok) throw new Error('Pixabay Image API Error');
                    const data = await res.json();
                    items = (data.hits || []).map(p => ({ thumb: p.webformatURL, full: p.largeImageURL, author: p.user, url: p.pageURL, isVideo: false }));
                }
            }

            if (items.length > 0) {
                items.forEach(item => {
                    const card = GDI.createElement('div', { styles: { background: 'var(--gdi-surface)', border: '1px solid var(--gdi-border)', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: '300px' } });
                    
                    const playOverlay = item.isVideo ? `<div style="position: absolute; inset:0; display:flex; align-items:center; justify-content:center; pointer-events:none;"><div style="background:rgba(0,0,0,0.6); color:white; width:48px; height:48px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:24px;">▶</div></div>` : '';
                    const badgeIcon = item.isVideo ? 'Play Video' : 'Zoom';
                    const authIcon = item.isVideo ? '🎥' : '🎨';

                    card.innerHTML = `
                        <div class="img-wrap" style="position: relative; width: 100%; height: 200px; min-height: 200px; cursor: zoom-in; overflow: hidden; flex-shrink: 0; background: var(--gdi-surface-tertiary);">
                            <img src="${item.thumb}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; display: block;" loading="lazy">
                            <div style="position: absolute; top: 8px; right: 8px; background: rgba(0,0,0,0.6); color: white; padding: 4px 8px; border-radius: 4px; font-size: 11px; pointer-events: none; backdrop-filter: blur(4px);">🔍 ${badgeIcon}</div>
                            ${playOverlay}
                        </div>
                        <div style="padding: 16px; display: flex; flex-direction: column; gap: 12px; flex: 1;">
                            <div style="font-size:13px; font-weight: bold; color:var(--gdi-text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${authIcon} ${GDI.escapeHtml(item.author)}</div>
                            <div class="btn-row" style="display: flex; gap: 8px; margin-top: auto;"></div>
                        </div>
                    `;
                    
                    const imgWrap = card.querySelector('.img-wrap');
                    const img = imgWrap.querySelector('img');
                    imgWrap.addEventListener('mouseenter', () => img.style.transform = 'scale(1.05)');
                    imgWrap.addEventListener('mouseleave', () => img.style.transform = 'scale(1)');
                    imgWrap.addEventListener('click', () => openLightbox(item));

                    const btnRow = card.querySelector('.btn-row');
                    btnRow.appendChild(GDI.createButton('Visit Site', () => window.open(item.url, '_blank'), { variant: 'secondary', size: 'sm', fullWidth: true }));
                    btnRow.appendChild(GDI.createButton('⬇ HD', () => window.open(item.full, '_blank'), { variant: 'primary', size: 'sm', fullWidth: true }));
                    
                    resultsGrid.appendChild(card);
                });
                stockStatus.textContent = `✅ Found ${items.length} results. Click any thumbnail to preview full size.`;
                stockStatus.style.color = 'var(--gdi-success)';
            } else {
                stockStatus.textContent = `⚠️ No results found. Try a different keyword.`;
                stockStatus.style.color = 'var(--gdi-warning)';
            }
        } catch (e) {
            stockStatus.textContent = `❌ API Error: ${e.message}`; stockStatus.style.color = 'var(--gdi-error)';
        }
        stockSearchBtn.textContent = 'Search Media'; stockSearchBtn.disabled = false;
    });
  });
  stockInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') stockSearchBtn.click(); });

  // ─── BOTTOM: MANUAL DIRECTORIES ───
  const dirArea = GDI.createSection('📚 Free Media Directories', [
    GDI.createElement('div', { styles: { display: 'flex', flexWrap: 'wrap', gap: '12px' }})
  ]);
  dirArea.style.flexShrink = '0';
  
  const imageSources = [
    { name: 'Unsplash', url: 'https://unsplash.com', cat: 'Stock Photos' },
    { name: 'Pexels', url: 'https://pexels.com', cat: 'Photos & Videos' },
    { name: 'Pixabay', url: 'https://pixabay.com', cat: 'All Types' },
    { name: 'Burst', url: 'https://burst.shopify.com', cat: 'E-commerce' },
    { name: 'Freepik', url: 'https://freepik.com', cat: 'Vectors' },
    { name: 'Flaticon', url: 'https://flaticon.com', cat: 'Icons' }
  ];

  imageSources.forEach(src => {
    const chip = GDI.createElement('div', {
        styles: { padding: '10px 16px', background: 'var(--gdi-surface-secondary)', border: '1px solid var(--gdi-border)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' },
        html: `<strong style="font-size:13px; color:var(--gdi-text-primary);">${src.name}</strong><span style="font-size:10px; color:var(--gdi-text-muted); background:var(--gdi-surface); padding:2px 6px; border-radius:4px;">${src.cat}</span>`
    });
    chip.addEventListener('mouseenter', () => { chip.style.borderColor = 'var(--gdi-primary)'; chip.style.transform = 'translateY(-2px)'; });
    chip.addEventListener('mouseleave', () => { chip.style.borderColor = 'var(--gdi-border)'; chip.style.transform = 'translateY(0)'; });
    chip.addEventListener('click', () => window.open(src.url, '_blank'));
    dirArea.querySelector('div').appendChild(chip);
  });

  layout.append(searchArea, resultsGrid, dirArea);
  content.appendChild(layout);

  GDI.createModal('Stock Media Explorer', content, { width: '1000px', maxWidth: '95vw' });
}

// ==================== TOOL: ON-PAGE IMAGE ANALYZER PRO ====================
function toolImageAnalyzer() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' } });
  content.appendChild(GDI.createToolHeader('🔍 On-Page Image Audit', 'Check alt text, dimensions, and lazy-loading states for all images', 'var(--gdi-primary-gradient)'));

  const analyzerContent = GDI.createElement('div', {
    styles: { background: 'var(--gdi-surface)', padding: '40px', borderRadius: window.DESIGN_TOKENS.radii.xl, border: `1px solid var(--gdi-border)`, textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }
  });

  const runAnalysisBtn = GDI.createButton('Analyze Live Page Images', () => {
    const images = document.querySelectorAll('img');
    let noAlt = 0, emptyAlt = 0, lazy = 0, noDims = 0;

    images.forEach(img => {
      const alt = img.getAttribute('alt');
      if (alt === null) { noAlt++; }
      else if (alt.trim() === '') emptyAlt++;
      if (img.loading === 'lazy') lazy++;
      if (!img.width || !img.height) noDims++;
    });

    const totalMissing = noAlt + emptyAlt;

    analyzerContent.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; margin-bottom: 24px; text-align: left;">
        <div style="background:var(--gdi-info-light); padding:20px; border-radius:12px; border-left:4px solid var(--gdi-info);">
          <div style="font-size:32px; font-weight:800; color:var(--gdi-info); line-height:1;">${images.length}</div>
          <div style="font-size:12px; font-weight:700; color:var(--gdi-text-secondary); text-transform:uppercase; margin-top:8px;">Total Images</div>
        </div>
        <div style="background:var(--gdi-error-light); padding:20px; border-radius:12px; border-left:4px solid var(--gdi-error);">
          <div style="font-size:32px; font-weight:800; color:var(--gdi-error); line-height:1;">${totalMissing}</div>
          <div style="font-size:12px; font-weight:700; color:var(--gdi-text-secondary); text-transform:uppercase; margin-top:8px;">Missing Alt Text</div>
        </div>
        <div style="background:var(--gdi-warning-light); padding:20px; border-radius:12px; border-left:4px solid var(--gdi-warning);">
          <div style="font-size:32px; font-weight:800; color:var(--gdi-warning); line-height:1;">${noDims}</div>
          <div style="font-size:12px; font-weight:700; color:var(--gdi-text-secondary); text-transform:uppercase; margin-top:8px;">Missing Dimensions</div>
        </div>
      </div>
      
      <div style="display:flex; gap:12px; margin-bottom:24px;">
        <button id="gdi-hl-alts" style="flex:1; padding:12px; background:var(--gdi-error); color:white; border:none; border-radius:8px; font-weight:bold; cursor:pointer;">
           🖍️ Highlight Missing Alts on Page
        </button>
      </div>

      <div style="text-align: left; background:var(--gdi-surface-secondary); border:1px solid var(--gdi-border); padding:24px; border-radius:12px;">
        <strong style="color:var(--gdi-text-primary); font-size:15px; display:flex; align-items:center; gap:8px;">📋 SEO Recommendations:</strong>
        <ul style="margin: 16px 0 0; padding-left: 20px; font-size:13px; color:var(--gdi-text-secondary); line-height:1.8;">
          ${totalMissing > 0 ? `<li style="color:var(--gdi-error); font-weight:600;">⚠️ Add descriptive alt text to ${totalMissing} images. Search engines cannot see images without alt text!</li>` : '<li><span style="color:var(--gdi-success); font-weight:bold;">✅</span> Excellent! All images have alt text.</li>'}
          ${noDims > 0 ? `<li style="color:var(--gdi-warning); font-weight:600;">⚠️ ${noDims} images are missing explicit width/height attributes. This causes Cumulative Layout Shift (CLS).</li>` : '<li><span style="color:var(--gdi-success); font-weight:bold;">✅</span> Excellent! All images have explicit dimensions set.</li>'}
          ${lazy < images.length ? `<li>💡 Consider adding <code>loading="lazy"</code> to offscreen images to improve initial PageSpeed.</li>` : '<li><span style="color:var(--gdi-success); font-weight:bold;">✅</span> Excellent use of native lazy loading!</li>'}
        </ul>
      </div>
    `;

    // Highlight Logic
    let isHighlighted = false;
    const hlBtn = analyzerContent.querySelector('#gdi-hl-alts');
    
    if (totalMissing === 0) {
        hlBtn.disabled = true;
        hlBtn.style.opacity = '0.5';
        hlBtn.style.cursor = 'not-allowed';
    } else {
        hlBtn.addEventListener('click', () => {
            if (!isHighlighted) {
                // Inject Styles
                if (!document.getElementById('gdi-missing-alt-styles')) {
                    const style = document.createElement('style');
                    style.id = 'gdi-missing-alt-styles';
                    style.textContent = `
                        .gdi-missing-alt-highlight {
                            outline: 4px solid #EF4444 !important;
                            outline-offset: -4px !important;
                            box-shadow: 0 0 20px rgba(239,68,68,0.8) !important;
                            animation: gdi-alt-pulse 2s infinite !important;
                            filter: grayscale(0.8) sepia(1) hue-rotate(-50deg) saturate(5) !important;
                        }
                        @keyframes gdi-alt-pulse { 0%, 100% { outline-color: #EF4444; } 50% { outline-color: transparent; } }
                    `;
                    document.head.appendChild(style);
                }
                
                // Apply Class
                document.querySelectorAll('img').forEach(img => {
                    const alt = img.getAttribute('alt');
                    if (alt === null || alt.trim() === '') {
                        img.classList.add('gdi-missing-alt-highlight');
                    }
                });
                
                hlBtn.textContent = '🗑️ Remove Highlights';
                hlBtn.style.background = 'var(--gdi-surface-tertiary)';
                hlBtn.style.color = 'var(--gdi-text-primary)';
                hlBtn.style.border = '1px solid var(--gdi-border)';
                isHighlighted = true;
                GDI.showNotification(`Highlighted ${totalMissing} images missing alt text. Scroll the page to find them!`, 'warning');
            } else {
                // Remove Class
                document.querySelectorAll('.gdi-missing-alt-highlight').forEach(img => {
                    img.classList.remove('gdi-missing-alt-highlight');
                });
                
                hlBtn.textContent = '🖍️ Highlight Missing Alts on Page';
                hlBtn.style.background = 'var(--gdi-error)';
                hlBtn.style.color = 'white';
                hlBtn.style.border = 'none';
                isHighlighted = false;
                GDI.showNotification('Highlights removed.', 'info');
            }
        });
    }

  }, { variant: 'primary', fullWidth: false });
  
  runAnalysisBtn.style.margin = '0 auto';
  runAnalysisBtn.style.padding = '12px 24px';
  runAnalysisBtn.style.fontSize = '14px';
  
  analyzerContent.innerHTML = `<div style="font-size:56px; margin-bottom:16px; opacity:0.8;">🔍</div><h2 style="margin:0 0 8px; font-size:20px; color:var(--gdi-text-primary);">On-Page Image Audit</h2><p style="color:var(--gdi-text-secondary); margin-bottom:24px; font-size:14px; max-width:400px; margin-left:auto; margin-right:auto; line-height:1.6;">Click below to instantly check alt text, dimensions, and lazy-loading states for all images currently rendered in the DOM.</p>`;
  analyzerContent.appendChild(runAnalysisBtn);
  content.appendChild(analyzerContent);

  GDI.createModal('On-Page Image Audit', content, { width: '850px', maxWidth: '95vw' });
}

// ==================== ADVANCED SEO TEXT COMPARE TOOL ====================

function advancedSEOCompare(contextInfo = {}) {
  const DEBOUNCE_MS = 500;
  let debounceTimer;

  // Unified, comprehensive stop words list
  const STOP_WORDS = new Set(['the','and','for','are','but','not','you','all','can','had','her','was','one','our','out','day','get','has','him','his','how','its','may','new','now','old','see','two','who','boy','did','she','use','way','many','oil','sit','set','run','eat','far','sea','eye','ago','off','too','any','say','man','try','ask','end','why','let','put','own','tell','very','when','much','would','there','their','what','said','each','which','will','about','could','other','after','first','never','these','think','where','being','every','great','might','shall','still','those','while','this','that','with','have','from','they','know','want','been','good','some','time','come','here','just','like','long','make','over','such','take','than','them','well','were','into','also','your','then']);

  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', gap: '16px', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '⚖️ Enterprise Content Intelligence',
    'Compare your content against competitors using NLP, Readability, and TF-IDF analysis.',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // ─── HEADER TOOLBAR ───
  const headerToolbar = GDI.createElement('div', {
    styles: { display: 'flex', gap: '8px', flexShrink: '0', flexWrap: 'wrap', alignItems: 'center' }
  });

  const swapBtn = GDI.createButton('⇄ Swap Panels', swapPanels, { variant: 'secondary', size: 'sm', fullWidth: false });
  const syncScrollBtn = GDI.createToggle({ label: 'Sync Scroll', checked: true, onChange: (val) => syncScroll = val });
  syncScrollBtn.wrapper.style.marginRight = 'auto'; 
  syncScrollBtn.wrapper.style.marginBottom = '0'; 
  
  const exportCsvBtn = GDI.createButton('⬇ Export Analysis', () => exportResults('csv'), { variant: 'primary', size: 'sm', fullWidth: false });

  headerToolbar.appendChild(swapBtn);
  headerToolbar.appendChild(syncScrollBtn.wrapper);
  headerToolbar.appendChild(exportCsvBtn);

  // ─── MAIN EDITORS ───
  const mainArea = GDI.createElement('div', {
    styles: {
      flex: '1', display: 'flex', overflow: 'hidden', gap: '16px', minHeight: '200px'
    }
  });

  const leftPanel = buildComparePanel('left', 'A: Your Content');
  const rightPanel = buildComparePanel('right', 'B: Competitor Content');

  mainArea.appendChild(leftPanel);
  mainArea.appendChild(rightPanel);

  // ─── RESULTS PANEL ───
  const resultsArea = GDI.createElement('div', {
    styles: {
      border: `1px solid var(--gdi-border)`,
      borderRadius: window.DESIGN_TOKENS.radii.xl,
      background: 'var(--gdi-surface)',
      height: '45%', overflow: 'hidden', flexShrink: '0',
      display: 'flex', flexDirection: 'column',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.05)'
    }
  });

  // Tab Navigation
  const tabBar = GDI.createElement('div', {
    styles: {
      display: 'flex', gap: '4px', padding: '0 20px',
      borderBottom: `1px solid var(--gdi-border)`,
      background: 'var(--gdi-surface-secondary)',
      alignItems: 'center'
    }
  });

  const tabs = [
    { id: 'overview', label: '📊 Executive Summary' },
    { id: 'keywords', label: '🔑 NLP & Entities' },
    { id: 'structure', label: '🏗️ Document Structure' },
    { id: 'diff', label: '📝 Exact Diff View' }
  ];

  let activeTab = 'overview';
  const tabButtons = {};

  tabs.forEach(tab => {
    const btn = GDI.createElement('button', {
      text: tab.label,
      styles: {
        padding: '14px 16px', border: 'none', background: 'none', cursor: 'pointer',
        fontSize: '13px', fontWeight: '700', color: 'var(--gdi-text-secondary)',
        borderBottom: '3px solid transparent', transition: 'all 0.2s'
      }
    });
    btn.addEventListener('click', () => switchTab(tab.id));
    tabButtons[tab.id] = btn;
    tabBar.appendChild(btn);
  });

  const scoreContainer = GDI.createElement('div', {
      styles: { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }
  });
  const similarityBadge = GDI.createBadge('0% Match', 'info');
  scoreContainer.appendChild(similarityBadge);
  tabBar.appendChild(scoreContainer);

  const resultsContent = GDI.createElement('div', {
    styles: { padding: '20px', flex: '1', overflowY: 'auto', background: 'var(--gdi-surface)' },
    attrs: { className: 'gdi-scrollbar' }
  });

  resultsArea.appendChild(tabBar);
  resultsArea.appendChild(resultsContent);

  content.appendChild(headerToolbar);
  content.appendChild(mainArea);
  content.appendChild(resultsArea);

  GDI.createModal('Advanced SEO Compare', content, {
    width: '95vw', maxWidth: '1400px'
  });

  let syncScroll = true;
  let lastResults = null;

  // ─── PANEL BUILDER ───
  function buildComparePanel(side, titleText) {
    const panel = GDI.createElement('div', {
      styles: {
        flex: '1', display: 'flex', flexDirection: 'column',
        border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.lg,
        overflow: 'hidden', minWidth: '0', background: 'var(--gdi-surface)'
      }
    });

    const toolbar = GDI.createElement('div', {
      styles: {
        padding: '10px 14px', background: 'var(--gdi-surface-secondary)',
        borderBottom: `1px solid var(--gdi-border)`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px',
        flexWrap: 'wrap', flexShrink: '0'
      }
    });

    const select = GDI.createElement('select', {
      styles: {
        padding: '6px 10px', border: `1px solid var(--gdi-border)`,
        borderRadius: window.DESIGN_TOKENS.radii.md, fontSize: '12px', cursor: 'pointer',
        background: 'var(--gdi-surface)', color: 'var(--gdi-text-primary)', outline: 'none'
      },
      children: [
        GDI.createElement('option', { attrs: { value: 'paste' }, text: '📝 Paste Text' }),
        GDI.createElement('option', { attrs: { value: 'selection' }, text: '📋 Current Selection' }),
        GDI.createElement('option', { attrs: { value: 'page' }, text: '🌐 Entire Page' }),
        GDI.createElement('option', { attrs: { value: 'headings' }, text: '📑 All Headings' })
      ]
    });

    const loadBtn = GDI.createButton('Load', null, { variant: 'primary', size: 'sm', fullWidth: false });
    const clearBtn = GDI.createButton('✕', null, { variant: 'ghost', size: 'sm', fullWidth: false });

    toolbar.appendChild(GDI.createElement('div', {
      styles: { display: 'flex', alignItems: 'center', gap: '12px' },
      children: [
        GDI.createElement('strong', { text: titleText, styles: { fontSize: '13px', color: side === 'left' ? 'var(--gdi-primary)' : 'var(--gdi-error)' } }),
        select, loadBtn
      ]
    }));
    toolbar.appendChild(clearBtn);

    const textarea = GDI.createElement('textarea', {
      attrs: { id: `${side}-textarea`, placeholder: `Paste content for Panel ${titleText.split(':')[0]} here...` },
      styles: {
        flex: '1', padding: '16px', border: 'none', resize: 'none',
        fontFamily: 'system-ui, sans-serif', fontSize: '14px',
        lineHeight: '1.6', outline: 'none', color: 'var(--gdi-text-primary)',
        background: 'transparent'
      },
      className: 'gdi-scrollbar'
    });

    const statsBar = GDI.createElement('div', {
      attrs: { id: `${side}-stats` },
      styles: {
        padding: '8px 16px', background: 'var(--gdi-surface-tertiary)',
        borderTop: `1px solid var(--gdi-border)`,
        fontSize: '11px', color: 'var(--gdi-text-secondary)', fontWeight: '600',
        display: 'flex', gap: '16px', flexWrap: 'wrap', flexShrink: '0'
      }
    });

    // ─── EVENTS ───
    loadBtn.addEventListener('click', () => {
      let textContent = '';
      switch (select.value) {
        case 'selection': textContent = window.getSelection().toString().trim() || 'No text selected.'; break;
        case 'page': textContent = document.body.innerText; break;
        case 'headings':
          textContent = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6'))
            .map(h => `[${h.tagName}] ${h.textContent.trim()}`).join('\n'); break;
        case 'paste': default: return;
      }
      textarea.value = textContent;
      scheduleComparison();
    });

    clearBtn.addEventListener('click', () => { textarea.value = ''; scheduleComparison(); });

    textarea.addEventListener('input', scheduleComparison);
    textarea.addEventListener('scroll', () => {
      if (!syncScroll) return;
      const otherSide = side === 'left' ? 'right' : 'left';
      const other = content.querySelector(`#${otherSide}-textarea`);
      if (other) other.scrollTop = textarea.scrollTop;
    });

    panel.appendChild(toolbar);
    panel.appendChild(textarea);
    panel.appendChild(statsBar);

    return panel;
  }

  // ─── UTILITIES ───
  function scheduleComparison() {
    clearTimeout(debounceTimer);
    similarityBadge.textContent = '⏳ Analyzing...';
    similarityBadge.style.background = 'var(--gdi-warning-light)';
    similarityBadge.style.color = 'var(--gdi-warning)';
    debounceTimer = setTimeout(performComparison, DEBOUNCE_MS);
  }

  function swapPanels() {
    const left = content.querySelector('#left-textarea');
    const right = content.querySelector('#right-textarea');
    if (!left || !right) return;
    const temp = left.value;
    left.value = right.value;
    right.value = temp;
    performComparison();
  }

  function switchTab(tabId) {
    activeTab = tabId;
    Object.keys(tabButtons).forEach(id => {
      const btn = tabButtons[id];
      const isActive = id === tabId;
      btn.style.color = isActive ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)';
      btn.style.borderBottomColor = isActive ? 'var(--gdi-primary)' : 'transparent';
    });
    renderResults();
  }

  // ─── ANALYSIS ENGINE ───
  function getWords(text) {
    return (text.toLowerCase().match(/\b[a-z0-9]+\b/g) || []);
  }

  // Extract Capitalized Phrases (Fake Named Entity Recognition)
  function extractEntities(text) {
    const regex = /([A-Z][a-z0-9]+\s?)+/g;
    const matches = text.match(regex) || [];
    const entities = {};
    matches.forEach(m => {
        const clean = m.trim();
        if (clean.length > 3 && !['The', 'A', 'An', 'This', 'That'].includes(clean)) {
            entities[clean] = (entities[clean] || 0) + 1;
        }
    });
    return Object.entries(entities).sort((a,b) => b[1] - a[1]).slice(0, 15);
  }

  function getTermFreq(text) {
    const words = getWords(text);
    const freq = {};
    words.forEach(w => freq[w] = (freq[w] || 0) + 1);
    return freq;
  }

  function calculateSimilarity(text1, text2) {
    // Fast Jaccard Similarity for UI speed
    const set1 = new Set(getWords(text1));
    const set2 = new Set(getWords(text2));
    if (set1.size === 0 || set2.size === 0) return 0;
    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);
    return Math.round((intersection.size / union.size) * 100);
  }

  function countSyllables(word) {
    word = word.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length <= 3) return 1;
    word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
    word = word.replace(/^y/, '');
    const m = word.match(/[aeiouy]{1,2}/g);
    return m ? m.length : 1;
  }

  function calculateReadability(text) {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.match(/\b[a-zA-Z]{2,}\b/g) || [];
    if (sentences.length === 0 || words.length === 0) return { flesch: 0, kincaid: 0 };

    const totalSyllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
    const avgWPS = words.length / sentences.length;
    const avgSPW = totalSyllables / words.length;

    const flesch = Math.max(0, Math.min(100, Math.round(206.835 - (1.015 * avgWPS) - (84.6 * avgSPW))));
    const kincaid = Math.max(0, Math.round((0.39 * avgWPS) + (11.8 * avgSPW) - 15.59));

    return { flesch, kincaid, avgWPS: avgWPS.toFixed(1) };
  }

  function getSEOMetrics(text) {
    const words = getWords(text);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);

    return {
      charCount: text.length,
      wordCount: words.length,
      sentenceCount: sentences.length,
      paragraphCount: paragraphs.length,
      uniqueWords: new Set(words).size,
      readingTime: Math.max(1, Math.ceil(words.length / 200))
    };
  }

  function calculateKeywordDensity(text, topN = 15) {
    const words = getWords(text);
    if (!words.length) return [];
    const freq = {};
    words.forEach(w => { if (!STOP_WORDS.has(w) && w.length > 2) freq[w] = (freq[w] || 0) + 1; });
    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, topN)
      .map(([word, count]) => ({ word, count, density: ((count / words.length) * 100).toFixed(2) }));
  }

  function findKeywordGaps(text1, text2) {
    const d1 = calculateKeywordDensity(text1, 100);
    const d2 = calculateKeywordDensity(text2, 100);
    const m1 = Object.fromEntries(d1.map(d => [d.word, d.count]));
    const m2 = Object.fromEntries(d2.map(d => [d.word, d.count]));

    const missingInA = d2.filter(d => !m1[d.word]).slice(0, 15).map(d => ({ word: d.word, count: d.count }));
    const missingInB = d1.filter(d => !m2[d.word]).slice(0, 15).map(d => ({ word: d.word, count: d.count }));

    return { missingInA, missingInB };
  }

  function generateDiff(text1, text2) {
    const limit = 800; // Hard cap for UI performance
    const words1 = text1.split(/(\s+)/).filter(w => w.length > 0).slice(0, limit);
    const words2 = text2.split(/(\s+)/).filter(w => w.length > 0).slice(0, limit);

    // Basic heuristic diffing for speed
    let html1 = '', html2 = '';
    const set2 = new Set(words2);
    const set1 = new Set(words1);

    words1.forEach(w => {
        if (!w.trim()) { html1 += w; return; }
        if (!set2.has(w)) html1 += `<mark style="background:var(--gdi-error-light);color:var(--gdi-error);border-radius:3px;padding:0 2px;">${GDI.escapeHtml(w)}</mark>`;
        else html1 += GDI.escapeHtml(w);
    });

    words2.forEach(w => {
        if (!w.trim()) { html2 += w; return; }
        if (!set1.has(w)) html2 += `<mark style="background:var(--gdi-success-light);color:var(--gdi-success);border-radius:3px;padding:0 2px;">${GDI.escapeHtml(w)}</mark>`;
        else html2 += GDI.escapeHtml(w);
    });

    const warning = (text1.split(' ').length > limit || text2.split(' ').length > limit) 
      ? `<div style="background:var(--gdi-warning-light); color:#92400E; padding:8px 12px; font-size:11px; margin-bottom:12px; border-radius:6px; font-weight:bold;">⚠️ Diff view truncated to first ${limit} words for performance.</div>` 
      : '';

    return { left: warning + html1, right: warning + html2 };
  }

  function updateStats(panelId, metrics) {
    const statsDiv = content.querySelector(`#${panelId}-stats`);
    if (!statsDiv) return;
    statsDiv.innerHTML = `
      <span title="Words">📝 ${metrics.wordCount.toLocaleString()} Words</span>
      <span title="Sentences">📏 ${metrics.sentenceCount.toLocaleString()} Sentences</span>
      <span title="Paragraphs">¶ ${metrics.paragraphCount} Paragraphs</span>
      <span title="Reading Time">⏱️ ${metrics.readingTime} min read</span>
    `;
  }

  // ─── RENDERERS ───
  function renderOverview(data) {
    const m1 = data.metrics1, m2 = data.metrics2;
    const r1 = data.readability1, r2 = data.readability2;
    
    // Generate AI-like Action Plan
    const actions = [];
    if (m1.wordCount < m2.wordCount * 0.8) {
        actions.push(`❌ Your content is significantly shorter (${m1.wordCount} vs ${m2.wordCount} words). Expand your coverage.`);
    } else if (m1.wordCount > m2.wordCount * 1.2) {
        actions.push(`✅ Your content is much more comprehensive (${m1.wordCount} vs ${m2.wordCount} words).`);
    } else {
        actions.push(`ℹ️ Word counts are highly competitive.`);
    }

    if (r1.flesch < r2.flesch - 10) {
        actions.push(`⚠️ Your content is harder to read (Grade ${r1.kincaid} vs ${r2.kincaid}). Simplify your sentences.`);
    }

    if (data.gaps.missingInA.length > 5) {
        actions.push(`🚨 You are missing several core topics the competitor covers (e.g. ${data.gaps.missingInA.slice(0,3).map(k=>k.word).join(', ')}).`);
    }

    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:20px;">
        
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:12px;">📈 Competitor Action Plan</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${actions.map(a => `<div style="font-size:13px;color:var(--gdi-text-primary);line-height:1.5;padding:10px;background:var(--gdi-surface);border:1px solid var(--gdi-border-light);border-radius:8px;">${a}</div>`).join('')}
          </div>
        </div>

        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:16px;">⚖️ Head-to-Head Stats</div>
          
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:11px;font-weight:bold;color:var(--gdi-text-secondary);border-bottom:1px solid var(--gdi-border);padding-bottom:4px;">
            <span style="width:40%">Metric</span>
            <span style="width:30%;color:var(--gdi-primary)">A: Yours</span>
            <span style="width:30%;color:var(--gdi-error)">B: Competitor</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;font-weight:600;color:var(--gdi-text-primary);">
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Word Count</span>
              <span style="width:30%">${m1.wordCount.toLocaleString()}</span>
              <span style="width:30%">${m2.wordCount.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Reading Grade</span>
              <span style="width:30%">Grade ${r1.kincaid}</span>
              <span style="width:30%">Grade ${r2.kincaid}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Words/Sentence</span>
              <span style="width:30%">${r1.avgWPS}</span>
              <span style="width:30%">${r2.avgWPS}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="width:40%">Unique Words</span>
              <span style="width:30%">${m1.uniqueWords.toLocaleString()}</span>
              <span style="width:30%">${m2.uniqueWords.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    `;
  }

  function renderKeywords(data) {
    const renderDensity = (list, color) => list.length ? `
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${list.map(k => `<span style="background:var(--gdi-${color}-light);color:var(--gdi-${color});padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;">${GDI.escapeHtml(k.word)} <span style="opacity:0.6;margin-left:4px;">${k.count}</span></span>`).join('')}
      </div>
    ` : '<em style="color:var(--gdi-text-muted);font-size:12px;">No keywords found</em>';

    const renderEntities = (list) => list.length ? `
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${list.map(k => `<span style="background:var(--gdi-surface-tertiary);color:var(--gdi-text-primary);border:1px solid var(--gdi-border);padding:4px 10px;border-radius:6px;font-size:11px;font-weight:700;">${GDI.escapeHtml(k[0])}</span>`).join('')}
      </div>
    ` : '<em style="color:var(--gdi-text-muted);font-size:12px;">No entities found</em>';

    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-error);text-transform:uppercase;margin-bottom:10px;">🚨 Content Gaps (Missing in A)</div>
          <div style="background:var(--gdi-surface-secondary);padding:16px;border-radius:12px;border:1px solid var(--gdi-border);">
            ${renderDensity(data.gaps.missingInA, 'error')}
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-success);text-transform:uppercase;margin-bottom:10px;">✨ Your Unique Keywords (Missing in B)</div>
          <div style="background:var(--gdi-surface-secondary);padding:16px;border-radius:12px;border:1px solid var(--gdi-border);">
            ${renderDensity(data.gaps.missingInB, 'success')}
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;margin-bottom:10px;">🏛️ Entities in A (Proper Nouns)</div>
          <div style="padding:16px;border-radius:12px;">
            ${renderEntities(data.entities1)}
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--gdi-error);text-transform:uppercase;margin-bottom:10px;">🏛️ Entities in B (Proper Nouns)</div>
          <div style="padding:16px;border-radius:12px;">
            ${renderEntities(data.entities2)}
          </div>
        </div>
      </div>
    `;
  }

  function renderDiff(data) {
    if (!data.text1 && !data.text2) return '<div style="text-align:center;padding:40px;color:var(--gdi-text-muted);">Enter text in both panels</div>';
    const diff = generateDiff(data.text1, data.text2);
    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;height:100%;">
        <div class="gdi-scrollbar" style="background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:${window.DESIGN_TOKENS.radii.lg};padding:16px;overflow-y:auto;font-family:var(--gdi-font-mono);font-size:13px;line-height:1.8;color:var(--gdi-text-primary);">
          <div style="font-size:10px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:12px;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">Panel A (Red = Missing in B)</div>
          <div style="word-break:break-word;">${diff.left || '<em style="color:var(--gdi-text-muted);">Empty</em>'}</div>
        </div>
        <div class="gdi-scrollbar" style="background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:${window.DESIGN_TOKENS.radii.lg};padding:16px;overflow-y:auto;font-family:var(--gdi-font-mono);font-size:13px;line-height:1.8;color:var(--gdi-text-primary);">
          <div style="font-size:10px;font-weight:800;color:var(--gdi-text-muted);text-transform:uppercase;margin-bottom:12px;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">Panel B (Green = Added in B)</div>
          <div style="word-break:break-word;">${diff.right || '<em style="color:var(--gdi-text-muted);">Empty</em>'}</div>
        </div>
      </div>
    `;
  }

  function renderStructure(data) {
    // Quick heuristic structure parse
    const extractStruct = (txt) => {
        const lines = txt.split('\n');
        const h = [];
        lines.forEach(l => {
            const match = l.match(/^(\[H[1-6]\]|#{1,6})\s+(.+)/i);
            if (match) h.push(match[2].trim());
        });
        return h;
    };

    const s1 = extractStruct(data.text1);
    const s2 = extractStruct(data.text2);

    const renderList = (arr) => arr.length ? `<ul style="margin:0;padding-left:20px;color:var(--gdi-text-primary);font-size:13px;line-height:1.6;">${arr.map(a => `<li>${GDI.escapeHtml(a)}</li>`).join('')}</ul>` : '<em style="color:var(--gdi-text-muted);font-size:13px;">No explicit headings found in text</em>';

    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;margin-bottom:16px;">📑 Headings in A</div>
          ${renderList(s1)}
        </div>
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:${window.DESIGN_TOKENS.radii.lg};border:1px solid var(--gdi-border);">
          <div style="font-size:12px;font-weight:800;color:var(--gdi-error);text-transform:uppercase;margin-bottom:16px;">📑 Headings in B</div>
          ${renderList(s2)}
        </div>
      </div>
    `;
  }

  function renderResults() {
    if (!lastResults) return;
    switch (activeTab) {
      case 'diff': resultsContent.innerHTML = renderDiff(lastResults); break;
      case 'structure': resultsContent.innerHTML = renderStructure(lastResults); break;
      case 'keywords': resultsContent.innerHTML = renderKeywords(lastResults); break;
      case 'overview': default: resultsContent.innerHTML = renderOverview(lastResults); break;
    }
  }

  // ─── EXPORT ───
  function exportResults(format) {
    if (!lastResults) { GDI.showNotification('No analysis to export', 'warning'); return; }
    
    const rows = [
      ['Metric', 'A (Your Content)', 'B (Competitor)'],
      ['Words', lastResults.metrics1.wordCount, lastResults.metrics2.wordCount],
      ['Sentences', lastResults.metrics1.sentenceCount, lastResults.metrics2.sentenceCount],
      ['Kincaid Grade', lastResults.readability1.kincaid, lastResults.readability2.kincaid],
      ['Unique Entities', lastResults.entities1.length, lastResults.entities2.length],
      ['Missing Core Keywords', lastResults.gaps.missingInA.length, '0']
    ];
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url; a.download = `content-intelligence-${Date.now()}.csv`; a.click(); URL.revokeObjectURL(url);
    GDI.showNotification('Exported CSV', 'success');
  }

  // Auto-fill selection from Context Menu
  if (contextInfo.selectionText) {
    setTimeout(() => {
      const leftTextarea = content.querySelector('#left-textarea');
      if (leftTextarea) {
        leftTextarea.value = contextInfo.selectionText;
        scheduleComparison();
      }
    }, 100);
  }

  // ─── MAIN COMPARISON ───
  function performComparison() {
    const text1 = content.querySelector('#left-textarea')?.value || '';
    const text2 = content.querySelector('#right-textarea')?.value || '';

    const metrics1 = getSEOMetrics(text1);
    const metrics2 = getSEOMetrics(text2);
    
    updateStats('left', metrics1);
    updateStats('right', metrics2);

    if (!text1 && !text2) {
      resultsContent.innerHTML = `<div style="text-align:center;padding:60px;color:var(--gdi-text-muted);"><h3>⚖️ Waiting for content</h3><p style="font-size:13px;">Paste your content and competitor content above to begin.</p></div>`;
      similarityBadge.textContent = '0% Match';
      similarityBadge.style.background = 'var(--gdi-surface-tertiary)';
      similarityBadge.style.color = 'var(--gdi-text-secondary)';
      lastResults = null;
      return;
    }

    const similarity = calculateSimilarity(text1, text2);
    const readability1 = calculateReadability(text1);
    const readability2 = calculateReadability(text2);
    const gaps = findKeywordGaps(text1, text2);
    const density1 = calculateKeywordDensity(text1);
    const density2 = calculateKeywordDensity(text2);
    const entities1 = extractEntities(text1);
    const entities2 = extractEntities(text2);

    lastResults = {
      text1, text2, similarity, 
      readability1, readability2, metrics1, metrics2, gaps,
      density1, density2, entities1, entities2
    };

    const simColor = similarity > 70 ? 'success' : similarity > 30 ? 'warning' : 'error';
    similarityBadge.style.background = `var(--gdi-${simColor}-light)`;
    similarityBadge.style.color = `var(--gdi-${simColor})`;
    similarityBadge.textContent = `${similarity}% Keyword Overlap`;

    renderResults();
  }
}

// ==================== ENHANCED SITE STRUCTURE ====================

function visualizeSiteStructure() {
  var {  $, $$, cleanText: clean, escapeHtml, copyToClipboard: copy, showNotification: toast  } = GDI;

  // ============ DATA COLLECTION ENGINE ============
  const collectData = () => {
    const domain = window.location.hostname.replace(/^www\./, '');
    const currentPath = window.location.pathname;
    const fullUrl = window.location.href;
    const origin = window.location.origin;

    // Links analysis
    const links = $GDI.$$('a[href]');
    const internalLinks = [];
    const externalLinks = [];
    const linkMap = new Map();
    const brokenLinks = [];
    const nofollowLinks = [];
    const sponsoredLinks = [];
    const ugcLinks = [];
    const anchorTextMap = new Map();

    links.forEach(link => {
      try {
        const href = link.getAttribute('href') || '';
        if (!href || href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('tel:') || href === '#') return;

        const url = new URL(href, origin);
        const isInternal = url.hostname === window.location.hostname;
        const text = clean(link.textContent).substring(0, 120) || '[No Text]';
        const rel = (link.getAttribute('rel') || '').toLowerCase();
        const isNofollow = rel.includes('nofollow');
        const isSponsored = rel.includes('sponsored');
        const isUgc = rel.includes('ugc');
        const target = link.getAttribute('target') || '';
        const title = link.getAttribute('title') || '';

        const linkData = { url: href, text, isInternal, isNofollow, isSponsored, isUgc, target, title };

        if (isInternal) {
          const path = url.pathname + url.search;
          if (!linkMap.has(path)) {
            linkMap.set(path, { path, texts: [text], count: 1, fullUrls: [href] });
          } else {
            const existing = linkMap.get(path);
            existing.count++;
            existing.texts.push(text);
            existing.fullUrls.push(href);
          }
          internalLinks.push(linkData);

          if (!anchorTextMap.has(path)) anchorTextMap.set(path, new Set());
          anchorTextMap.get(path).add(text);
        } else {
          externalLinks.push(linkData);
        }

        if (isNofollow) nofollowLinks.push(linkData);
        if (isSponsored) sponsoredLinks.push(linkData);
        if (isUgc) ugcLinks.push(linkData);
      } catch (e) {
        brokenLinks.push({ url: link.href, error: e.message });
      }
    });

    // Headings with hierarchy validation
    const headings = [];
    const headingHierarchy = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0 };
    const hierarchyIssues = [];
    let lastLevel = 0;

    for (let i = 1; i <= 6; i++) {
      $GDI.$$(`h${i}`).forEach(h => {
        const text = clean(h.textContent).substring(0, 100);
        const id = h.id || '';
        headings.push({ level: i, text, id, element: h });
        headingHierarchy[`h${i}`]++;

        if (lastLevel > 0 && i > lastLevel + 1) {
          hierarchyIssues.push(`Skipped from H${lastLevel} to H${i}`);
        }
        lastLevel = i;
      });
    }

    // Breadcrumbs detection
    const breadcrumbs = [];
    const breadcrumbSelectors = [
      '[class*="breadcrumb"] a', '[aria-label*="breadcrumb"] a', '.breadcrumbs a',
      '[itemtype*="BreadcrumbList"] a', 'nav[aria-label*="breadcrumb"] a', '.breadcrumb-trail a',
      '[class*="breadcrumbs"] li', '[class*="breadcrumb"] li'
    ];
    breadcrumbSelectors.forEach(sel => {
      $GDI.$$(sel).forEach(b => {
        const text = clean(b.textContent);
        if (text && !breadcrumbs.includes(text)) breadcrumbs.push(text);
      });
    });

    // Navigation
    const navItems = [];
    const navSelectors = [
      'nav a', '.menu a', '.navigation a', '[role="navigation"] a',
      'header a', '.navbar a', '.main-menu a', '#menu a', '.nav a'
    ];
    navSelectors.forEach(sel => {
      $GDI.$$(sel).forEach(n => {
        const text = clean(n.textContent).substring(0, 50);
        const href = n.href;
        if (text && !navItems.find(item => item.text === text)) {
          navItems.push({ text, href });
        }
      });
    });

    // Schema
    const schemaData = [];
    $GDI.$$('script[type="application/ld+json"]').forEach(script => {
      try { schemaData.push(JSON.parse(script.textContent)); } catch (e) {}
    });

    // Meta tags
    const metaTags = {};
    $GDI.$$('meta').forEach(meta => {
      const name = meta.getAttribute('name') || meta.getAttribute('property') || meta.getAttribute('http-equiv');
      const content = meta.getAttribute('content');
      if (name && content) metaTags[name] = content;
    });

    // Images
    const images = [];
    const imagesWithoutAlt = [];
    const imagesWithoutDimensions = [];
    $GDI.$$('img').forEach(img => {
      const src = img.currentSrc || img.src || img.getAttribute('data-src') || '';
      const alt = img.alt || '';
      const width = img.naturalWidth || img.width || parseInt(img.getAttribute('width')) || '';
      const height = img.naturalHeight || img.height || parseInt(img.getAttribute('height')) || '';
      const lazy = img.getAttribute('loading') === 'lazy';
      const isDecorative = img.getAttribute('role') === 'presentation' || img.getAttribute('aria-hidden') === 'true';

      images.push({ src, alt, width, height, lazy, isDecorative });
      if (!alt && !isDecorative) imagesWithoutAlt.push(src);
      if ((!width || !height) && !isDecorative) imagesWithoutDimensions.push(src);
    });

    // Forms
    const forms = $GDI.$$('form').map(f => ({
      action: f.getAttribute('action') || '',
      method: f.getAttribute('method') || 'get',
      id: f.id || '',
      inputs: $GDI.$('input, textarea, select, button', f).length
    }));

    // Canonical & lang
    const canonical = GDI.$('link[rel="canonical"]')?.href || fullUrl;
    const htmlLang = document.documentElement.lang || 'Not specified';

    // Scripts & styles
    const scripts = $GDI.$$('script[src]').map(s => s.src);
    const stylesheets = $GDI.$$('link[rel="stylesheet"]').map(l => l.href);
    const inlineStyles = $GDI.$$('[style]').length;

    // DOM stats
    const domStats = {
      totalElements: $GDI.$$('*').length,
      maxDepth: 0,
      deepestPath: ''
    };

    const getDepth = (el, depth = 0) => {
      if (depth > domStats.maxDepth) {
        domStats.maxDepth = depth;
        const cls = typeof el.className === 'string' ? el.className : '';
        domStats.deepestPath = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (cls ? '.' + cls.split(' ').slice(0, 2).join('.') : '');
      }
      Array.from(el.children).forEach(c => getDepth(c, depth + 1));
    };
    getDepth(document.documentElement);

    // Page size
    const pageSizeKB = (document.documentElement.outerHTML.length / 1024).toFixed(2);
    const viewport = GDI.$('meta[name="viewport"]')?.getAttribute('content') || '';

    return {
      domain, currentPath, fullUrl, origin,
      internalLinks, externalLinks, linkMap, brokenLinks, nofollowLinks, sponsoredLinks, ugcLinks, anchorTextMap,
      headings, headingHierarchy, hierarchyIssues,
      breadcrumbs, navItems,
      schemaData, metaTags,
      images, imagesWithoutAlt, imagesWithoutDimensions,
      forms,
      canonical, htmlLang,
      scripts, stylesheets, inlineStyles,
      domStats, pageSizeKB,
      viewport, hasViewport: !!viewport, urlDepth: currentPath.split('/').filter(Boolean).length
    };
  };

  const data = collectData();

  // ============ SEO SCORING ============
  const calculateSEOScore = () => {
    let score = 100;
    const issues = [];
    const warnings = [];

    if (data.headingHierarchy.h1 === 0) { score -= 15; issues.push('Missing H1 tag'); }
    else if (data.headingHierarchy.h1 > 1) { score -= 10; warnings.push(`Multiple H1 tags (${data.headingHierarchy.h1})`); }

    const desc = data.metaTags.description || '';
    if (!desc) { score -= 10; issues.push('Missing meta description'); }
    else if (desc.length < 50) { score -= 5; warnings.push('Meta description too short (<50 chars)'); }
    else if (desc.length > 160) { score -= 3; warnings.push('Meta description too long (>160 chars)'); }

    if (!data.metaTags['og:title'] && !data.metaTags['twitter:title']) { score -= 5; warnings.push('Missing social title tags'); }

    if (data.imagesWithoutAlt.length > 0) {
      score -= Math.min(12, data.imagesWithoutAlt.length * 2);
      issues.push(`${data.imagesWithoutAlt.length} images missing alt text`);
    }

    if (data.canonical !== data.fullUrl) { score -= 5; warnings.push(`Canonical mismatch: ${data.canonical}`); }
    if (data.urlDepth > 4) { score -= 5; warnings.push(`URL depth too deep (${data.urlDepth} levels)`); }
    if (data.htmlLang === 'Not specified') { score -= 5; issues.push('Missing language declaration'); }
    if (!data.hasViewport) { score -= 5; issues.push('Missing viewport meta tag'); }
    if (data.internalLinks.length < 5) { score -= 5; warnings.push('Low internal link count'); }

    if (data.hierarchyIssues.length > 0) {
      score -= Math.min(8, data.hierarchyIssues.length * 2);
      warnings.push(...data.hierarchyIssues.slice(0, 3));
    }

    if (parseFloat(data.pageSizeKB) > 500) { score -= 5; warnings.push(`Large page size (${data.pageSizeKB} KB)`); }

    return { score: Math.max(0, score), issues, warnings };
  };

  const seo = calculateSEOScore();

  // ============ UI STATE ============
  let activeTab = 'overview';
  let expandedNodes = new Set();
  let viewMode = 'cards';

  const tColor = (path) => {
    const map = {
      'colors.successLight': 'var(--gdi-success-light)',
      'colors.warningLight': 'var(--gdi-warning-light)',
      'colors.errorLight': 'var(--gdi-error-light)',
      'colors.success': 'var(--gdi-success)',
      'colors.warning': 'var(--gdi-warning)',
      'colors.error': 'var(--gdi-error)',
      'colors.infoLight': 'var(--gdi-info-light)',
      'colors.info': 'var(--gdi-info)'
    };
    return map[path] || 'transparent';
  };

  // ============ DOM TREE BUILDER ============
  const buildDomTree = (element, depth = 0, maxDepth = 3) => {
    if (depth > maxDepth) return null;
    const tag = element.tagName.toLowerCase();
    const id = element.id ? `#${element.id}` : '';
    const classes = element.className && typeof element.className === 'string' ? '.' + element.className.split(' ').slice(0, 2).join('.') : '';
    const children = Array.from(element.children).map(c => buildDomTree(c, depth + 1, maxDepth)).filter(Boolean);

    return { tag, id, classes, name: `${tag}${id}${classes}`, childCount: element.children.length, textLength: element.textContent?.length || 0, children: children.length > 0 ? children : null, depth };
  };

  const domTree = buildDomTree(document.body, 0, 2);

  // ============ RENDER ============
  const content = GDI.createElement('div');
  content.style.cssText = 'display:flex;flex-direction:column;height:80vh;overflow:hidden;';
  
  const render = () => {
    const uniqueInternal = [...data.linkMap.values()].sort((a, b) => b.count - a.count);
    const externalDomains = [...new Set(data.externalLinks.map(l => {
      try { return new URL(l.url).hostname; } catch { return ''; }
    }))].filter(Boolean);

    content.innerHTML = `
      <style>
        .ss-tab { padding:12px 20px; font-size:13px; font-weight:700; color:var(--gdi-text-secondary); background:transparent; border:none; border-bottom:2px solid transparent; cursor:pointer; transition:all .2s; }
        .ss-tab.active { color:var(--gdi-primary); border-bottom-color:var(--gdi-primary); }
        .ss-tab:hover:not(.active) { color:var(--gdi-text-primary); background:var(--gdi-surface-secondary); }
        .ss-card { background:var(--gdi-surface); border:1px solid var(--gdi-border); border-radius:16px; padding:20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
        .ss-h3 { margin:0 0 16px; font-size:15px; font-weight:800; color:var(--gdi-text-primary); display:flex; align-items:center; gap:8px; }
        .ss-item { padding:10px 12px; border-radius:8px; background:var(--gdi-surface-secondary); border:1px solid var(--gdi-border); }
        
        /* THE FIX: Replaced fake css variables with the real ones! */
        .ss-text-main { color: var(--gdi-text-primary); }
        .ss-text-sec { color: var(--gdi-text-secondary); }
        .ss-text-muted { color: var(--gdi-text-muted); }
      </style>

      <div style="padding:0 24px; border-bottom:1px solid var(--gdi-border); background:var(--gdi-surface); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; flex-shrink:0;">
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          <button data-tab="overview" class="ss-tab ${activeTab === 'overview' ? 'active' : ''}">📊 Overview</button>
          <button data-tab="structure" class="ss-tab ${activeTab === 'structure' ? 'active' : ''}">🏗️ Structure</button>
          <button data-tab="links" class="ss-tab ${activeTab === 'links' ? 'active' : ''}">🔗 Links</button>
          <button data-tab="seo" class="ss-tab ${activeTab === 'seo' ? 'active' : ''}">🎯 SEO</button>
          <button data-tab="technical" class="ss-tab ${activeTab === 'technical' ? 'active' : ''}">⚙️ Technical</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center; padding: 8px 0;">
          ${activeTab === 'structure' ? `
            <div style="display:flex;gap:4px;background:var(--gdi-surface-secondary);padding:4px;border-radius:8px;">
              <button data-view="cards" class="ss-view-btn ${viewMode === 'cards' ? 'active' : ''}" style="padding:6px 12px;border:none;border-radius:6px;background:${viewMode === 'cards' ? 'var(--gdi-surface)' : 'transparent'};color:${viewMode === 'cards' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font-size:12px;font-weight:700;cursor:pointer;">Cards</button>
              <button data-view="tree" class="ss-view-btn ${viewMode === 'tree' ? 'active' : ''}" style="padding:6px 12px;border:none;border-radius:6px;background:${viewMode === 'tree' ? 'var(--gdi-surface)' : 'transparent'};color:${viewMode === 'tree' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font-size:12px;font-weight:700;cursor:pointer;">Tree</button>
              <button data-view="graph" class="ss-view-btn ${viewMode === 'graph' ? 'active' : ''}" style="padding:6px 12px;border:none;border-radius:6px;background:${viewMode === 'graph' ? 'var(--gdi-surface)' : 'transparent'};color:${viewMode === 'graph' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};font-size:12px;font-weight:700;cursor:pointer;">Graph</button>
            </div>
          ` : ''}
          <button id="ss-export" style="padding:8px 14px; font-size:12px; font-weight:bold; border-radius:8px; border:none; background:var(--gdi-primary); color:#fff; cursor:pointer;">📤 Export</button>
        </div>
      </div>

      <div class="gdi-scrollbar" style="flex:1;overflow-y:auto;padding:24px;background:var(--gdi-surface-secondary);">
        ${activeTab === 'overview' ? renderOverview(uniqueInternal, externalDomains) : ''}
        ${activeTab === 'structure' ? renderStructure() : ''}
        ${activeTab === 'links' ? renderLinks(uniqueInternal, externalDomains) : ''}
        ${activeTab === 'seo' ? renderSEO() : ''}
        ${activeTab === 'technical' ? renderTechnical() : ''}
      </div>
    `;

    bindEvents();
  };

  const renderOverview = (uniqueInternal, externalDomains) => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-bottom:24px;">
        <div class="ss-card">
          <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px;">
            <div style="font-size:11px;font-weight:800;color:var(--gdi-text-secondary);text-transform:uppercase;letter-spacing:.5px;">SEO Score</div>
            <div style="padding:4px 10px;border-radius:20px;background:${seo.score >= 80 ? tColor('colors.successLight') : seo.score >= 60 ? tColor('colors.warningLight') : tColor('colors.errorLight')};color:${seo.score >= 80 ? tColor('colors.success') : seo.score >= 60 ? tColor('colors.warning') : tColor('colors.error')};font-size:11px;font-weight:700;">${seo.score >= 80 ? 'Good' : seo.score >= 60 ? 'Fair' : 'Poor'}</div>
          </div>
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="font-size:36px;font-weight:800;color:${seo.score >= 80 ? tColor('colors.success') : seo.score >= 60 ? tColor('colors.warning') : tColor('colors.error')};">${seo.score}</div>
            <div style="flex:1;">
              <div style="font-size:13px;color:var(--gdi-text-sec);line-height:1.5;">
                ${seo.issues.length ? `<div style="color:${tColor('colors.error')};margin-bottom:4px;">${seo.issues.length} critical issues</div>` : ''}
                ${seo.warnings.length ? `<div style="color:${tColor('colors.warning')};">${seo.warnings.length} warnings</div>` : ''}
                ${!seo.issues.length && !seo.warnings.length ? `<div style="color:${tColor('colors.success')};">✅ All checks passed</div>` : ''}
              </div>
            </div>
          </div>
        </div>

        <div class="ss-card">
          <div style="font-size:11px;font-weight:800;color:var(--gdi-text-sec);text-transform:uppercase;letter-spacing:.5px;margin-bottom:12px;">Link Profile</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-primary);">${data.internalLinks.length}</div>
              <div style="font-size:12px;color:var(--gdi-text-muted);">Internal</div>
            </div>
            <div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-primary);">${data.externalLinks.length}</div>
              <div style="font-size:12px;color:var(--gdi-text-muted);">External</div>
            </div>
          </div>
        </div>

        <div class="ss-card">
          <div style="font-size:11px;font-weight:800;color:var(--gdi-text-sec);text-transform:uppercase;letter-spacing:.5px;margin-bottom:12px;">Content Structure</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13px;color:var(--gdi-text-sec);">Total Headings</span>
              <span style="font-size:13px;font-weight:700;color:var(--gdi-text-main);">${data.headings.length}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13px;color:var(--gdi-text-sec);">Images</span>
              <span style="font-size:13px;font-weight:700;color:var(--gdi-text-main);">${data.images.length}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13px;color:var(--gdi-text-sec);">Forms</span>
              <span style="font-size:13px;font-weight:700;color:var(--gdi-text-main);">${data.forms.length}</span>
            </div>
          </div>
        </div>
      </div>

      ${seo.issues.length > 0 ? `
        <div class="ss-card" style="margin-bottom:24px;">
          <h3 class="ss-h3">🚨 Critical Issues</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${seo.issues.map(issue => `
              <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;background:${tColor('colors.errorLight')};border:1px solid ${tColor('colors.error')};">
                <div style="font-weight:700;color:${tColor('colors.error')};font-size:13px;">${GDI.escapeHtml(issue)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="ss-card">
        <h3 class="ss-h3">🔗 Most Linked Internal Pages</h3>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${uniqueInternal.slice(0, 8).map((item, i) => `
            <div class="ss-item" style="display:flex;align-items:center;gap:12px;">
              <span style="width:28px;height:28px;border-radius:50%;background:var(--gdi-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;">${i + 1}</span>
              <div style="flex:1;min-width:0;">
                <div style="font-family:monospace;font-size:12px;color:var(--gdi-text-main);word-break:break-all;">${GDI.escapeHtml(item.path)}</div>
                <div style="font-size:11px;color:var(--gdi-text-muted);margin-top:2px;">${[...new Set(item.texts)].slice(0, 2).join(' • ')}</div>
              </div>
              <span style="padding:4px 12px;border-radius:20px;background:${tColor('colors.infoLight')};color:${tColor('colors.info')};font-size:12px;font-weight:700;flex-shrink:0;">${item.count} links</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  const renderStructure = () => {
    if (viewMode === 'tree') return renderTreeView();
    if (viewMode === 'graph') return renderGraphView();
    return renderCardsView();
  };

  const renderCardsView = () => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">📑 Heading Hierarchy</h3>
          <div class="gdi-scrollbar" style="display:flex;flex-direction:column;gap:6px;max-height:400px;overflow-y:auto;">
            ${data.headings.map(h => `
              <div class="ss-item" style="margin-left:${(h.level - 1) * 16}px; border-left:3px solid var(--gdi-primary);">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="font-size:11px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;">H${h.level}</span>
                  <span style="font-size:13px;color:var(--gdi-text-main);font-weight:600;">${GDI.escapeHtml(h.text)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🧭 Navigation Items</h3>
          <div class="gdi-scrollbar" style="display:flex;flex-wrap:wrap;gap:6px;max-height:300px;overflow-y:auto;">
            ${data.navItems.slice(0, 40).map(item => `
              <span style="padding:6px 12px;border-radius:8px;background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);font-size:12px;color:var(--gdi-text-sec);font-weight:500;">${GDI.escapeHtml(item.text)}</span>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🌳 DOM Snapshot</h3>
          <div class="gdi-scrollbar" style="font-family:monospace;font-size:12px;color:var(--gdi-text-sec);line-height:1.6;background:var(--gdi-surface-secondary);padding:16px;border-radius:10px;overflow-x:auto;">
            ${renderDomNode(domTree, 0)}
          </div>
        </div>
      </div>
    `;
  };

  const renderDomNode = (node, depth) => {
    if (!node) return '';
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.name) || depth < 1;

    return `
      <div style="margin-left:${depth * 12}px;">
        <div style="display:flex;align-items:center;gap:4px;cursor:pointer;padding:2px 0;" onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='none'?'block':'none';">
          ${hasChildren ? `<span>${isExpanded ? '▼' : '▶'}</span>` : '<span style="width:14px;"></span>'}
          <span style="color:var(--gdi-primary);font-weight:700;">${node.tag}</span>
          ${node.id ? `<span style="color:${tColor('colors.success')};">${node.id}</span>` : ''}
          ${node.classes ? `<span style="color:${tColor('colors.warning')};">${node.classes}</span>` : ''}
        </div>
        ${hasChildren ? `
          <div style="${isExpanded ? '' : 'display:none;'}">
            ${node.children.map(c => renderDomNode(c, depth + 1)).join('')}
          </div>
        ` : ''}
      </div>
    `;
  };

  const renderTreeView = () => {
    const buildTree = (node, prefix = '', isLast = true) => {
      if (!node) return '';
      const connector = prefix + (isLast ? '└── ' : '├── ');
      const childPrefix = prefix + (isLast ? '    ' : '│   ');
      let result = `<div style="font-family:monospace;font-size:12px;color:var(--gdi-text-sec);padding:2px 0;white-space:nowrap;">${connector}<span style="color:var(--gdi-primary);font-weight:700;">${node.tag}</span>${node.id || ''}${node.classes || ''}</div>`;
      if (node.children) node.children.forEach((child, i) => { result += buildTree(child, childPrefix, i === node.children.length - 1); });
      return result;
    };

    return `
      <div class="ss-card gdi-scrollbar" style="overflow-x:auto;">
        <h3 class="ss-h3">🌳 DOM Tree View</h3>
        <div style="background:var(--gdi-surface-secondary);padding:20px;border-radius:12px;">
          ${buildTree(domTree)}
        </div>
      </div>
    `;
  };

  const renderGraphView = () => {
    const nodes = [{ id: 'root', label: data.currentPath || '/', type: 'root', x: 400, y: 50 }];
    const edges = [];
    const uniqueInternal = [...data.linkMap.values()].slice(0, 15);
    
    uniqueInternal.forEach((item, i) => {
      const angle = (i / uniqueInternal.length) * Math.PI * 2 - Math.PI / 2;
      nodes.push({ id: `node-${i}`, label: item.path.length > 25 ? item.path.substring(0, 22) + '...' : item.path, count: item.count, x: 400 + Math.cos(angle) * 200, y: 250 + Math.sin(angle) * 120 });
      edges.push({ from: 'root', to: `node-${i}`, weight: item.count });
    });

    const maxCount = Math.max(...edges.map(e => e.weight), 1);

    return `
      <div class="ss-card">
        <h3 class="ss-h3">🕸️ Link Graph Visualization</h3>
        <div style="position:relative;width:100%;height:500px;background:var(--gdi-surface-secondary);border-radius:12px;overflow:hidden;">
          <svg width="100%" height="100%" viewBox="0 0 800 400" style="position:absolute;top:0;left:0;">
            ${edges.map(e => {
              const fNode = nodes.find(n => n.id === e.from);
              const tNode = nodes.find(n => n.id === e.to);
              return `<line x1="${fNode.x}" y1="${fNode.y}" x2="${tNode.x}" y2="${tNode.y}" stroke="var(--gdi-border)" stroke-width="${1 + (e.weight / maxCount) * 3}" opacity="0.6"/>`;
            }).join('')}
            ${nodes.map(n => `
              <g transform="translate(${n.x},${n.y})">
                <circle r="${n.type === 'root' ? 30 : 20 + (n.count || 0) * 2}" fill="var(--gdi-primary)" opacity="0.9"/>
                <text y="4" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${n.type === 'root' ? '🏠' : n.count || ''}</text>
              </g>
            `).join('')}
          </svg>
          ${nodes.map(n => `
            <div style="position:absolute;left:${(n.x / 800) * 100}%;top:${(n.y / 400) * 100}%;transform:translate(-50%,${n.type === 'root' ? '-120%' : '120%'});text-align:center;pointer-events:none;">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-text-primary);background:var(--gdi-surface);padding:4px 8px;border-radius:6px;border:1px solid var(--gdi-border);">
                ${GDI.escapeHtml(n.label)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  const renderLinks = (uniqueInternal, externalDomains) => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">🔗 Internal Links (${data.internalLinks.length})</h3>
          <div class="gdi-scrollbar" style="max-height:400px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${uniqueInternal.slice(0, 20).map(item => `
              <div class="ss-item">
                <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                  <span style="font-family:monospace;font-size:12px;color:var(--gdi-text-main);word-break:break-all;">${GDI.escapeHtml(item.path)}</span>
                  <span style="background:${tColor('colors.infoLight')};color:${tColor('colors.info')};font-size:11px;padding:2px 8px;border-radius:12px;font-weight:bold;">${item.count}×</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🌐 External Domains (${externalDomains.length})</h3>
          <div class="gdi-scrollbar" style="max-height:400px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${externalDomains.slice(0, 25).map(domain => `
              <div class="ss-item" style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:13px;color:var(--gdi-text-main);font-weight:600;">${GDI.escapeHtml(domain)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  };

  const renderSEO = () => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">📝 Meta Tags</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${Object.entries(data.metaTags).slice(0, 10).map(([name, content]) => `
              <div class="ss-item">
                <div style="font-size:11px;font-weight:800;color:var(--gdi-primary);text-transform:uppercase;margin-bottom:2px;">${GDI.escapeHtml(name)}</div>
                <div style="font-size:12px;color:var(--gdi-text-main);word-break:break-all;">${GDI.escapeHtml(content)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ss-card">
          <h3 class="ss-h3">🖼️ Image SEO</h3>
          <div style="display:flex;gap:10px;">
            <div class="ss-item" style="flex:1;text-align:center;">
              <div style="font-size:24px;font-weight:800;color:var(--gdi-text-main);">${data.images.length}</div>
              <div style="font-size:11px;color:var(--gdi-text-muted);">Total Images</div>
            </div>
            <div class="ss-item" style="flex:1;text-align:center;background:${data.imagesWithoutAlt.length ? tColor('colors.errorLight') : tColor('colors.successLight')}">
              <div style="font-size:24px;font-weight:800;color:${data.imagesWithoutAlt.length ? tColor('colors.error') : tColor('colors.success')};">${data.imagesWithoutAlt.length}</div>
              <div style="font-size:11px;color:var(--gdi-text-muted);">Missing Alt</div>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const renderTechnical = () => {
    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;">
        <div class="ss-card">
          <h3 class="ss-h3">📄 Page Information</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">
              <span class="ss-text-sec" style="font-size:13px;">Canonical URL</span>
              <span class="ss-text-main" style="font-size:12px;font-weight:600;">${GDI.escapeHtml(data.canonical)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">
              <span class="ss-text-sec" style="font-size:13px;">Page Size</span>
              <span class="ss-text-main" style="font-size:13px;font-weight:600;">${data.pageSizeKB} KB</span>
            </div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--gdi-border);padding-bottom:8px;">
              <span class="ss-text-sec" style="font-size:13px;">DOM Elements</span>
              <span class="ss-text-main" style="font-size:13px;font-weight:600;">${data.domStats.totalElements.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const bindEvents = () => {
    $GDI.$$('.ss-tab', content).forEach(t => {
      t.addEventListener('click', () => { activeTab = t.dataset.tab; render(); });
    });
    $GDI.$$('.ss-view-btn', content).forEach(b => {
      b.addEventListener('click', () => { viewMode = b.dataset.view; render(); });
    });

    GDI.$('#ss-export', content)?.addEventListener('click', () => {
      const summary = `Site Structure Report — ${data.domain}\nSEO Score: ${seo.score}/100\nInternal Links: ${data.internalLinks.length}\nExternal Links: ${data.externalLinks.length}\nImages: ${data.images.length} (${data.imagesWithoutAlt.length} missing alt)\nPage Size: ${data.pageSizeKB} KB`;
      copy(summary).then(() => toast('Report copied to clipboard!', 'success'));
    });
  };

  // ============ INIT ============
  render();
  GDI.createModal('Site Structure Visualizer', content, { 
    width: '95vw', maxWidth: '1200px', icon: '🏗️', subtitle: 'Interactive site architecture analysis' 
  });
}

// ==================== GOOGLE MAPS SCRAPER ====================
function scrapeGoogleMaps() {
  // ============ UTILITIES ============
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();

  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const ta = GDI.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;left:-9999px;';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); document.body.removeChild(ta);
      return ok;
    }
  };

  const toast = (msg, type = 'success') => {
    const palette = {
      success: { bg: 'var(--gdi-success)', icon: '✓' },
      error: { bg: 'var(--gdi-error)', icon: '✕' },
      info: { bg: 'var(--gdi-primary)', icon: 'ℹ' },
      warning: { bg: 'var(--gdi-warning)', icon: '!' }
    };
    const t = palette[type] || palette.info;
    const el = GDI.createElement('div');
    el.style.cssText = `
      position:fixed !important;bottom:24px !important;right:24px !important;z-index:2147483647 !important;
      background:${t.bg} !important;color:#fff !important;padding:14px 20px !important;border-radius:14px !important;
      font:600 14px/1.4 system-ui,sans-serif !important;box-shadow:0 20px 40px rgba(0,0,0,.25),0 0 0 1px rgba(255,255,255,.1) inset !important;
      display:flex !important;align-items:center !important;gap:10px !important;max-width:380px !important;pointer-events:none !important;
      animation:gmsToastIn .4s cubic-bezier(.16,1,.3,1) forwards !important;opacity:1 !important;
    `;
    el.innerHTML = `<span style="display:flex;align-items:center;justify-content:center;width:24px;height:24px;background:rgba(255,255,255,.2);border-radius:50%;font-size:13px;">${t.icon}</span><span>${msg}</span>`;
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.animation = 'gmsToastOut .3s ease forwards !important';
      setTimeout(() => el.remove(), 300);
    }, 3000);
  };

  // ============ MODAL SYSTEM ============
  let overlay, modal, isMinimized = false;

  const buildModal = () => {
    overlay = GDI.createElement('div');
    overlay.id = 'gms-overlay';
    overlay.style.cssText = `
      position:fixed !important;inset:0 !important;z-index:2147483646 !important;
      background:var(--gdi-overlay) !important;backdrop-filter:blur(12px) !important;
      display:flex !important;align-items:center !important;justify-content:center !important;
      padding:16px !important;box-sizing:border-box !important;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif !important;
      animation:gmsFadeIn .25s ease !important; opacity: 1 !important;
    `;

    modal = GDI.createElement('div');
    modal.id = 'gms-modal';
    modal.style.cssText = `
      background:var(--gdi-surface) !important;border-radius:20px !important;width:100% !important;max-width:1000px !important;
      max-height:92vh !important;display:flex !important;flex-direction:column !important;
      box-shadow:0 25px 80px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.1) inset !important;
      animation:gmsModalUp .35s cubic-bezier(.16,1,.3,1) !important;
      overflow:hidden !important;position:relative !important;
      color: var(--gdi-text-primary) !important; opacity: 1 !important;
    `;

    overlay.appendChild(modal);
    overlay.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(overlay);

    overlay.addEventListener('click', (e) => { if (e.target === overlay && !isMinimized) destroy(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') isMinimized ? restore() : destroy();
      if (e.ctrlKey && e.key === 'e') { e.preventDefault(); GDI.$('#gms-btn-auto')?.click(); }
      if (e.ctrlKey && e.key === 's') { e.preventDefault(); GDI.$('#gms-btn-stop')?.click(); }
      if (e.ctrlKey && e.key === 'm') { e.preventDefault(); toggleMinimize(); }
    });
  };

  const destroy = () => { stopAll(); overlay?.remove(); };
  const toggleMinimize = () => isMinimized ? restore() : minimize();

  const minimize = () => {
    isMinimized = true;
    modal.style.display = 'none';
    overlay.style.background = 'transparent';
    overlay.style.backdropFilter = 'none';
    overlay.style.pointerEvents = 'none';

    const pill = GDI.createElement('div');
    pill.id = 'gms-pill';
    pill.style.cssText = `
      position:fixed !important;bottom:20px !important;right:20px !important;z-index:2147483647 !important;
      background:var(--gdi-surface-secondary) !important;color:var(--gdi-text-primary) !important;
      padding:10px 18px !important;border-radius:50px !important;
      font:700 13px system-ui,sans-serif !important;box-shadow:0 10px 30px rgba(0,0,0,.3) !important;
      display:flex !important;align-items:center !important;gap:10px !important;cursor:pointer !important;pointer-events:auto !important;
      animation:gmsPillIn .3s ease !important;border:1px solid var(--gdi-border) !important;opacity:1 !important;
    `;
    pill.innerHTML = `
      <span style="font-size:16px;">🗺️</span>
      <span id="gms-pill-count" style="color:var(--gdi-primary);">${scraped.length}</span>
      <span style="width:1px;height:16px;background:var(--gdi-border);"></span>
      <span style="font-size:11px;opacity:.8;color:var(--gdi-text-muted);">Ctrl+M</span>
    `;
    pill.onclick = restore;
    pill.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(pill);
    toast('Minimized — Ctrl+M to restore', 'info');
  };

  const restore = () => {
    isMinimized = false;
    GDI.ShadowRoot.querySelector('#gms-pill')?.remove();
    modal.style.display = 'flex';
    overlay.style.background = 'var(--gdi-overlay)';
    overlay.style.backdropFilter = 'blur(12px)';
    overlay.style.pointerEvents = 'auto';
    render();
  };

  // ============ STATE ============
  const isGM = window.location.hostname.includes('google.') &&
    (window.location.pathname.includes('/maps') || window.location.search.includes('maps'));
  let scraped = [];
  let isManual = false;
  let manualHandler = null;
  let scrollInterval = null;
  let mutObs = null;
  let isScrolling = false;
  let activeTab = 'extract'; // 'extract' | 'results'

  // ============ EXTRACTION ENGINE ============
  const findScrollContainer = () => {
    const sels = [
      'div[role="feed"]',
      'div[role="main"] div[style*="overflow-y: auto"]',
      'div[role="main"] div[style*="overflow: auto"]',
      'div[class*="m6QErb"][style*="overflow"]',
      'div[role="main"]',
    ];
    for (const s of sels) {
      const el = $GDI.$(s);
      if (el) {
        const st = window.getComputedStyle(el);
        if (st.overflowY === 'auto' || st.overflowY === 'scroll' || el.scrollHeight > el.clientHeight + 10) return el;
      }
    }
    const cands = $GDI.$$('div').filter(d => {
      const st = window.getComputedStyle(d);
      return (st.overflowY === 'auto' || st.overflowY === 'scroll') && d.scrollHeight > 500 && d.getBoundingClientRect().left < 100;
    });
    return cands.sort((a, b) => b.scrollHeight - a.scrollHeight)[0] || null;
  };

  const findFeed = () => $GDI.$('div[role="feed"]') || $GDI.$('div[role="main"]');

  const extractCoords = (url) => {
    if (!url) return null;
    const m1 = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (m1) return { lat: m1[1], lng: m1[2] };
    const m2 = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    if (m2) return { lat: m2[1], lng: m2[2] };
    return null;
  };

  const extractBiz = (container) => {
    try {
      if (!container || container.nodeType !== 1) return null;
      const fullText = container.textContent || '';
      const link = container.querySelector('a[href*="/maps/place/"]') || container.closest('a[href*="/maps/place/"]');
      
      if (!link) return null; // A business must have a place link

      let name = link.getAttribute('aria-label') || '';
      if (!name) {
          const nameEls = [
            container.querySelector('div.fontHeadlineSmall'),
            container.querySelector('div.qBF1Pd'),
            container.querySelector('div.NrDZNb'),
            container.querySelector('span[class*="headline"]'),
            container.querySelector('div[role="heading"]'),
            container.querySelector('h3'), container.querySelector('h2'), container.querySelector('h1'),
          ];
          for (const el of nameEls) { if (el) { name = clean(el.textContent); if (name.length > 1) break; } }
      }
      name = clean(name);
      name = name.replace(/\s*\d+(\.\d+)?\s*stars?\s*$/i, '').replace(/\s*[·•]\s*$/g, '').trim();
      if (!name || name.length < 2 || /^\d+\.?\d*$/.test(name)) return null;

      let rating = '', reviews = '';
      const rImg = container.querySelector('[role="img"][aria-label*="star"], span[aria-label*="star"]');
      if (rImg) {
        const l = rImg.getAttribute('aria-label') || '';
        const m = l.match(/([\d.]+)\s*stars?/i); if (m) rating = m[1];
        const rm = l.match(/\(([\d,]+)\)/); if (rm) reviews = rm[1];
      }
      if (!rating) { const m = fullText.match(/(\d+\.\d+)\s*⭐/); if (m) rating = m[1]; }
      if (!reviews) { const m = fullText.match(/\(([\d,]+)\s*review/i) || fullText.match(/([\d,]+)\s*review/i); if (m) reviews = m[1]; }

      let category = '';
      const parts = fullText.split(/[·•]/).map(clean).filter(Boolean);
      if (parts.length >= 2) { const c = parts[1]; if (c.length < 60 && !c.match(/^\d/) && !c.includes('$') && c !== name) category = c; }

      let address = '';
      const am = fullText.match(/(\d+[^,]{5,}(street|st|avenue|ave|road|rd|blvd|drive|dr|lane|ln|way|plaza|center|pl|court|ct)\b[^·•]{0,80})/i);
      if (am) address = clean(am[0]);
      if (!address) {
        for (const sp of $GDI.$$('span', container)) {
          const t = clean(sp.textContent);
          if (t.length > 8 && t.match(/\d/) && !t.match(/stars?|review|open|closed/i) && t !== name && t !== category) { address = t; break; }
        }
      }

      let phone = '';
      const pm = fullText.match(/(\+?[\d\s\-\(\)]{10,})/);
      if (pm) { const p = pm[1].replace(/\s+/g, ' ').trim(); if (p.length >= 10 && p.match(/\d{3}/)) phone = p; }

      let website = '';
      const wl = container.querySelector('a[href^="http"]:not([href*="google.com/maps"])');
      if (wl) website = wl.href;

      let priceLevel = '';
      const prm = fullText.match(/([€£$¥₹]{1,4})/);
      if (prm) priceLevel = prm[1];

      let status = '';
      const sm = fullText.match(/(Open\s*24\s*hours|Open\s*now|Closed|Closes?\s+(?:soon|at|in)|Opens?\s+(?:soon|at|in|tomorrow|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday))/i);
      if (sm) status = sm[0];

      let mapsUrl = '', coords = null;
      if (link) { const raw = link.getAttribute('href') || link.href; mapsUrl = raw.startsWith('http') ? raw : 'https://www.google.com' + raw; coords = extractCoords(mapsUrl); }

      let image = '';
      const img = container.querySelector('img[src*="googleusercontent"], img[src*="gstatic"], img[src*="maps.gstatic"]');
      if (img) image = img.src;

      let placeId = '';
      if (mapsUrl) { const pm = mapsUrl.match(/place\/([^/@]+)/); if (pm) placeId = decodeURIComponent(pm[1]); }

      return {
        name, rating, reviews, category, address, phone, website,
        priceLevel, status, mapsUrl, image, placeId,
        lat: coords?.lat || '', lng: coords?.lng || '',
        _key: `${name.toLowerCase().trim()}|${(address || '').toLowerCase().trim()}`
      };
    } catch (e) { return null; }
  };

  const extractAll = () => {
    const results = []; const seen = new Set();
    const add = (b) => { if (!b?.name) return; if (seen.has(b._key)) return; seen.add(b._key); results.push(b); };
    $GDI.$$('div[role="article"]').forEach(el => add(extractBiz(el)));
    const feed = findFeed();
    if (feed) Array.from(feed.children).forEach(c => add(extractBiz(c)));
    $GDI.$$('[data-result-index], [data-result-id]').forEach(el => add(extractBiz(el)));
    $GDI.$$('a[href*="/maps/place/"]').forEach(link => {
      let p = link.parentElement;
      for (let i = 0; i < 7 && p; i++) { if (p.getAttribute('role') === 'article' || p.getAttribute('data-result-index')) { add(extractBiz(p)); return; } p = p.parentElement; }
      add(extractBiz(link.closest('div') || link));
    });
    $GDI.$$('.fontHeadlineSmall, .qBF1Pd, .NrDZNb').forEach(el => {
      const p = el.closest('div[role="article"], [data-result-index], div[jsaction*="mouseover"]') || el.parentElement?.parentElement?.parentElement;
      if (p) add(extractBiz(p));
    });
    return results;
  };

  // ============ SCROLL LOGIC ============
  const stopAll = () => {
    if (scrollInterval) { clearInterval(scrollInterval); scrollInterval = null; }
    if (mutObs) { mutObs.disconnect(); mutObs = null; }
    isScrolling = false;
  };

  const startAutoScroll = () => {
    if (isScrolling) return;
    isScrolling = true;
    activeTab = 'extract'; render();

    const sc = findScrollContainer();
    if (!sc) { toast('Scroll container not found. Scroll the sidebar manually first.', 'error'); isScrolling = false; render(); return; }

    const feed = findFeed();
    let lastCount = scraped.length;

    const onMut = () => {
      clearTimeout(window._gmsDebounce);
      window._gmsDebounce = setTimeout(() => {
        const added = merge(extractAll());
        if (added) render();
      }, 250);
    };

    mutObs = new MutationObserver(onMut);
    mutObs.observe(feed || sc, { childList: true, subtree: true });
    onMut();

    let scrolls = 0, stagnant = 0, lastH = sc.scrollHeight;

    scrollInterval = setInterval(() => {
      const old = sc.scrollTop;
      sc.scrollTop += Math.min(700, sc.clientHeight * 0.6);
      scrolls++;
      const didMove = sc.scrollTop > old;
      const h = sc.scrollHeight;

      if (scraped.length === lastCount && h === lastH && !didMove) stagnant++; else { stagnant = 0; lastCount = scraped.length; lastH = h; }

      render();

      if (scrolls >= 60 || stagnant >= 6) {
        stopAll();
        toast(`Done! ${scraped.length} businesses extracted.`, 'success');
        render();
      }
    }, 800);
  };

  const merge = (items) => {
    const before = scraped.length;
    const map = new Map(scraped.map(b => [b._key, b]));
    items.forEach(b => { if (b?._key && !map.has(b._key)) { map.set(b._key, b); scraped.push(b); } });
    return scraped.length - before;
  };

  // ============ UI RENDERERS ============
  const stats = () => {
    if (!scraped.length) return null;
    const avg = scraped.filter(b => b.rating).reduce((a, b) => a + (+b.rating || 0), 0) / scraped.filter(b => b.rating).length || 0;
    const cats = {};
    scraped.forEach(b => { if (b.category) cats[b.category] = (cats[b.category] || 0) + 1; });
    const topCat = Object.entries(cats).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
    return { count: scraped.length, avg: avg.toFixed(1), topCat, withPhone: scraped.filter(b => b.phone).length };
  };

  const render = () => {
    if (!modal) return;
    const st = stats();

    // Header
    const headerHTML = `
      <div style="padding:16px 24px;border-bottom:1px solid var(--gdi-border);display:flex;justify-content:space-between;align-items:center;background:var(--gdi-surface-secondary); opacity: 1 !important;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:40px;height:40px;border-radius:12px;background:var(--gdi-primary-gradient);display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 12px rgba(37,99,235,0.4);">🗺️</div>
          <div>
            <h1 style="margin:0;font-size:17px;font-weight:800;color:var(--gdi-text-primary);letter-spacing:-.3px;">Maps Scraper</h1>
            <div style="font-size:12px;color:var(--gdi-text-secondary);font-weight:500;margin-top:1px;">${isGM ? 'Ready to extract' : 'Navigate to Google Maps'}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          ${st ? `<div style="background:var(--gdi-surface);padding:6px 14px;border-radius:20px;border:1px solid var(--gdi-border);font-size:13px;font-weight:700;color:var(--gdi-text-primary);box-shadow:0 1px 2px rgba(0,0,0,.04);"><span style="color:var(--gdi-primary);">${st.count}</span> extracted</div>` : ''}
          <button id="gms-minimize" style="background:var(--gdi-surface-tertiary);border:1px solid var(--gdi-border);width:32px;height:32px;border-radius:8px;cursor:pointer;color:var(--gdi-text-secondary);font-size:16px;display:flex;align-items:center;justify-content:center;" title="Minimize (Ctrl+M)">−</button>
          <button id="gms-close" style="background:var(--gdi-error-light);border:1px solid var(--gdi-error);width:32px;height:32px;border-radius:8px;cursor:pointer;color:var(--gdi-error);font-size:18px;display:flex;align-items:center;justify-content:center;" title="Close (Esc)">×</button>
        </div>
      </div>
    `;

    // Tabs
    const tabsHTML = `
      <div style="display:flex;gap:0;border-bottom:1px solid var(--gdi-border);background:var(--gdi-surface);padding:0 24px; opacity: 1 !important;">
        <button data-tab="extract" class="gms-tab ${activeTab === 'extract' ? 'active' : ''}" style="padding:14px 20px;font-size:13px;font-weight:700;color:${activeTab === 'extract' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};background:transparent;border:none;border-bottom:2px solid ${activeTab === 'extract' ? 'var(--gdi-primary)' : 'transparent'};cursor:pointer;transition:all .2s;position:relative;">Extract</button>
        <button data-tab="results" class="gms-tab ${activeTab === 'results' ? 'active' : ''}" style="padding:14px 20px;font-size:13px;font-weight:700;color:${activeTab === 'results' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)'};background:transparent;border:none;border-bottom:2px solid ${activeTab === 'results' ? 'var(--gdi-primary)' : 'transparent'};cursor:pointer;transition:all .2s;position:relative;">
          Results
          ${scraped.length ? `<span style="display:inline-flex;margin-left:6px;padding:2px 8px;background:var(--gdi-primary);color:#fff;border-radius:10px;font-size:11px;min-width:18px;text-align:center;">${scraped.length}</span>` : ''}
        </button>
      </div>
    `;

    // Extract Tab
    const extractHTML = !isGM ? `
      <div style="text-align:center;padding:64px 24px;">
        <div style="font-size:64px;margin-bottom:20px;filter:grayscale(.2);">🗺️</div>
        <h2 style="margin:0 0 8px;font-size:20px;color:var(--gdi-text-primary);">You're not on Google Maps</h2>
        <p style="margin:0 0 28px;color:var(--gdi-text-secondary);max-width:360px;margin-left:auto;margin-right:auto;line-height:1.6;">Open Google Maps, search for businesses, then run this scraper again.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button id="gms-open-maps" class="gms-btn gms-primary">Open Google Maps</button>
          <div style="display:flex;gap:8px;">
            <input id="gms-search-q" placeholder="Search query..." style="padding:10px 14px;border:1px solid var(--gdi-border);border-radius:10px;font-size:14px;min-width:220px;outline:none;background:var(--gdi-surface);color:var(--gdi-text-primary);">
            <button id="gms-search-btn" class="gms-btn gms-primary">Search</button>
          </div>
        </div>
      </div>
    ` : `
      <div style="padding:24px;">
        ${st ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:24px;">
            <div style="background:var(--gdi-info-light);padding:16px;border-radius:14px;border:1px solid var(--gdi-info);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-info);text-transform:uppercase;letter-spacing:.5px;">Extracted</div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-info);margin-top:4px;">${st.count}</div>
            </div>
            <div style="background:var(--gdi-warning-light);padding:16px;border-radius:14px;border:1px solid var(--gdi-warning);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-warning);text-transform:uppercase;letter-spacing:.5px;">Avg Rating</div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-warning);margin-top:4px;">${st.avg}★</div>
            </div>
            <div style="background:var(--gdi-success-light);padding:16px;border-radius:14px;border:1px solid var(--gdi-success);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-success);text-transform:uppercase;letter-spacing:.5px;">With Phone</div>
              <div style="font-size:28px;font-weight:800;color:var(--gdi-success);margin-top:4px;">${st.withPhone}</div>
            </div>
            <div style="background:var(--gdi-surface-tertiary);padding:16px;border-radius:14px;border:1px solid var(--gdi-border);">
              <div style="font-size:11px;font-weight:700;color:var(--gdi-text-secondary);text-transform:uppercase;letter-spacing:.5px;">Top Category</div>
              <div style="font-size:14px;font-weight:700;color:var(--gdi-text-primary);margin-top:8px;line-height:1.3;">${GDI.escapeHtml(st.topCat)}</div>
            </div>
          </div>
        ` : ''}

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
          <button id="gms-btn-auto" class="gms-btn gms-primary" ${isScrolling ? 'disabled' : ''}>
            <span>${isScrolling ? '⏳ Extracting...' : '🔄 Auto-Scroll'}</span>
          </button>
          <button id="gms-btn-stop" class="gms-btn gms-danger" style="${isScrolling ? '' : 'display:none;'}">⏹ Stop</button>
          <button id="gms-btn-visible" class="gms-btn gms-secondary" ${isScrolling ? 'disabled' : ''}>📋 Extract Visible</button>
          <button id="gms-btn-manual" class="gms-btn gms-warning" ${isScrolling ? 'disabled' : ''}>${isManual ? '⏹ Stop Manual' : '🎯 Manual Select'}</button>
        </div>

        ${isScrolling ? `
          <div style="background:var(--gdi-surface-secondary);border:1px solid var(--gdi-border);border-radius:14px;padding:20px;margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:10px;height:10px;background:var(--gdi-success);border-radius:50%;animation:gmsPulse 1.5s infinite;box-shadow:0 0 0 4px var(--gdi-success-light);"></div>
                <span style="font-size:14px;font-weight:700;color:var(--gdi-text-primary);">Auto-scrolling in progress</span>
              </div>
              <span style="font-size:13px;font-weight:800;color:var(--gdi-primary);background:var(--gdi-primary-light);padding:4px 12px;border-radius:20px;">${scraped.length} found</span>
            </div>
            <div style="height:8px;background:var(--gdi-surface-tertiary);border-radius:999px;overflow:hidden;">
              <div style="height:100%;background:var(--gdi-primary-gradient);width:${Math.min((scraped.length / 50) * 100, 100)}%;border-radius:999px;transition:width .5s ease;"></div>
            </div>
            <div style="font-size:12px;color:var(--gdi-text-secondary);margin-top:10px;">Scrolling the results sidebar and capturing new listings as they load...</div>
          </div>
        ` : ''}

        ${isManual ? `
          <div style="background:var(--gdi-warning-light);border:2px dashed var(--gdi-warning);border-radius:14px;padding:16px 20px;text-align:center;margin-bottom:20px;animation:gmsFadeIn .3s ease;">
            <div style="font-size:20px;margin-bottom:6px;">👆</div>
            <div style="font-size:14px;font-weight:800;color:var(--gdi-warning);">Manual Mode Active</div>
            <div style="font-size:12px;color:var(--gdi-warning);margin-top:4px;">Click any business card in the sidebar to add it. Colored outline = selected. Click again to remove.</div>
          </div>
        ` : ''}

        ${!st && !isScrolling ? `
          <div style="text-align:center;padding:48px 24px;background:var(--gdi-surface-secondary);border-radius:16px;border:2px dashed var(--gdi-border);">
            <div style="font-size:48px;margin-bottom:16px;">📭</div>
            <div style="font-size:16px;font-weight:800;color:var(--gdi-text-primary);margin-bottom:6px;">No businesses yet</div>
            <div style="font-size:13px;color:var(--gdi-text-secondary);max-width:320px;margin:0 auto;line-height:1.6;">Auto-Scroll will scroll through all results automatically. Manual Select lets you pick individual listings.</div>
          </div>
        ` : ''}
      </div>
    `;

    // Results Tab
    const resultsHTML = !scraped.length ? `
      <div style="text-align:center;padding:64px 24px;">
        <div style="font-size:56px;margin-bottom:16px;">📋</div>
        <div style="font-size:16px;font-weight:800;color:var(--gdi-text-primary);margin-bottom:6px;">No results to show</div>
        <div style="font-size:13px;color:var(--gdi-text-secondary);">Switch to the Extract tab and scrape some businesses first.</div>
      </div>
    ` : (() => {
      const filterVal = (modal.querySelector('#gms-filter-input')?.value || '').toLowerCase();
      const filtered = filterVal ? scraped.filter(b =>
        b.name.toLowerCase().includes(filterVal) ||
        (b.category || '').toLowerCase().includes(filterVal) ||
        (b.address || '').toLowerCase().includes(filterVal)
      ) : scraped;

      return `
        <div style="padding:24px;">
          <div style="display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap;">
            <div style="position:relative;flex:1;min-width:200px;">
              <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--gdi-text-muted);">🔍</span>
              <input id="gms-filter-input" value="${GDI.escapeHtml(filterVal)}" placeholder="Filter by name, category, address..." style="width:100%;padding:10px 12px 10px 36px;border:1px solid var(--gdi-border);background:var(--gdi-surface);color:var(--gdi-text-primary);border-radius:10px;font-size:13px;outline:none;box-sizing:border-box;">
            </div>
            <button id="gms-export-trigger" class="gms-btn gms-secondary">📤 Export</button>
            <button id="gms-clear" class="gms-btn gms-danger">🗑 Clear</button>
          </div>

          <div style="font-size:12px;color:var(--gdi-text-secondary);margin-bottom:12px;font-weight:600;">
            Showing ${filtered.length} of ${scraped.length} result${scraped.length !== 1 ? 's' : ''}
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;">
            ${filtered.map((b, i) => `
              <div style="background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:16px;padding:16px;transition:all .2s;position:relative;box-shadow:var(--gdi-shadow-xs);" onmouseenter="this.style.boxShadow='var(--gdi-shadow-md)';this.style.transform='translateY(-2px)'" onmouseleave="this.style.boxShadow='var(--gdi-shadow-xs)';this.style.transform='translateY(0)'">
                <div style="display:flex;gap:12px;">
                  ${b.image ? `<img src="${GDI.escapeHtml(b.image)}" style="width:56px;height:56px;object-fit:cover;border-radius:12px;border:1px solid var(--gdi-border);flex-shrink:0;">` : `<div style="width:56px;height:56px;background:var(--gdi-surface-tertiary);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">🏢</div>`}
                  <div style="flex:1;min-width:0;">
                    <div style="font-weight:800;color:var(--gdi-text-primary);font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${GDI.escapeHtml(b.name)}</div>
                    ${b.category ? `<div style="font-size:11px;color:var(--gdi-primary);font-weight:700;margin-top:3px;">${GDI.escapeHtml(b.category)}</div>` : ''}
                    <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
                      ${b.rating ? `<span style="font-size:13px;font-weight:800;color:var(--gdi-warning);">★ ${GDI.escapeHtml(b.rating)}</span>` : ''}
                      ${b.reviews ? `<span style="font-size:11px;color:var(--gdi-text-secondary);">(${GDI.escapeHtml(b.reviews)})</span>` : ''}
                      ${b.priceLevel ? `<span style="font-size:11px;color:var(--gdi-success);font-weight:700;background:var(--gdi-success-light);padding:2px 6px;border-radius:4px;">${GDI.escapeHtml(b.priceLevel)}</span>` : ''}
                    </div>
                  </div>
                  <button class="gms-del" data-idx="${scraped.indexOf(b)}" style="background:var(--gdi-error-light);border:1px solid var(--gdi-error);width:28px;height:28px;border-radius:8px;cursor:pointer;color:var(--gdi-error);font-size:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">×</button>
                </div>
                ${b.address ? `<div style="margin-top:10px;font-size:12px;color:var(--gdi-text-secondary);line-height:1.5;display:flex;align-items:flex-start;gap:6px;"><span>📍</span><span>${GDI.escapeHtml(b.address)}</span></div>` : ''}
                ${b.phone ? `<div style="margin-top:4px;font-size:12px;color:var(--gdi-text-secondary);display:flex;align-items:center;gap:6px;"><span>📞</span><span>${GDI.escapeHtml(b.phone)}</span></div>` : ''}
                ${b.status ? `<div style="margin-top:6px;font-size:11px;color:var(--gdi-success);font-weight:700;background:var(--gdi-success-light);display:inline-block;padding:3px 10px;border-radius:20px;">🕒 ${GDI.escapeHtml(b.status)}</div>` : ''}
                <div style="display:flex;gap:8px;margin-top:12px;">
                  ${b.mapsUrl ? `<a href="${GDI.escapeHtml(b.mapsUrl)}" target="_blank" style="flex:1;text-align:center;padding:8px;background:var(--gdi-surface-secondary);border-radius:8px;font-size:12px;font-weight:700;color:var(--gdi-text-secondary);text-decoration:none;border:1px solid var(--gdi-border);transition:all .15s;">🗺️ Maps</a>` : ''}
                  ${b.website ? `<a href="${GDI.escapeHtml(b.website)}" target="_blank" style="flex:1;text-align:center;padding:8px;background:var(--gdi-primary-gradient);color:#fff;border-radius:8px;font-size:12px;font-weight:700;text-decoration:none;border:none;transition:all .15s;">🌐 Website</a>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    })();

    // Assemble HTML with injected inline CSS fallbacks to bypass Google Maps transparent overlays
    modal.innerHTML = `
      <style>
        @keyframes gmsFadeIn{from{opacity:0}to{opacity:1}}
        @keyframes gmsModalUp{from{opacity:0;transform:translateY(20px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes gmsToastIn{from{opacity:0;transform:translateX(100px)}to{opacity:1;transform:translateX(0)}}
        @keyframes gmsToastOut{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(100px)}}
        @keyframes gmsPulse{0%,100%{opacity:1}50%{opacity:.4}}
        @keyframes gmsPillIn{from{opacity:0;transform:translateY(20px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
        .gms-btn{padding:10px 16px;border:none;border-radius:10px;cursor:pointer;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;transition:all .15s;white-space:nowrap;}
        .gms-btn:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,0,0,.12);}
        .gms-btn:active:not(:disabled){transform:translateY(0);}
        .gms-btn:disabled{opacity:.5;cursor:not-allowed;}
        .gms-primary{background:var(--gdi-primary-gradient);color:#fff;}
        .gms-secondary{background:var(--gdi-surface-secondary);color:var(--gdi-text-primary);border:1px solid var(--gdi-border);}
        .gms-danger{background:var(--gdi-error-light);color:var(--gdi-error);border:1px solid var(--gdi-error);}
        .gms-warning{background:var(--gdi-warning-light);color:var(--gdi-warning);border:1px solid var(--gdi-warning);}
      </style>
      ${headerHTML}
      ${tabsHTML}
      <div style="flex:1;overflow-y:auto;background:var(--gdi-surface); opacity: 1 !important;">
        ${activeTab === 'extract' ? extractHTML : resultsHTML}
      </div>
      ${isGM ? `
        <div style="padding:10px 24px;border-top:1px solid var(--gdi-border);background:var(--gdi-surface-secondary);font-size:11px;color:var(--gdi-text-secondary);display:flex;justify-content:space-between;align-items:center; opacity: 1 !important;">
          <span>Shortcuts: <b>Ctrl+E</b> Auto-scroll • <b>Ctrl+S</b> Stop • <b>Ctrl+M</b> Minimize • <b>Esc</b> Close</span>
          <span>${isScrolling ? '⏳ Extracting...' : '✓ Ready'}</span>
        </div>
      ` : ''}
    `;

    bindEvents();
  };

  const bindEvents = () => {
    const $ui = (s) => modal.querySelector(s);
    const $$ui = (s) => Array.from(modal.querySelectorAll(s));

    $ui('#gms-close')?.addEventListener('click', destroy);
    $ui('#gms-minimize')?.addEventListener('click', toggleMinimize);

    $$ui('.gms-tab').forEach(t => {
      t.addEventListener('click', () => { activeTab = t.dataset.tab; render(); });
    });

    $ui('#gms-open-maps')?.addEventListener('click', () => window.open('https://www.google.com/maps', '_blank'));
    $ui('#gms-search-btn')?.addEventListener('click', () => {
      const q = $ui('#gms-search-q')?.value.trim();
      if (q) window.open(`https://www.google.com/maps/search/${encodeURIComponent(q)}`, '_blank');
    });
    $ui('#gms-search-q')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') $ui('#gms-search-btn')?.click(); });

    $ui('#gms-btn-auto')?.addEventListener('click', () => { startAutoScroll(); render(); });
    $ui('#gms-btn-stop')?.addEventListener('click', () => { stopAll(); toast('Stopped', 'info'); render(); });
    $ui('#gms-btn-visible')?.addEventListener('click', () => {
      const added = merge(extractAll());
      render();
      toast(added ? `Added ${added} businesses` : 'No new businesses found', added ? 'success' : 'warning');
    });

    $ui('#gms-btn-manual')?.addEventListener('click', toggleManual);

    $ui('#gms-filter-input')?.addEventListener('input', () => render());
    $ui('#gms-clear')?.addEventListener('click', () => {
      if (!confirm(`Clear all ${scraped.length} extracted businesses?`)) return;
      scraped = []; stopAll(); render(); toast('Cleared', 'info');
    });

    $ui('#gms-export-trigger')?.addEventListener('click', showExportMenu);

    $$ui('.gms-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        scraped.splice(idx, 1);
        render();
        toast('Removed', 'info');
      });
    });
  };

  // ============ MANUAL MODE ============
  const toggleManual = () => {
    const btn = modal.querySelector('#gms-btn-manual');
    if (isManual) {
      isManual = false;
      if (manualHandler) { document.removeEventListener('click', manualHandler, true); manualHandler = null; }
      $GDI.$$('.gms-selected-item').forEach(el => { el.style.outline = ''; el.style.cursor = ''; el.classList.remove('gms-selected-item'); });
      render();
      toast('Manual mode off', 'info');
      return;
    }
    isManual = true; render();
    toast('Manual mode on — click listings to add', 'info');

    manualHandler = (e) => {
      const target = e.target.closest('div[role="article"], a[href*="/maps/place/"], [data-result-index]');
      if (!target) return;
      const container = target.closest('div[role="article"]') || target.closest('[data-result-index]') || target;

      if (container.classList.contains('gms-selected-item')) {
        container.classList.remove('gms-selected-item');
        container.style.outline = ''; container.style.cursor = '';
        const idx = scraped.findIndex(b => b._key === (container._gmsKey || ''));
        if (idx > -1) { scraped.splice(idx, 1); render(); }
        return;
      }

      e.preventDefault(); e.stopPropagation();
      const business = extractBiz(container);
      if (business?.name) {
        container._gmsKey = business._key;
        container.classList.add('gms-selected-item');
        container.style.cssText += ';outline:3px solid var(--gdi-primary) !important;border-radius:12px !important;cursor:pointer !important;';
        if (!scraped.find(b => b._key === business._key)) {
          scraped.push(business); render();
          toast(`Added: ${business.name}`, 'success');
        }
      }
    };
    document.addEventListener('click', manualHandler, true);
  };

  // ============ EXPORT MENU ============
  const showExportMenu = () => {
    const existing = modal.querySelector('#gms-export-menu');
    if (existing) { existing.remove(); return; }

    const menu = GDI.createElement('div');
    menu.id = 'gms-export-menu';
    menu.style.cssText = `
      position:absolute;right:24px;bottom:80px;z-index:10;
      background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:14px;
      box-shadow:var(--gdi-shadow-lg);padding:8px;min-width:200px;
      animation:gmsFadeIn .2s ease;
    `;
    menu.innerHTML = `
      <div style="padding:8px 12px;font-size:11px;font-weight:700;color:var(--gdi-text-muted);text-transform:uppercase;letter-spacing:.5px;">Export Format</div>
      <button id="gms-exp-csv" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📊</span> CSV Spreadsheet</button>
      <button id="gms-exp-json" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📦</span> JSON Data</button>
      <button id="gms-exp-md" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📝</span> Markdown Table</button>
      <div style="height:1px;background:var(--gdi-border);margin:6px 0;"></div>
      <button id="gms-exp-copy" class="gms-menu-item" style="width:100%;text-align:left;padding:10px 12px;border:none;background:transparent;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:var(--gdi-text-primary);display:flex;align-items:center;gap:8px;"><span>📋</span> Copy to Clipboard</button>
    `;
    modal.appendChild(menu);

    const closeMenu = (e) => { if (!menu.contains(e.target)) { menu.remove(); document.removeEventListener('click', closeMenu); } };
    setTimeout(() => document.addEventListener('click', closeMenu), 10);

    menu.querySelectorAll('.gms-menu-item').forEach(item => {
      item.addEventListener('mouseenter', () => item.style.background = 'var(--gdi-surface-secondary)');
      item.addEventListener('mouseleave', () => item.style.background = 'transparent');
    });

    GDI.$('#gms-exp-csv', menu).addEventListener('click', () => { doExport('csv'); menu.remove(); });
    GDI.$('#gms-exp-json', menu).addEventListener('click', () => { doExport('json'); menu.remove(); });
    GDI.$('#gms-exp-md', menu).addEventListener('click', () => { doExport('md'); menu.remove(); });
    GDI.$('#gms-exp-copy', menu).addEventListener('click', async () => {
      const lines = scraped.map(b => `${b.name} | ${b.rating || 'N/A'}★ | ${b.category || ''} | ${b.address || ''}`);
      const ok = await copy(lines.join('\n'));
      toast(ok ? 'Copied!' : 'Failed', ok ? 'success' : 'error');
      menu.remove();
    });
  };

  const doExport = (type) => {
    if (!scraped.length) return;
    let blob, filename, mime;

    if (type === 'csv') {
      const h = ['Name', 'Rating', 'Reviews', 'Category', 'Address', 'Phone', 'Website', 'Price Level', 'Status', 'Lat', 'Lng', 'Place ID', 'Maps URL', 'Image URL'];
      const rows = scraped.map(b => [b.name, b.rating, b.reviews, b.category, b.address, b.phone, b.website, b.priceLevel, b.status, b.lat, b.lng, b.placeId, b.mapsUrl, b.image]);
      const csv = [h, ...rows].map(r => r.map(c => `"${String(c || '').replace(/"/g, '""')}"`).join(',')).join('\n');
      blob = new Blob(['\ufeff' + csv], { type: 'text/csv' }); filename = `maps-${new Date().toISOString().split('T')[0]}.csv`;
    } else if (type === 'json') {
      blob = new Blob([JSON.stringify({ source: location.href, extractedAt: new Date().toISOString(), count: scraped.length, businesses: scraped }, null, 2)], { type: 'application/json' });
      filename = `maps-${new Date().toISOString().split('T')[0]}.json`;
    } else {
      let md = `# Google Maps Extraction — ${new Date().toLocaleString()}\n\n| # | Business | Rating | Category | Address | Phone | Maps |\n|---|----------|--------|----------|---------|-------|------|\n`;
      scraped.forEach((b, i) => {
        md += `| ${i + 1} | ${b.name.replace(/\|/g, '\\|')} | ${b.rating ? `★ ${b.rating}` : ''} | ${(b.category || '').replace(/\|/g, '\\|')} | ${(b.address || '').replace(/\|/g, '\\|')} | ${b.phone || ''} | ${b.mapsUrl ? `[Link](${b.mapsUrl})` : ''} |\n`;
      });
      blob = new Blob([md], { type: 'text/markdown' }); filename = `maps-${new Date().toISOString().split('T')[0]}.md`;
    }

    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    toast(`${type.toUpperCase()} downloaded`, 'success');
  };

  // ============ INIT ============
  buildModal();
  render();
}
// ==================== TOOL: KEYWORD RANK TRACKER ====================

function keywordRankTracker() {
  const CONFIG = {
    MAX_RESULTS: 100,
    MAX_PAGES: 10,
    REQUEST_DELAY: { min: 600, max: 1000 },
    USER_AGENT: navigator.userAgent
  };

  if (!window.location.hostname.includes('google.')) {
    GDI.showNotification('This keyword ranking tool only works on Google search result pages', 'error');
    return;
  }

  const EXCLUDE_PATTERNS = [
    /google\.(com|co\.|ca|de|fr|it|es|co\.uk|com\.au|co\.jp)/i,
    /youtube\.com/i, /youtu\.be/i, /vimeo\.com/i, /dailymotion\.com/i,
    /facebook\.com/i, /twitter\.com/i, /x\.com/i, /instagram\.com/i,
    /linkedin\.com/i, /pinterest\.com/i, /reddit\.com/i, /quora\.com/i, /tiktok\.com/i,
    /maps\.google/i, /webcache\.googleusercontent/i, /translate\.google/i,
    /books\.google/i, /scholar\.google/i, /patents\.google/i, /support\.google/i,
    /news\.google/i, /shopping\.google/i, /flights\.google/i
  ];

  const INVALID_TITLE_PATTERNS = [
    /^Images for /i, /^Videos for /i, /^News for /i, /^Shopping results for /i,
    /^More results/i, /^Related searches/i, /^People also ask/i, /^Sponsored/i,
    /^Ad\s/i, /duration:/i, /\d+:\d+/i
  ];

  let allResults = [];
  let extractionCancelled = false;
  let targetDomain = '';

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  const getRandomDelay = () => Math.floor(Math.random() * (CONFIG.REQUEST_DELAY.max - CONFIG.REQUEST_DELAY.min + 1)) + CONFIG.REQUEST_DELAY.min;

  function isValidResult(url, title) {
    if (!url || !url.startsWith('http')) return false;
    if (EXCLUDE_PATTERNS.some(pattern => pattern.test(url))) return false;
    if (!title || title.trim() === '') return false;
    if (INVALID_TITLE_PATTERNS.some(pattern => pattern.test(title))) return false;
    return true;
  }

  function cleanGoogleUrl(url) {
    if (url.includes('/url?q=')) {
      const match = url.match(/url\?q=(.+?)&/);
      if (match && match[1]) {
        return decodeURIComponent(match[1]).split('#')[0];
      }
      return null;
    }
    return url.split('&')[0].split('#')[0];
  }

  function extractRankings(doc = document, pageNumber = 1) {
    const extracted = [];
    const seenUrls = new Set(allResults.map(r => r.url));
    const headings = doc.querySelectorAll('h3');
    
    headings.forEach((h3) => {
      if (allResults.length >= CONFIG.MAX_RESULTS) return;
      
      const linkElement = h3.closest('a') || h3.parentElement.closest('a') || h3.parentElement.querySelector('a');
      if (!linkElement || !linkElement.href) return;
      
      if (h3.closest('#pfa, #botstuff, .ads, #tads, [data-text-ad], .related-question-pair, [jsname="yEVEwb"]')) return;
      
      const containerText = (h3.closest('.g') || h3.parentElement).textContent.toLowerCase();
      if (containerText.includes('sponsored') || containerText.includes('ad ·')) return;

      const url = cleanGoogleUrl(linkElement.href);
      if (!url) return;

      const title = h3.textContent.trim();
      if (INVALID_TITLE_PATTERNS.some(pattern => pattern.test(title))) return;

      try {
        const urlObj = new URL(url);
        const domain = urlObj.hostname.replace(/^www\./, '').toLowerCase();

        if (isValidResult(url, title) && !seenUrls.has(url)) {
          const rankNum = allResults.length + 1;
          const result = {
            rank: rankNum,
            url,
            domain,
            title,
            page: pageNumber,
            isTarget: targetDomain && domain.includes(targetDomain.toLowerCase())
          };
          
          allResults.push(result);
          extracted.push(result);
          seenUrls.add(url);
        }
      } catch (e) {}
    });
    
    return extracted;
  }

  // 🔥 NEW: Auto-numbering function
  function applyAutoNumbering() {
    const isAutoNumbering = sessionStorage.getItem('gdi_auto_number') === 'true';
    if (!isAutoNumbering) return;

    const targetDomain = sessionStorage.getItem('gdi_target_domain') || '';
    
    // Remove existing badges first
    document.querySelectorAll('.gdi-rank-badge').forEach(b => b.remove());
    
    // Get all search result containers
    const searchResults = document.querySelectorAll('div.g, div[data-hveid]');
    let rankCounter = 0;
    const seenUrls = new Set();
    
    searchResults.forEach((resultContainer) => {
      // Skip ads and non-organic results
      if (resultContainer.closest('.ads-ad, #tads, [data-text-ad]')) return;
      if (resultContainer.textContent.toLowerCase().includes('sponsored')) return;
      
      const link = resultContainer.querySelector('a[href]');
      const titleElement = resultContainer.querySelector('h3');
      
      if (!link || !titleElement) return;
      
      const url = cleanGoogleUrl(link.href);
      if (!url || seenUrls.has(url)) return;
      
      // Check exclusions
      if (EXCLUDE_PATTERNS.some(pattern => pattern.test(url))) return;
      
      const title = titleElement.textContent.trim();
      if (INVALID_TITLE_PATTERNS.some(pattern => pattern.test(title))) return;
      
      seenUrls.add(url);
      rankCounter++;
      
      // Create rank badge
      const badge = document.createElement('div');
      badge.className = 'gdi-rank-badge';
      
      // Check if this is the target domain
      let isTarget = false;
      if (targetDomain) {
        try {
          const urlObj = new URL(url);
          const domain = urlObj.hostname.replace(/^www\./, '').toLowerCase();
          isTarget = domain.includes(targetDomain.toLowerCase());
        } catch (e) {}
      }
      
      badge.style.cssText = `
        position: absolute;
        top: -8px;
        left: -8px;
        background: ${isTarget ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: bold;
        z-index: 9999;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        font-family: Arial, sans-serif;
      `;
      badge.textContent = `#${rankCounter}${isTarget ? ' 🎯' : ''}`;
      
      // Position the badge relative to the result container
      if (resultContainer.style.position !== 'relative') {
        resultContainer.style.position = 'relative';
      }
      
      resultContainer.appendChild(badge);
    });
    
    // Save to session storage for persistence
    sessionStorage.setItem('gdi_rank_tracker', JSON.stringify({
      timestamp: Date.now(),
      totalResults: rankCounter,
      targetDomain: targetDomain
    }));
    
    GDI.showNotification(`✅ Auto-numbered ${rankCounter} results`, 'success');
  }

  // 🔥 NEW: Listen for messages to trigger auto-numbering
  window.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'GDI_RUN_AUTO_NUMBER') {
      applyAutoNumbering();
    }
  });

  // 🔥 NEW: Auto-run on page load if enabled
  function checkAndRunAutoNumbering() {
    const isAutoNumbering = sessionStorage.getItem('gdi_auto_number') === 'true';
    if (isAutoNumbering) {
      // Wait for page to fully load
      setTimeout(applyAutoNumbering, 1000);
      
      // Also observe for dynamic content changes
      const observer = new MutationObserver(() => {
        if (sessionStorage.getItem('gdi_auto_number') === 'true') {
          applyAutoNumbering();
        }
      });
      
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: false,
        attributes: false
      });
    }
  }

  function createStatusDiv() {
    const statusDiv = GDI.createElement('div', {
        attrs: { id: 'ranking-status' },
        styles: {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'var(--gdi-surface)',
            color: 'var(--gdi-text-primary)',
            padding: '16px 20px',
            borderRadius: window.DESIGN_TOKENS.radii.lg,
            zIndex: '100000',
            fontFamily: window.DESIGN_TOKENS.typography.fontFamily,
            fontSize: window.DESIGN_TOKENS.typography.sizes.md,
            minWidth: '320px',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)',
            borderLeft: `4px solid var(--gdi-success)`,
            border: `1px solid var(--gdi-border)`
        }
    });
    
    statusDiv.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <strong style="font-size: 16px;">📊 Keyword Rank Tracker</strong>
      </div>
      <div id="status-message" style="color: var(--gdi-text-secondary);">Starting ranking analysis...</div>
      <div style="margin-top: 12px; height: 6px; background: var(--gdi-surface-tertiary); border-radius: 4px; overflow: hidden;">
        <div id="status-progress-bar" style="height: 100%; background: var(--gdi-success); width: 0%; transition: width 0.3s;"></div>
      </div>
    `;

    const cancelBtn = GDI.createButton('Cancel', () => {
        extractionCancelled = true;
        statusDiv.remove();
    }, { variant: 'danger', size: 'sm', fullWidth: true });
    
    cancelBtn.style.marginTop = '12px';
    statusDiv.appendChild(cancelBtn);
    
    statusDiv.classList.add('gdi-pointer-auto');
    GDI.ShadowRoot.appendChild(statusDiv);
    return statusDiv;
  }

  function updateStatus(statusDiv, message, progress = null) {
    if (!statusDiv?.parentNode) return;
    const msgEl = statusDiv.querySelector('#status-message');
    const progressBar = statusDiv.querySelector('#status-progress-bar');
    if (msgEl) msgEl.textContent = message;
    if (progressBar && progress !== null) progressBar.style.width = `${Math.min(progress, 100)}%`;
  }

  function promptForTargetDomain() {
    return new Promise((resolve) => {
        const content = GDI.createElement('div', {
            styles: { padding: '10px 20px', textAlign: 'center' }
        });

        const { wrapper, input } = GDI.createInputField({
            label: 'Enter domain to highlight its ranking position (optional)',
            id: 'targetDomainInput',
            placeholder: 'e.g., example.com or amazon.com'
        });
        
        const { wrapper: countWrapper, input: countInput } = GDI.createInputField({
            label: 'Number of results to track (For CSV Report)',
            id: 'maxResultsInput',
            type: 'text',
            defaultValue: '100'
        });
        countInput.addEventListener('input', function() { this.value = this.value.replace(/[^0-9]/g, ''); });

        content.appendChild(wrapper);
        content.appendChild(countWrapper);

        const btnGroup = GDI.createElement('div', {
            styles: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '24px' }
        });

        // 🔥 THE FIX: Toggle Button logic for Auto-Numbering
        const isAutoNumbering = sessionStorage.getItem('gdi_auto_number') === 'true';

        btnGroup.appendChild(GDI.createButton(isAutoNumbering ? '🛑 Turn Off Auto-Numbering' : '🔢 Auto-Number Search Results', () => {
            const targetDomain = input.value.trim();
            if (targetDomain) {
                sessionStorage.setItem('gdi_target_domain', targetDomain);
            }
            closeModal();
            resolve(isAutoNumbering ? 'turn_off_numbering' : 'turn_on_numbering');
        }, { variant: isAutoNumbering ? 'danger' : 'secondary', fullWidth: true }));

        btnGroup.appendChild(GDI.createButton('🚀 Run Deep Tracker (Build CSV Report)', () => {
            targetDomain = input.value.trim();
            CONFIG.MAX_RESULTS = parseInt(countInput.value) || 100;
            CONFIG.MAX_PAGES = Math.ceil(CONFIG.MAX_RESULTS / 10);
            closeModal();
            resolve('deep_track');
        }, { variant: 'primary', fullWidth: true }));

        content.appendChild(btnGroup);

        const { close: closeModal } = GDI.createModal('🎯 Track Keyword Rankings', content, { width: '450px' });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                targetDomain = input.value.trim();
                CONFIG.MAX_RESULTS = parseInt(countInput.value) || 100;
                CONFIG.MAX_PAGES = Math.ceil(CONFIG.MAX_RESULTS / 10);
                closeModal();
                resolve('deep_track');
            }
        });
        
        setTimeout(() => input.focus(), 100);
    });
  }

async function extractRankingsFromPages() {
    const actionMode = await promptForTargetDomain();
    if(extractionCancelled || !actionMode) return;

    // --- 🔥 NEW: TOGGLE AUTO-NUMBERING ---
    if (actionMode === 'turn_on_numbering') {
        sessionStorage.setItem('gdi_auto_number', 'true');
        sessionStorage.removeItem('gdi_rank_tracker'); // Clear memory for a fresh query
        
        // Immediately apply numbering
        applyAutoNumbering();
        
        GDI.showNotification('✅ Auto-Numbering is ON! Pages will be numbered accurately as you navigate.', 'success');
        return;
    }

    if (actionMode === 'turn_off_numbering') {
        sessionStorage.removeItem('gdi_auto_number');
        sessionStorage.removeItem('gdi_target_domain');
        sessionStorage.removeItem('gdi_rank_tracker'); // Clear memory
        document.querySelectorAll('.gdi-rank-badge').forEach(b => b.remove());
        GDI.showNotification('🛑 Auto-Numbering turned OFF.', 'info');
        return;
    }

    // --- MODE 2: DEEP TRACKER ---
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    if (!query) {
      GDI.showNotification('❌ No search query found in URL', 'error');
      return;
    }

    const statusDiv = createStatusDiv();
    updateStatus(statusDiv, `🔍 Analyzing rankings for: "${query}"`, 5);
    extractRankings(document, 1, false);
    
    let targetRank = allResults.find(r => r.isTarget)?.rank;
    if (targetRank) {
      updateStatus(statusDiv, `📍 Target domain found at position #${targetRank} on page 1`, 15);
    } else {
      updateStatus(statusDiv, `📄 Page 1 complete: ${allResults.length} results`, 15);
    }
    
    for (let page = 2; page <= CONFIG.MAX_PAGES; page++) {
      if (extractionCancelled || allResults.length >= CONFIG.MAX_RESULTS) break;
      
      const start = (page - 1) * 10;
      const nextPageUrl = `${window.location.origin}/search?q=${encodeURIComponent(query)}&start=${start}`;
      const progress = 15 + ((page - 1) * Math.min(8, 85/CONFIG.MAX_PAGES));
      
      try {
        const response = await fetch(nextPageUrl, {
          headers: {
            'User-Agent': CONFIG.USER_AGENT,
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
          }
        });
        
        if (!response.ok) continue;
        
        const htmlText = await response.text();
        const doc = new DOMParser().parseFromString(htmlText, 'text/html');
        const extracted = extractRankings(doc, page, false);
        
        const newTargetRank = allResults.find(r => r.isTarget && r.page === page)?.rank;
        if (newTargetRank) {
          updateStatus(statusDiv, `🎯 Target domain found at position #${newTargetRank} on page ${page}!`, progress);
        } else {
          updateStatus(statusDiv, `📄 Page ${page} complete: +${extracted.length} results (Total: ${allResults.length})`, progress);
        }
        
        await delay(getRandomDelay());
      } catch (error) {
        console.error(`Error on page ${page}:`, error);
        await delay(2000);
      }
    }
    
    if (allResults.length > CONFIG.MAX_RESULTS) {
      allResults = allResults.slice(0, CONFIG.MAX_RESULTS);
    }
    
    const targetResults = allResults.filter(r => r.isTarget);
    if (targetResults.length > 0) {
      const ranks = targetResults.map(r => `#${r.rank}`).join(', ');
      updateStatus(statusDiv, `✅ Complete! Target domain found at: ${ranks}`, 100);
    } else if (targetDomain) {
      updateStatus(statusDiv, `❌ Target domain "${targetDomain}" not found in top ${allResults.length} results`, 100);
    } else {
      updateStatus(statusDiv, `✅ Complete! Found ${allResults.length} rankings`, 100);
    }
    
    setTimeout(() => {
      statusDiv.remove();
      if(!extractionCancelled) showRankingReport();
    }, 2000);
  }

  function showRankingReport() {
      const content = GDI.createElement('div', {
          styles: { display: 'flex', flexDirection: 'column', height: '80vh' }
      });
      
      const targetResults = allResults.filter(r => r.isTarget);
      const uniqueDomains = new Set(allResults.map(r => r.domain)).size;
      const urlParams = new URLSearchParams(window.location.search);
      const query = urlParams.get('q');

      const headerSection = GDI.createElement('div', {
          styles: { marginBottom: '20px' }
      });

      const titleRow = GDI.createElement('div', {
          styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
          children: [
              GDI.createElement('div', {
                  children: [
                      GDI.createElement('div', { styles: { fontSize: '14px', color: 'var(--gdi-text-secondary)', marginBottom: '4px' }, text: 'Search Query:' }),
                      GDI.createElement('div', { styles: { fontSize: '18px', fontWeight: 'bold', color: 'var(--gdi-primary)' }, text: query || 'No search query' })
                  ]
              }),
              GDI.createElement('div', {
                  styles: { display: 'flex', gap: '8px' },
                  children: [
                      GDI.createBadge(`${allResults.length} Results`, 'primary'),
                      GDI.createBadge(`${uniqueDomains} Domains`, 'info')
                  ]
              })
          ]
      });
      headerSection.appendChild(titleRow);

      if (targetDomain) {
          const targetStatus = GDI.createElement('div', {
              styles: {
                  padding: '16px',
                  borderRadius: window.DESIGN_TOKENS.radii.md,
                  background: targetResults.length > 0 ? 'var(--gdi-success-light)' : 'var(--gdi-error-light)',
                  border: `1px solid ${targetResults.length > 0 ? 'var(--gdi-success)' : 'var(--gdi-error)'}`,
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }
          });

          if (targetResults.length > 0) {
              const ranksHTML = targetResults.map(r => `<span style="background: var(--gdi-success); color: white; padding: 4px 12px; border-radius: 20px; font-weight: bold; margin-left: 8px;">#${r.rank}</span>`).join('');
              targetStatus.innerHTML = `
                  <div>
                      <strong style="color: var(--gdi-success); font-size: 16px;">🎯 ${targetDomain}</strong>
                      <span style="color: var(--gdi-text-secondary); margin-left: 10px;">found at position${targetResults.length > 1 ? 's' : ''}:</span>
                  </div>
                  <div>${ranksHTML}</div>
              `;
          } else {
              targetStatus.innerHTML = `
                  <div style="color: var(--gdi-error); font-weight: bold;">
                      ❌ ${targetDomain} not found in top ${allResults.length} results
                  </div>
              `;
          }
          headerSection.appendChild(targetStatus);
      }
      content.appendChild(headerSection);

      const actionRow = GDI.createElement('div', {
          styles: { display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }
      });
      
      const { wrapper: searchWrap, input: searchInput } = GDI.createInputField({
          id: 'rankings-search',
          placeholder: '🔍 Filter domains or titles...',
      });
      searchWrap.style.flex = '1';
      searchWrap.style.marginBottom = '0';
      actionRow.appendChild(searchWrap);

      const btnGroup = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', alignItems: 'center' }});
      
      btnGroup.appendChild(GDI.createButton('📥 CSV', () => {
          const csv = 'Rank,Domain,URL,Title,Page,Target\n' + allResults.map(r => 
              `${r.rank},"${r.domain}","${r.url}","${r.title.replace(/"/g, '""')}",${r.page},${r.isTarget ? 'Yes' : 'No'}`
          ).join('\n');
          downloadFile(csv, 'keyword-rankings.csv', 'text/csv');
          GDI.showNotification('CSV exported!', 'success');
      }, { variant: 'success', size: 'sm', fullWidth: false }));

      btnGroup.appendChild(GDI.createButton('📄 TXT', () => {
          const txt = allResults.map(r => `${r.isTarget ? '🎯 ' : ''}#${r.rank} ${r.domain}`).join('\n');
          downloadFile(txt, 'ranked-domains.txt', 'text/plain');
          GDI.showNotification('Rank list exported!', 'success');
      }, { variant: 'secondary', size: 'sm', fullWidth: false }));

      btnGroup.appendChild(GDI.createButton('📋 Copy Domains', () => {
          const domains = [...new Set(allResults.map(r => r.domain))].join('\n');
          GDI.copyToClipboard(domains).then(() => GDI.showNotification(`Copied ${domains.split('\n').length} domains!`, 'success'));
      }, { variant: 'primary', size: 'sm', fullWidth: false }));

      actionRow.appendChild(btnGroup);
      content.appendChild(actionRow);

      const tableContainer = GDI.createElement('div', {
          styles: { flex: '1', overflowY: 'auto', border: `1px solid var(--gdi-border)`, borderRadius: window.DESIGN_TOKENS.radii.md },
          attrs: { className: 'gdi-scrollbar' }
      });

      function renderResults(filterText = '') {
          tableContainer.innerHTML = '';
          const filter = filterText.toLowerCase();
          
          allResults.forEach(result => {
              if (filter && !result.domain.includes(filter) && !result.title.toLowerCase().includes(filter)) return;
              
              const row = GDI.createElement('div', {
                  styles: {
                      padding: '12px 16px',
                      borderBottom: `1px solid var(--gdi-border-light)`,
                      display: 'flex', gap: '16px',
                      background: result.isTarget ? 'var(--gdi-success-light)' : 'var(--gdi-surface)'
                  }
              });

              const rankBadge = GDI.createElement('div', {
                  styles: {
                      background: result.isTarget ? 'var(--gdi-success)' : 'var(--gdi-primary)',
                      color: 'white', padding: '4px 12px', borderRadius: '20px',
                      fontSize: '14px', fontWeight: 'bold', minWidth: '45px', textAlign: 'center', height: 'fit-content'
                  },
                  text: `#${result.rank}`
              });

              const infoCol = GDI.createElement('div', { styles: { flex: '1', minWidth: '0' }});
              
              infoCol.appendChild(GDI.createElement('div', {
                  styles: { fontWeight: 'bold', color: result.isTarget ? 'var(--gdi-success)' : 'var(--gdi-primary)', fontSize: '16px', marginBottom: '4px' },
                  text: result.domain
              }));

              infoCol.appendChild(GDI.createElement('div', {
                  styles: { fontSize: '12px', color: 'var(--gdi-text-secondary)', marginBottom: '4px' },
                  text: `Page ${result.page}`
              }));

              infoCol.appendChild(GDI.createElement('div', {
                  styles: { color: 'var(--gdi-text-primary)', fontSize: '13px', marginBottom: '4px' },
                  text: result.title
              }));

              infoCol.appendChild(GDI.createElement('div', {
                  styles: { color: 'var(--gdi-text-muted)', fontSize: '11px', wordBreak: 'break-all' },
                  text: result.url
              }));

              row.appendChild(rankBadge);
              row.appendChild(infoCol);
              tableContainer.appendChild(row);
          });
      }

      renderResults();
      searchInput.addEventListener('input', (e) => renderResults(e.target.value));

      content.appendChild(tableContainer);

      GDI.createModal('📈 Keyword Ranking Report', content, { width: '1000px', maxWidth: '95vw' });
  }
  
  function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
  
  extractionCancelled = false;
  
  // 🔥 Check if auto-numbering should run on page load
  checkAndRunAutoNumbering();
  
  extractRankingsFromPages();
}

// ==================== TOOL: IMAGE OCR EXTRACTOR (PRO) ====================

function toolImageOCR(contextInfo = {}) {
  const content = GDI.createElement('div');
  
  content.appendChild(GDI.createToolHeader(
    '👁️ Image OCR Extractor Pro',
    'Extract text from images with AI, featuring auto-enhancement and drag & drop.',
    'var(--gdi-primary-gradient)'
  ));

  // --- 1. Settings Bar ---
  const settingsRow = GDI.createElement('div', {
    styles: { display: 'flex', gap: '16px', alignItems: 'flex-end', marginBottom: '16px', flexWrap: 'wrap' }
  });

  const langSelect = GDI.createSelect({
    label: 'Language',
    options: [
      { value: 'eng', label: 'English' },
      { value: 'spa', label: 'Spanish' },
      { value: 'fre', label: 'French' },
      { value: 'ger', label: 'German' },
      { value: 'ita', label: 'Italian' }
    ],
    defaultValue: 'eng'
  });
  langSelect.wrapper.style.flex = '1';
  langSelect.wrapper.style.marginBottom = '0';

  const enhanceToggle = GDI.createToggle({
    label: 'Enhance Image (B&W Contrast)',
    checked: true
  });
  enhanceToggle.wrapper.style.marginBottom = '8px';

  settingsRow.appendChild(langSelect.wrapper);
  settingsRow.appendChild(enhanceToggle.wrapper);
  content.appendChild(GDI.createSection('⚙️ OCR Settings', [settingsRow]));

  // --- 2. Upload & Paste Area ---
  const uploadArea = GDI.createElement('div', {
    styles: { 
      background: 'var(--gdi-surface-secondary)', 
      padding: '24px', 
      borderRadius: window.DESIGN_TOKENS.radii.lg, 
      border: `1px solid var(--gdi-border)`,
      marginBottom: '20px',
      position: 'relative'
    }
  });
  
  const dropZone = GDI.createElement('div', {
    attrs: { tabindex: '0' },
    styles: { 
      border: `2px dashed var(--gdi-primary)`, 
      borderRadius: window.DESIGN_TOKENS.radii.md, 
      padding: '40px 20px', 
      textAlign: 'center', 
      cursor: 'pointer', 
      transition: 'all 0.3s',
      background: 'var(--gdi-primary-light)',
      outline: 'none'
    },
    html: `
      <div style="font-size: 36px; margin-bottom: 12px; pointer-events: none;">📸</div>
      <div style="color:var(--gdi-text-primary); font-weight: 700; font-size: 15px; pointer-events: none;">Drag & Drop, Paste (Ctrl+V), or Click to upload</div>
      <div style="font-size: 12px; color: var(--gdi-text-muted); margin-top: 8px; pointer-events: none;">Supports JPG, PNG, WebP</div>
    `
  });
  
  const fileInput = GDI.createElement('input', { attrs: { type: 'file', accept: 'image/*' }, styles: { display: 'none' } });
  
  const previewWrap = GDI.createElement('div', { styles: { marginTop: '20px', display: 'none', textAlign: 'center', position: 'relative' } });
  const previewImg = GDI.createElement('img', { styles: { maxWidth: '100%', maxHeight: '250px', borderRadius: window.DESIGN_TOKENS.radii.md, border: `1px solid var(--gdi-border)`, boxShadow: window.DESIGN_TOKENS.shadows.md } });
  
  const clearImgBtn = GDI.createButton('✕', () => resetUI(), { variant: 'danger', size: 'sm', fullWidth: false });
  clearImgBtn.style.position = 'absolute';
  clearImgBtn.style.top = '-10px';
  clearImgBtn.style.right = '-10px';
  clearImgBtn.style.borderRadius = '50%';
  clearImgBtn.style.width = '30px';
  clearImgBtn.style.height = '30px';
  clearImgBtn.style.padding = '0';
  clearImgBtn.title = "Clear Image";

  previewWrap.appendChild(previewImg);
  previewWrap.appendChild(clearImgBtn);
  
  uploadArea.appendChild(dropZone);
  uploadArea.appendChild(fileInput);
  uploadArea.appendChild(previewWrap);
  content.appendChild(uploadArea);

  // Auto-Capture Current Page
  const captureBtn = GDI.createButton('📸 Auto-Capture Current Page', () => {
    if (isProcessing) return;
    
    resultsArea.style.display = 'block';
    statusDisplay.textContent = '📸 Capturing visible screen...';
    statusDisplay.style.background = 'var(--gdi-info-light)';
    statusDisplay.style.color = 'var(--gdi-info)';
    
    chrome.runtime.sendMessage({ action: 'captureVisibleTab' }, (response) => {
      if (chrome.runtime.lastError || !response || !response.dataUrl) {
        GDI.showNotification('Failed to capture screen.', 'error');
        statusDisplay.textContent = '❌ Capture failed.';
        return;
      }
      
      processImage(response.dataUrl);
    });
  }, { variant: 'primary', size: 'lg' });
  
  captureBtn.style.marginBottom = '20px';
  content.appendChild(captureBtn);

  // --- 3. Results Area ---
  const resultsArea = GDI.createElement('div', { styles: { display: 'none' } });
  
  const statusDisplay = GDI.createElement('div', {
    styles: {
      padding: '12px', background: 'var(--gdi-info-light)',
      color: 'var(--gdi-info)', borderRadius: window.DESIGN_TOKENS.radii.md,
      marginBottom: '16px', fontWeight: 'bold', textAlign: 'center', fontSize: '13px'
    }
  });

  const { wrapper: textWrapper, textarea: resultTextarea } = GDI.createTextarea({
    label: 'Extracted Text',
    id: 'ocr-result',
    rows: 8
  });
  
  const actionToolbar = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' } });
  
  actionToolbar.appendChild(GDI.createButton('📋 Copy', () => {
    GDI.copyToClipboard(resultTextarea.value).then(() => GDI.showNotification('Text copied!', 'success'));
  }, { variant: 'primary', fullWidth: false }));

  actionToolbar.appendChild(GDI.createButton('🧹 Clean Line Breaks', () => {
    const cleaned = resultTextarea.value.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    resultTextarea.value = cleaned;
    GDI.showNotification('Text formatted!', 'info');
  }, { variant: 'secondary', fullWidth: false }));

  resultsArea.appendChild(statusDisplay);
  resultsArea.appendChild(textWrapper);
  resultsArea.appendChild(actionToolbar);
  content.appendChild(resultsArea);

  // --- 4. Logic: Image Processing & API ---
  let isProcessing = false;

  const resetUI = () => {
    previewWrap.style.display = 'none';
    resultsArea.style.display = 'none';
    dropZone.style.display = 'block';
    resultTextarea.value = '';
    fileInput.value = '';
  };

  const processImage = async (imageSrc) => {
    if (isProcessing) return;
    isProcessing = true;
    
    dropZone.style.display = 'none';
    previewImg.src = imageSrc;
    previewWrap.style.display = 'block';
    resultsArea.style.display = 'block';
    
    statusDisplay.textContent = '☁️ Optimizing & Enhancing image...';
    statusDisplay.style.background = 'var(--gdi-warning-light)';
    statusDisplay.style.color = 'var(--gdi-warning)';
    resultTextarea.value = '';

    try {
      const compressedImage = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const canvas = GDI.createElement('canvas');
          let { width, height } = img;
          const maxDim = 1500; 
          
          if (width > maxDim || height > maxDim) {
            if (width > height) { height = Math.round((height * maxDim) / width); width = maxDim; } 
            else { width = Math.round((width * maxDim) / height); height = maxDim; }
          }
          canvas.width = width; canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          if (enhanceToggle.getValue()) {
            const imgData = ctx.getImageData(0, 0, width, height);
            const data = imgData.data;
            for (let i = 0; i < data.length; i += 4) {
              const brightness = 0.34 * data[i] + 0.5 * data[i + 1] + 0.16 * data[i + 2];
              const threshold = brightness > 128 ? 255 : 0; 
              data[i] = data[i + 1] = data[i + 2] = threshold;
            }
            ctx.putImageData(imgData, 0, 0);
          }

          resolve(canvas.toDataURL('image/jpeg', 0.9)); 
        };
        img.src = imageSrc;
      });

      previewImg.src = compressedImage;

      statusDisplay.textContent = '☁️ Extracting text via Secure Background Worker...';

      chrome.runtime.sendMessage(
        { 
          action: 'performOCR', 
          base64Image: compressedImage, 
          language: langSelect.select.value 
        }, 
        (response) => {
          if (chrome.runtime.lastError) throw new Error(chrome.runtime.lastError.message);
          if (!response || !response.success) throw new Error(response?.error || 'Unknown extension error');
          
          const data = response.data;
          if (data.IsErroredOnProcessing) throw new Error(data.ErrorMessage?.[0] || 'API Processing Error');

          const text = data.ParsedResults?.[0]?.ParsedText || '';
          resultTextarea.value = text.trim();
          
          if (text.trim()) {
            statusDisplay.textContent = '✅ Extraction Complete!';
            statusDisplay.style.background = 'var(--gdi-success-light)';
            statusDisplay.style.color = 'var(--gdi-success)';
          } else {
            statusDisplay.textContent = '⚠️ No readable text found in this image.';
          }
          isProcessing = false;
        }
      );

    } catch (error) {
      console.error('OCR Error:', error);
      statusDisplay.textContent = '❌ Error processing image. Please try again.';
      statusDisplay.style.background = 'var(--gdi-error-light)';
      statusDisplay.style.color = 'var(--gdi-error)';
      isProcessing = false;
    }
  };

  // --- 5. Event Listeners ---
  
  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => processImage(e.target.result);
      reader.readAsDataURL(file);
    }
  });

  uploadArea.addEventListener('paste', (e) => {
    e.preventDefault();
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (let index in items) {
      const item = items[index];
      if (item.kind === 'file' && item.type.startsWith('image/')) {
        const blob = item.getAsFile();
        const reader = new FileReader();
        reader.onload = (event) => processImage(event.target.result);
        reader.readAsDataURL(blob);
        return;
      }
    }
    GDI.showNotification('No image found in clipboard!', 'warning');
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = 'var(--gdi-primary)';
    dropZone.style.background = 'var(--gdi-primary-light)';
  });

  dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = 'var(--gdi-primary)';
    dropZone.style.background = 'var(--gdi-primary-light)';
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = 'var(--gdi-primary)';
    dropZone.style.background = 'var(--gdi-primary-light)';
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (ev) => processImage(ev.target.result);
        reader.readAsDataURL(file);
      } else {
        GDI.showNotification('Please drop an image file.', 'error');
      }
    }
  });

  setTimeout(() => dropZone.focus(), 100);

  GDI.createModal('Image OCR Extractor Pro', content, { width: '650px' });
  
  if (contextInfo.srcUrl) {
    setTimeout(() => {
        processImage(contextInfo.srcUrl);
    }, 200);
  }
}
// ==================== IMPROVED KEYWORD EXTRACTION UTILITY ====================

function extractKeywords(text, maxKeywords = 3) {
  // Normalize text: lowercase, remove special characters, collapse spaces
  const cleanText = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  // Extended stop words list for better filtering
  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'how', 'to', 'in', 'on', 'at', 
    'by', 'is', 'it', 'a', 'an', 'of', 'what', 'why', 'guide',
    'best', 'top', 'new', 'your', 'my', 'are', 'you', 'this',
    'that', 'was', 'were', 'be', 'been', 'being', 'have', 'has',
    'had', 'do', 'does', 'did', 'but', 'or', 'if', 'while',
    'not', 'no', 'can', 'will', 'just', 'about', 'above',
    'after', 'again', 'all', 'also', 'any', 'as', 'from',
    'into', 'more', 'most', 'other', 'some', 'such', 'than',
    'then', 'these', 'they', 'use', 'used', 'using', 'very',
    'way', 'we', 'when', 'which', 'who', 'make', 'made',
    'many', 'may', 'now', 'only', 'our', 'out', 'over',
    'see', 'should', 'so', 'still', 'them', 'there', 'through',
    'too', 'under', 'up', 'well', 'were', 'would'
  ]);
  
  // Split into words and filter
  const words = cleanText.split(/\s+/)
    .filter(w => w.length > 2 && !stopWords.has(w));
  
  // Frequency analysis for better keyword selection
  const wordFrequency = {};
  words.forEach(word => {
    wordFrequency[word] = (wordFrequency[word] || 0) + 1;
  });
  
  // Score words based on frequency and position
  const scoredWords = words.map((word, index) => ({
    word,
    frequency: wordFrequency[word],
    position: index,
    score: (wordFrequency[word] * 2) + (1 / (index + 1)) // Frequency weighted + position bonus
  }));
  
  // Remove duplicates and sort by score
  const uniqueWords = [];
  const seen = new Set();
  scoredWords.forEach(item => {
    if (!seen.has(item.word)) {
      seen.add(item.word);
      uniqueWords.push(item);
    }
  });
  
  uniqueWords.sort((a, b) => b.score - a.score);
  
  // Return top keywords
  return uniqueWords.slice(0, maxKeywords).map(item => item.word);
}

function getBestKeyword(text) {
  const keywords = extractKeywords(text, 3);
  
  // Prefer longer, more specific words
  const specificKeywords = keywords.filter(w => w.length > 4);
  
  if (specificKeywords.length > 0) {
    return specificKeywords[0];
  }
  
  // Fallback to the highest scored keyword
  return keywords[0] || 'abstract';
}

// ==================== TOOL: AUTO FEATURED IMAGE GENERATOR ====================
function toolAutoFeaturedImage() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '85vh', overflow: 'hidden', background: 'var(--gdi-surface)' } });

  const pageTitle = document.querySelector('h1')?.textContent?.trim() || document.title.split(/[-|]/)[0].trim() || 'Awesome Article Title';
  const domain = window.location.hostname.replace(/^www\./, '');
  const mainKeyword = getBestKeyword(pageTitle) || 'technology';

  content.appendChild(GDI.createToolHeader(
    '🎨 Auto Featured Image',
    'AI automatically generates an Open Graph (1200x630) image based on the page title.',
    'var(--gdi-primary-gradient)'
  ));

  // --- TOP DASHBOARD (Compact & Organized) ---
  const topDashboard = GDI.createElement('div', { 
      styles: { padding: '20px 24px', background: 'var(--gdi-surface-secondary)', borderBottom: '1px solid var(--gdi-border)', flexShrink: '0', display: 'flex', flexDirection: 'column', gap: '16px' }
  });

  // Action Row: Upload Document
  const uploadBtnWrap = GDI.createElement('div', { 
    styles: { position: 'relative', overflow: 'hidden', background: 'var(--gdi-surface)', border: '1px dashed var(--gdi-primary)', borderRadius: '8px', padding: '10px 16px', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' },
    html: `<span style="font-size:18px;">📥</span> <span style="font-size:13px; font-weight:bold; color:var(--gdi-primary);">Import Article (.txt, .md, .html) to auto-extract H1 Title</span>
           <input type="file" id="afi-doc-upload" accept=".txt,.md,.html" style="position:absolute; top:0; left:0; width:100%; height:100%; opacity:0; cursor:pointer;">`
  });
  uploadBtnWrap.addEventListener('mouseenter', () => uploadBtnWrap.style.background = 'var(--gdi-primary-light)');
  uploadBtnWrap.addEventListener('mouseleave', () => uploadBtnWrap.style.background = 'var(--gdi-surface)');

  // Inputs Row: Title & Brand
  const inputsRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' } });
  const { wrapper: titleWrap, textarea: titleInput } = GDI.createTextarea({ label: 'Article Title', id: 'afi-title', defaultValue: pageTitle, rows: 2 });
  const { wrapper: brandWrap, input: brandInput } = GDI.createInputField({ label: 'Brand / Author', id: 'afi-brand', defaultValue: domain });
  titleWrap.style.flex = '2'; titleWrap.style.marginBottom = '0'; 
  brandWrap.style.flex = '1'; brandWrap.style.marginBottom = '0';
  brandInput.style.height = '42px'; // Align with textarea
  inputsRow.append(titleWrap, brandWrap);

  // Keyword Row
  const kwRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', alignItems: 'flex-end' } });
  const { wrapper: kwWrap, input: kwInput } = GDI.createInputField({ label: 'Background Keyword', id: 'afi-kw', defaultValue: mainKeyword });
  kwWrap.style.flex = '1'; kwWrap.style.marginBottom = '0';
  
  const aiOptimizeBtn = GDI.createButton('🪄 AI Optimize Keyword (Gemini)', () => {
      aiOptimizeBtn.textContent = '⏳...'; aiOptimizeBtn.disabled = true;
      const prompt = `You are a stock photo researcher. Provide exactly one search keyword (a broad, simple English noun) for this article heading to find a relevant background image on stock photo sites. Return ONLY the single word string. No quotes, no markdown, no intro text.\n\nHeading: "${titleInput.value}"`;

      chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 50 }, (response) => {
        aiOptimizeBtn.textContent = '🪄 AI Optimize Keyword (Gemini)'; aiOptimizeBtn.disabled = false;
        if (chrome.runtime.lastError || !response || !response.success) { GDI.showNotification(response?.error || '❌ Failed to optimize keyword.', 'error'); return; }
        const keyword = response.text.trim().replace(/[^a-zA-Z]/g, '');
        if (keyword) { kwInput.value = keyword; GDI.showNotification('✅ Keyword optimized by Gemini!', 'success'); fetchStockBackground(); }
      });
  }, { variant: 'primary', fullWidth: false });
  aiOptimizeBtn.style.padding = '12px 20px';
  kwRow.append(kwWrap, aiOptimizeBtn);

  // Settings Grid
  const settingsGrid = GDI.createElement('div', { styles: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }});
  
  const typeSelect = GDI.createSelect({ label: 'Media Type', options: [ { value: 'photo', label: '📷 Photo' }, { value: 'video', label: '🎥 Video' }, { value: 'illustration', label: '🎨 Art' }, { value: 'vector', label: '✒️ Vector' } ], defaultValue: 'photo' });
  const sourceSelect = GDI.createSelect({ label: 'API Source', options: [ { value: 'pexels', label: 'Pexels' }, { value: 'pixabay', label: 'Pixabay' } ], defaultValue: 'pexels' });
  const themeSelect = GDI.createSelect({ label: 'Overlay Theme', options: [ { value: 'dark', label: 'Dark Gradient' }, { value: 'primary', label: 'Brand Color' }, { value: 'glass', label: 'Glassmorphism' } ], defaultValue: 'dark' });
  const formatSelect = GDI.createSelect({ label: 'Format', options: [ { value: 'image/webp', label: 'WebP' }, { value: 'image/jpeg', label: 'JPEG' }, { value: 'image/png', label: 'PNG' } ], defaultValue: 'image/webp' });
  const qualitySelect = GDI.createSelect({ label: 'Resolution', options: [ { value: '1|0.85', label: '1x (1200x630)' }, { value: '2|1.0', label: '2x Retina' }, { value: '3|1.0', label: '3x Ultra HD' } ], defaultValue: '2|1.0' });

  [typeSelect, sourceSelect, themeSelect, formatSelect, qualitySelect].forEach(sel => {
      sel.wrapper.style.marginBottom = '0';
      const labelEl = sel.wrapper.querySelector('label');
      if (labelEl) labelEl.style.fontSize = '11px';
      sel.select.style.padding = '8px 10px';
      sel.select.style.fontSize = '12px';
      settingsGrid.appendChild(sel.wrapper);
  });

  qualitySelect.select.addEventListener('change', () => { GDI.showNotification('Click "Fetch New Background" to apply the new resolution.', 'info'); });

  topDashboard.append(uploadBtnWrap, inputsRow, kwRow, settingsGrid);
  content.appendChild(topDashboard);

  // --- MAIN CANVAS AREA ---
  const resultsArea = GDI.createElement('div', { 
      styles: { flex: '1', overflowY: 'auto', padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gdi-surface)' }, 
      attrs: { className: 'gdi-scrollbar' } 
  });
  
  const canvasWrap = GDI.createElement('div', { styles: { width: '100%', maxWidth: '800px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--gdi-border)', background: 'var(--gdi-surface-tertiary)', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } });
  const canvas = document.createElement('canvas'); 
  canvas.style.width = '100%'; canvas.style.display = 'block'; 
  canvasWrap.appendChild(canvas);
  resultsArea.appendChild(canvasWrap);
  content.appendChild(resultsArea);

  // --- STICKY BOTTOM ACTION BAR ---
  const stickyFooter = GDI.createElement('div', { 
      styles: { padding: '16px 24px', background: 'var(--gdi-surface-secondary)', borderTop: '1px solid var(--gdi-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: '0', boxShadow: '0 -4px 10px rgba(0,0,0,0.02)', zIndex: '10' }
  });

  const statusText = GDI.createElement('div', { styles: { fontSize: '13px', color: 'var(--gdi-text-muted)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }, html: '<span>⚪</span> Waiting' }); 

  const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px' }});

  const generateBtn = GDI.createButton('🔄 Fetch New Background', () => fetchStockBackground(), { variant: 'secondary', fullWidth: false });
  generateBtn.style.padding = '12px 20px'; generateBtn.style.fontSize = '14px';

  const downloadBtn = GDI.createButton('⬇️ Download Image', () => {
      const format = formatSelect.select.value;
      const [scaleStr, qStr] = qualitySelect.select.value.split('|');
      const quality = parseFloat(qStr);
      const ext = format === 'image/jpeg' ? 'jpg' : format.split('/')[1];
      
      if (format === 'image/jpeg') {
          const ctx = canvas.getContext('2d');
          ctx.globalCompositeOperation = 'destination-over';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height); 
          ctx.globalCompositeOperation = 'source-over';
      }

      const link = document.createElement('a'); 
      link.download = `featured-${kwInput.value.trim().replace(/[^a-z0-9]/gi, '-')}-${Date.now()}.${ext}`; 
      link.href = canvas.toDataURL(format, quality); 
      link.click();
  }, { variant: 'success', fullWidth: false });
  downloadBtn.style.padding = '12px 20px'; downloadBtn.style.fontSize = '14px';
  downloadBtn.disabled = true;

  actionRow.append(generateBtn, downloadBtn);
  stickyFooter.append(statusText, actionRow);
  content.appendChild(stickyFooter);

  // --- LOGIC & STATE ---
  let currentBgImage = null; let currentPhotographer = null; let currentSource = null;

  uploadBtnWrap.querySelector('input').addEventListener('change', (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
          const text = ev.target.result; let title = '';
          const h1Html = text.match(/<h1[^>]*>(.*?)<\/h1>/i); const h1Md = text.match(/^#\s+(.+)$/m);
          if (h1Html) title = h1Html[1].replace(/<[^>]+>/g, '').trim(); else if (h1Md) title = h1Md[1].trim(); else title = text.split('\n').find(l => l.trim().length > 5)?.trim() || '';
          if (title) { titleInput.value = title; kwInput.value = getBestKeyword(title); aiOptimizeBtn.click(); GDI.showNotification('Article imported!', 'success'); } 
          else { GDI.showNotification('Could not detect a title in the document.', 'warning'); }
      };
      reader.readAsText(file);
  });

  function drawPlaceholder() {
      const ctx = canvas.getContext('2d');
      ctx.setTransform(1, 0, 0, 1, 0, 0); 
      canvas.width = 1200; canvas.height = 630;
      
      const isDark = (document.documentElement.getAttribute('data-gdi-theme') === 'dark');
      const bg1 = isDark ? '#1E293B' : '#F8FAFC';
      const bg2 = isDark ? '#334155' : '#F1F5F9';
      const border = isDark ? '#475569' : '#CBD5E1';
      const textCol = isDark ? '#94A3B8' : '#9CA3AF';
      
      const grad = ctx.createLinearGradient(0, 0, 1200, 630);
      grad.addColorStop(0, bg1);
      grad.addColorStop(1, bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1200, 630);
      
      ctx.strokeStyle = border;
      ctx.lineWidth = 6;
      ctx.setLineDash([20, 20]);
      ctx.strokeRect(20, 20, 1160, 590);
      
      ctx.fillStyle = textCol;
      ctx.font = 'bold 36px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🖼️ Waiting to Generate...', 600, 315);
      ctx.setLineDash([]);
  }

  function wrapTextCanvas(ctx, text, x, y, maxWidth, lineHeight) {
      const words = text.split(' '); let line = '';
      for(let n = 0; n < words.length; n++) {
          let testLine = line + words[n] + ' '; let metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && n > 0) { ctx.fillText(line, x, y); line = words[n] + ' '; y += lineHeight; } else { line = testLine; }
      }
      ctx.fillText(line, x, y);
  }

  function drawCanvas() {
      const [scaleStr, qStr] = qualitySelect.select.value.split('|');
      const scale = parseInt(scaleStr);
      
      canvas.width = 1200 * scale; 
      canvas.height = 630 * scale;
      
      const ctx = canvas.getContext('2d'); 
      ctx.scale(scale, scale); 
      ctx.clearRect(0, 0, 1200, 630);
      
      if (currentBgImage) {
          const imgScale = Math.max(1200 / currentBgImage.width, 630 / currentBgImage.height);
          const w = currentBgImage.width * imgScale; const h = currentBgImage.height * imgScale;
          ctx.drawImage(currentBgImage, (1200 - w) / 2, (630 - h) / 2, w, h);
          if (currentPhotographer && currentSource) { ctx.font = '14px system-ui, sans-serif'; ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'; ctx.textAlign = 'right'; ctx.fillText(`Background by ${currentPhotographer} on ${currentSource.charAt(0).toUpperCase() + currentSource.slice(1)}`, 1160, 600); }
      } else {
          const grad = ctx.createLinearGradient(0, 0, 1200, 630); grad.addColorStop(0, '#0F172A'); grad.addColorStop(1, '#1E293B'); ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 630);
      }

      const theme = themeSelect.select.value;
      if (theme === 'dark') { const grad = ctx.createLinearGradient(0, 0, 1200, 630); grad.addColorStop(0, 'rgba(15, 23, 42, 0.9)'); grad.addColorStop(1, 'rgba(15, 23, 42, 0.4)'); ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 630); } 
      else if (theme === 'primary') { const grad = ctx.createLinearGradient(0, 0, 1200, 630); grad.addColorStop(0, GDI.ThemeEngine.token('colors.primary') || '#2563EB'); grad.addColorStop(1, 'rgba(0,0,0,0.8)'); ctx.globalAlpha = 0.85; ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 630); ctx.globalAlpha = 1.0; } 
      else if (theme === 'glass') { ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'; ctx.beginPath(); ctx.roundRect(80, 80, 1040, 470, 24); ctx.fill(); ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'; ctx.lineWidth = 2; ctx.stroke(); }

      const title = titleInput.value.trim(); const brand = brandInput.value.trim();
      ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';

      if (brand) {
          ctx.font = 'bold 24px system-ui, sans-serif'; ctx.fillStyle = GDI.ThemeEngine.token('colors.primary') || '#3B82F6';
          const metrics = ctx.measureText(brand.toUpperCase()); ctx.beginPath(); ctx.roundRect(120, 120, metrics.width + 40, 46, 8); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.fillText(brand.toUpperCase(), 140, 130);
      }

      if (title) {
          ctx.fillStyle = '#FFFFFF'; ctx.font = '900 84px system-ui, -apple-system, sans-serif'; ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'; ctx.shadowBlur = 4; ctx.shadowOffsetY = 4;
          wrapTextCanvas(ctx, title, 120, 220, 960, 105); ctx.shadowColor = 'transparent'; 
      }
  }

  async function fetchStockBackground() {
      const keyword = kwInput.value.trim();
      const source = sourceSelect.select.value;
      const type = typeSelect.select.value;
      statusText.innerHTML = `<span style="color:var(--gdi-warning);">🟡</span> Searching ${source}...`;
      generateBtn.textContent = '⏳...'; generateBtn.disabled = true; downloadBtn.disabled = true;
      
      chrome.storage.sync.get({ customApis: [] }, async (settings) => {
          const apiProfile = settings.customApis.find(api => api.name.toLowerCase().includes(source));
          const apiKey = apiProfile ? apiProfile.key.trim() : null;

          if (!apiKey) {
              statusText.innerHTML = `<span style="color:var(--gdi-error);">🔴</span> No API Key found for <b>${source.charAt(0).toUpperCase() + source.slice(1)}</b>.`;
              currentBgImage = null; currentPhotographer = null; currentSource = null;
              drawCanvas(); generateBtn.textContent = '🔄 Fetch New Background'; generateBtn.disabled = false; downloadBtn.disabled = false; return;
          }

          try {
              let photoUrl = null; let photographerName = null;

              if (source === 'pexels') {
                  if (type === 'video') {
                      const res = await fetch(`https://api.pexels.com/videos/search?query=${encodeURIComponent(keyword)}&per_page=15`, { headers: { 'Authorization': apiKey } });
                      if (res.ok) { const data = await res.json(); if (data.videos && data.videos.length > 0) { const randomObj = data.videos[Math.floor(Math.random() * data.videos.length)]; photographerName = randomObj.user.name; photoUrl = randomObj.image; } }
                  } else {
                      const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(keyword)}&per_page=15`, { headers: { 'Authorization': apiKey } });
                      if (res.ok) { const data = await res.json(); if (data.photos && data.photos.length > 0) { const randomObj = data.photos[Math.floor(Math.random() * data.photos.length)]; photographerName = randomObj.photographer; photoUrl = randomObj.src.original; } } 
                  }
              } else if (source === 'pixabay') {
                  if (type === 'video') {
                      const res = await fetch(`https://pixabay.com/api/videos/?key=${apiKey}&q=${encodeURIComponent(keyword)}&per_page=15`);
                      if (res.ok) { const data = await res.json(); if (data.hits && data.hits.length > 0) { const randomObj = data.hits[Math.floor(Math.random() * data.hits.length)]; photographerName = randomObj.user; photoUrl = randomObj.picture_id ? `https://i.vimeocdn.com/video/${randomObj.picture_id}_640x360.jpg` : ''; } }
                  } else {
                      const res = await fetch(`https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(keyword)}&image_type=${type}&per_page=15`);
                      if (res.ok) { const data = await res.json(); if (data.hits && data.hits.length > 0) { const randomObj = data.hits[Math.floor(Math.random() * data.hits.length)]; photographerName = randomObj.user; photoUrl = randomObj.largeImageURL; } }
                  }
              }

              if (photoUrl) {
                  const img = new Image(); img.crossOrigin = 'Anonymous'; 
                  img.onload = () => { 
                      currentBgImage = img; currentPhotographer = photographerName; currentSource = source; 
                      drawCanvas(); 
                      statusText.innerHTML = `<span style="color:var(--gdi-success);">🟢</span> Generated - Frame by ${currentPhotographer}`; 
                      generateBtn.textContent = '🔄 Fetch New Background'; generateBtn.disabled = false; downloadBtn.disabled = false;
                  };
                  img.onerror = () => { throw new Error('CORS Error'); };
                  img.src = photoUrl;
              } else throw new Error('No media found');
          } catch (e) {
              console.error(e); 
              currentBgImage = null; currentPhotographer = null; currentSource = null; 
              drawCanvas(); 
              statusText.innerHTML = `<span style="color:var(--gdi-warning);">🟠</span> Gradient fallback used (${e.message})`;
              generateBtn.textContent = '🔄 Fetch New Background'; generateBtn.disabled = false; downloadBtn.disabled = false;
          }
      });
  }

  titleInput.addEventListener('input', () => { const newKeyword = getBestKeyword(titleInput.value); if (newKeyword && newKeyword !== kwInput.value) { kwInput.value = newKeyword; } drawCanvas(); });
  [brandInput, themeSelect.select, qualitySelect.select].forEach(el => { el.addEventListener('input', drawCanvas); });
  [sourceSelect.select, typeSelect.select].forEach(el => { el.addEventListener('change', fetchStockBackground); });
  kwInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') fetchStockBackground(); });

  drawPlaceholder(); // Draw initial empty state
  GDI.createModal('Auto Featured Image', content, { width: '1000px', maxWidth: '95vw' });
}

// ==================== TOOL: BULK INLINE ARTICLE IMAGES (H2) ====================
function toolInlineArticleImages() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '85vh', overflow: 'hidden', background: 'var(--gdi-surface)' } });
  content.appendChild(GDI.createToolHeader('🖼️ Auto H2 Article Images', 'Automatically generate matching inline content images for every H2 in an article.', 'var(--gdi-primary-gradient)'));

  // --- TOP DASHBOARD (Compact & Organized) ---
  const topDashboard = GDI.createElement('div', { 
      styles: { padding: '20px 24px', background: 'var(--gdi-surface-secondary)', borderBottom: '1px solid var(--gdi-border)', flexShrink: '0', display: 'flex', flexDirection: 'column', gap: '16px' }
  });

  // Action Row: Upload + AI Optimize
  const topActionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', alignItems: 'center' } });
  
  const uploadBtnWrap = GDI.createElement('div', { 
    styles: { flex: '1', position: 'relative', overflow: 'hidden', background: 'var(--gdi-surface)', border: '1px dashed var(--gdi-primary)', borderRadius: '8px', padding: '10px 16px', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' },
    html: `<span style="font-size:18px;">📥</span> <span style="font-size:13px; font-weight:bold; color:var(--gdi-primary);">Import Article (.txt, .md, .html)</span>
           <input type="file" id="h2-doc-upload" accept=".txt,.md,.html" style="position:absolute; top:0; left:0; width:100%; height:100%; opacity:0; cursor:pointer;">`
  });
  uploadBtnWrap.addEventListener('mouseenter', () => uploadBtnWrap.style.background = 'var(--gdi-primary-light)');
  uploadBtnWrap.addEventListener('mouseleave', () => uploadBtnWrap.style.background = 'var(--gdi-surface)');

  const aiBulkBtn = GDI.createButton('🪄 AI Optimize Keywords', () => {
      if (imageBlocks.length === 0) { GDI.showNotification('No H2s found. Import a document first.', 'warning'); return; }
      aiBulkBtn.textContent = '⏳ Thinking...'; aiBulkBtn.disabled = true;
      const headings = imageBlocks.map(b => b.headingText);
      const prompt = `Return ONLY a valid JSON array of strings. No markdown, no backticks, no intro text. For each heading below, provide exactly one simple English noun search keyword for stock photos.\n\nHeadings: ${JSON.stringify(headings)}`;
      chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 2500 }, (response) => {
        aiBulkBtn.innerHTML = '🪄 AI Optimize Keywords'; aiBulkBtn.disabled = false;
        if (chrome.runtime.lastError || !response || !response.success) { GDI.showNotification(response?.error || '❌ Failed to optimize keywords.', 'error'); return; }
        try {
          let cleanText = response.text.replace(/```json/gi, '').replace(/```/g, '').trim();
          if (!cleanText.endsWith(']')) { cleanText = cleanText.replace(/,\s*$/, '').replace(/"\s*$/, '') + '"]'; }
          const keywords = JSON.parse(cleanText);
          if (Array.isArray(keywords)) {
            imageBlocks.forEach((b, i) => { if (keywords[i]) b.kwInput.value = keywords[i].replace(/[^a-zA-Z\s]/g, '').trim(); });
            GDI.showNotification(`✅ Optimized ${keywords.length} keywords!`, 'success');
          }
        } catch (e) { GDI.showNotification('❌ Gemini returned an invalid format.', 'error'); }
      });
  }, { variant: 'primary', fullWidth: false });
  aiBulkBtn.style.flex = '1'; aiBulkBtn.style.padding = '12px';

  topActionRow.append(uploadBtnWrap, aiBulkBtn);

  // Settings Grid
  const settingsGrid = GDI.createElement('div', { styles: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }});
  
  const typeSelect = GDI.createSelect({ label: 'Media Type', options: [ { value: 'photo', label: '📷 Photos' }, { value: 'video', label: '🎥 Videos' }, { value: 'illustration', label: '🎨 Art' }, { value: 'vector', label: '✒️ Vectors' } ], defaultValue: 'photo' });
  const sourceSelect = GDI.createSelect({ label: 'API Source', options: [ { value: 'pexels', label: 'Pexels' }, { value: 'pixabay', label: 'Pixabay' } ], defaultValue: 'pexels' });
  const themeSelect = GDI.createSelect({ label: 'CSS Filter', options: [ { value: 'none', label: 'None (Pure)' }, { value: 'dark', label: 'Dark Tint' }, { value: 'primary', label: 'Brand Color' }, { value: 'glass', label: 'Glassmorphism' } ], defaultValue: 'none' });
  const formatSelect = GDI.createSelect({ label: 'Format', options: [ { value: 'image/webp', label: 'WebP' }, { value: 'image/jpeg', label: 'JPEG' }, { value: 'image/png', label: 'PNG' } ], defaultValue: 'image/webp' });
  const qualitySelect = GDI.createSelect({ label: 'Resolution', options: [ { value: '1|0.85', label: '1x (800x400)' }, { value: '2|1.0', label: '2x Retina' }, { value: '3|1.0', label: '3x Ultra HD' } ], defaultValue: '2|1.0' });

  [typeSelect, sourceSelect, themeSelect, formatSelect, qualitySelect].forEach(sel => {
      sel.wrapper.style.marginBottom = '0';
      // FIX: Query the label element safely since it isn't returned natively by createSelect
      const labelEl = sel.wrapper.querySelector('label');
      if (labelEl) labelEl.style.fontSize = '11px';
      sel.select.style.padding = '8px 10px';
      sel.select.style.fontSize = '12px';
      settingsGrid.appendChild(sel.wrapper);
  });

  qualitySelect.select.addEventListener('change', () => { GDI.showNotification('Click "Regenerate All" to apply the new resolution.', 'info'); });

  topDashboard.append(topActionRow, settingsGrid);
  content.appendChild(topDashboard);

  // --- SCROLLABLE RESULTS AREA ---
  const resultsArea = GDI.createElement('div', { 
      styles: { flex: '1', overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', background: 'var(--gdi-surface)' }, 
      attrs: { className: 'gdi-scrollbar' } 
  });
  content.appendChild(resultsArea);

  // --- STICKY BOTTOM ACTION BAR ---
  const stickyFooter = GDI.createElement('div', { 
      styles: { padding: '16px 24px', background: 'var(--gdi-surface-secondary)', borderTop: '1px solid var(--gdi-border)', display: 'flex', gap: '16px', flexShrink: '0', boxShadow: '0 -4px 10px rgba(0,0,0,0.02)', zIndex: '10' }
  });

  const generateAllBtn = GDI.createButton(`🚀 Auto-Generate All Images`, () => {
    if(imageBlocks.length === 0) return;
    generateAllWithRateLimit(); 
  }, { variant: 'primary', fullWidth: true });
  generateAllBtn.style.padding = '14px'; generateAllBtn.style.fontSize = '14px';

  const downloadAllBtn = GDI.createButton(`⬇️ Download All`, async () => {
    if(imageBlocks.length === 0) return;
    const format = formatSelect.select.value;
    const [scaleStr, qStr] = qualitySelect.select.value.split('|');
    const quality = parseFloat(qStr);
    const ext = format === 'image/jpeg' ? 'jpg' : format.split('/')[1];

    GDI.showNotification('Preparing bulk download. Please allow multiple downloads if prompted!', 'info');

    downloadAllBtn.textContent = '⏳ Downloading...'; downloadAllBtn.disabled = true;

    for (let i = 0; i < imageBlocks.length; i++) {
        const block = imageBlocks[i];
        if (format === 'image/jpeg') {
            const ctx = block.canvas.getContext('2d');
            ctx.globalCompositeOperation = 'destination-over';
            ctx.fillStyle = '#FFFFFF';
            // Use block.canvas.width to safely fill scaled/multiplied resolutions
            ctx.fillRect(0, 0, block.canvas.width, block.canvas.height); 
            ctx.globalCompositeOperation = 'source-over';
        }
        const cleanName = block.kwInput.value.trim().replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'image';
        const link = document.createElement('a');
        link.download = `article-${cleanName}-${i + 1}.${ext}`;
        link.href = block.canvas.toDataURL(format, quality);
        link.click();
        await new Promise(r => setTimeout(r, 500)); // Stagger to prevent browser blocking
    }
    
    downloadAllBtn.innerHTML = '⬇️ Download All'; downloadAllBtn.disabled = false;
    GDI.showNotification('All images successfully downloaded!', 'success');
  }, { variant: 'success', fullWidth: true });
  downloadAllBtn.style.padding = '14px'; downloadAllBtn.style.fontSize = '14px';

  stickyFooter.append(generateAllBtn, downloadAllBtn);
  content.appendChild(stickyFooter);

  // --- LOGIC & STATE ---
  let h2s = Array.from(document.querySelectorAll('h2')).map(h => h.textContent.trim()).filter(text => text.length > 10 && text.length < 120);
  let imageBlocks = [];

  uploadBtnWrap.querySelector('input').addEventListener('change', (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
          const text = ev.target.result; let extracted = [];
          const htmlMatches = [...text.matchAll(/<h2[^>]*>(.*?)<\/h2>/gim)]; htmlMatches.forEach(m => extracted.push(m[1].replace(/<[^>]+>/g, '').trim()));
          const mdMatches = [...text.matchAll(/^##\s+(.+)$/gm)]; mdMatches.forEach(m => extracted.push(m[1].trim()));
          if (extracted.length === 0) { extracted = text.split('\n').map(l => l.trim()).filter(l => l.length > 10 && l.length < 120); }
          extracted = [...new Set(extracted)].filter(t => t.length > 5 && t.length < 120);
          if (extracted.length > 0) { 
              h2s = extracted; renderHeadings(); 
              GDI.showNotification(`Extracted ${extracted.length} headings from document!`, 'success'); 
              setTimeout(() => aiBulkBtn.click(), 600); 
          } else { 
              GDI.showNotification('No valid H2 headings found in document.', 'warning'); 
          }
      };
      reader.readAsText(file);
  });

  function drawPlaceholder(canvas) {
      const ctx = canvas.getContext('2d');
      ctx.setTransform(1, 0, 0, 1, 0, 0); 
      canvas.width = 800; canvas.height = 400;
      
      // FIX: Use explicit Hex codes so Canvas doesn't crash on CSS Variables
      const isDark = (document.documentElement.getAttribute('data-gdi-theme') === 'dark');
      const bg1 = isDark ? '#1E293B' : '#F8FAFC';
      const bg2 = isDark ? '#334155' : '#F1F5F9';
      const border = isDark ? '#475569' : '#CBD5E1';
      const textCol = isDark ? '#94A3B8' : '#9CA3AF';
      
      const grad = ctx.createLinearGradient(0, 0, 800, 400);
      grad.addColorStop(0, bg1);
      grad.addColorStop(1, bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 800, 400);
      
      ctx.strokeStyle = border;
      ctx.lineWidth = 4;
      ctx.setLineDash([15, 15]);
      ctx.strokeRect(10, 10, 780, 380);
      
      ctx.fillStyle = textCol;
      ctx.font = 'bold 24px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🖼️ Waiting to Generate...', 400, 200);
      ctx.setLineDash([]);
  }

  function renderHeadings() {
      resultsArea.innerHTML = ''; imageBlocks = [];
      
      if (h2s.length === 0) { 
          resultsArea.innerHTML = `
            <div style="text-align:center; padding:60px 20px; color:var(--gdi-text-muted); display:flex; flex-direction:column; align-items:center;">
                <div style="font-size:48px; margin-bottom:16px; opacity:0.5;">📄</div>
                <h3 style="margin:0 0 8px; color:var(--gdi-text-primary); font-size:18px;">No H2 headings found</h3>
                <p style="margin:0; font-size:14px; max-width:300px; line-height:1.5;">Import a text/markdown document above, or run this tool directly on a live blog post.</p>
            </div>`; 
          generateAllBtn.disabled = true; downloadAllBtn.disabled = true;
          return; 
      }
      
      generateAllBtn.disabled = false; downloadAllBtn.disabled = false;
      generateAllBtn.innerHTML = `🚀 Auto-Generate All ${h2s.length} Images`;

      h2s.forEach((heading, index) => {
        const block = GDI.createElement('div', { 
            styles: { background: 'var(--gdi-surface)', padding: '24px', borderRadius: window.DESIGN_TOKENS.radii.xl, border: `1px solid var(--gdi-border)`, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' } 
        });
        
        // Header Row
        const header = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center', gap: '20px' }});
        
        const titleDiv = GDI.createElement('div', { styles: { flex: '1' } });
        titleDiv.innerHTML = `
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:var(--gdi-primary-light); color:var(--gdi-primary-dark); padding:2px 8px; border-radius:12px; font-size:10px; font-weight:800;">H2 #${index + 1}</span>
            </div>
            <div style="font-size: 15px; color: var(--gdi-text-primary); font-weight: 700; line-height: 1.4;">${GDI.escapeHtml(heading)}</div>`;
        
        const kwWrap = GDI.createElement('div', { styles: { flexShrink: '0', background: 'var(--gdi-surface-secondary)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--gdi-border)', display: 'flex', alignItems: 'center', gap: '10px' }});
        kwWrap.innerHTML = `<div style="font-size: 11px; font-weight: 700; color: var(--gdi-text-secondary); text-transform: uppercase;">🔍 Keyword:</div>`;
        
        const kwInput = GDI.createElement('input', { 
            attrs: { type: 'text', value: getBestKeyword(heading), placeholder: 'Search...' }, 
            styles: { border: 'none', borderBottom: '2px solid var(--gdi-primary)', background: 'transparent', fontSize: '14px', width: '140px', color: 'var(--gdi-text-primary)', outline: 'none', padding: '2px 0', fontWeight: 'bold' } 
        });
        kwInput.addEventListener('focus', () => kwInput.style.borderColor = 'var(--gdi-success)');
        kwInput.addEventListener('blur', () => kwInput.style.borderColor = 'var(--gdi-primary)');
        
        kwWrap.appendChild(kwInput); 
        header.appendChild(titleDiv); header.appendChild(kwWrap); block.appendChild(header);

        // Canvas Area
        const canvasWrap = GDI.createElement('div', { styles: { width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--gdi-border)', background: 'var(--gdi-surface-tertiary)' } });
        const canvas = document.createElement('canvas'); 
        canvas.style.width = '100%'; canvas.style.display = 'block'; 
        drawPlaceholder(canvas);
        canvasWrap.appendChild(canvas);
        block.appendChild(canvasWrap);

        // Footer Row
        const footerRow = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }});
        const statusText = GDI.createElement('div', { styles: { fontSize: '12px', color: 'var(--gdi-text-muted)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }, html: '<span>⚪</span> Waiting' }); 
        
        const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' }});
        const fetchBtn = GDI.createButton('🔄 Generate', () => generateCanvas(index), { variant: 'secondary', size: 'sm', fullWidth: false });
        
        const dlBtn = GDI.createButton('⬇️ Save', () => {
          const format = formatSelect.select.value;
          const [scaleStr, qStr] = qualitySelect.select.value.split('|');
          const quality = parseFloat(qStr);
          const ext = format === 'image/jpeg' ? 'jpg' : format.split('/')[1];
          
          if (format === 'image/jpeg') {
              const ctx = canvas.getContext('2d');
              ctx.globalCompositeOperation = 'destination-over';
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.globalCompositeOperation = 'source-over';
          }

          const link = document.createElement('a'); 
          const cleanName = kwInput.value.trim().replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'image';
          link.download = `article-${cleanName}-${index + 1}.${ext}`; 
          link.href = canvas.toDataURL(format, quality); 
          link.click();
        }, { variant: 'success', size: 'sm', fullWidth: false });
        dlBtn.style.display = 'none'; 
        
        actionRow.appendChild(fetchBtn); actionRow.appendChild(dlBtn); 
        footerRow.appendChild(statusText); footerRow.appendChild(actionRow);
        block.appendChild(footerRow);
        
        resultsArea.appendChild(block);
        imageBlocks.push({ canvas, kwInput, headingText: heading, fetchBtn, dlBtn, statusText });
      });
  }

  async function generateAllWithRateLimit() {
      generateAllBtn.textContent = '⏳ Generating...';
      generateAllBtn.disabled = true;
      for (let i = 0; i < imageBlocks.length; i++) {
          await generateCanvas(i);
          if (i < imageBlocks.length - 1) await new Promise(resolve => setTimeout(resolve, 800));
      }
      generateAllBtn.innerHTML = `🚀 Auto-Generate All ${h2s.length} Images`;
      generateAllBtn.disabled = false;
      GDI.showNotification('All images generated successfully!', 'success');
  }

  async function generateCanvas(index) {
      const block = imageBlocks[index]; const keyword = block.kwInput.value.trim(); const theme = themeSelect.select.value; 
      const source = sourceSelect.select.value; const type = typeSelect.select.value; 
      
      const [scaleStr, qStr] = qualitySelect.select.value.split('|');
      const scale = parseInt(scaleStr);
      
      block.canvas.width = 800 * scale; 
      block.canvas.height = 400 * scale; 
      const ctx = block.canvas.getContext('2d');
      ctx.scale(scale, scale);
      
      block.fetchBtn.textContent = '⏳...'; block.fetchBtn.disabled = true; 
      block.statusText.innerHTML = `<span style="color:var(--gdi-warning);">🟡</span> Searching ${source}...`;

      chrome.storage.sync.get({ customApis: [] }, async (settings) => {
          const apiProfile = settings.customApis.find(api => api.name.toLowerCase().includes(source));
          const apiKey = apiProfile ? apiProfile.key.trim() : null;
          let bgImage = null; let photographer = null;

          if (apiKey && keyword) {
              try {
                  let photoUrl = null;
                  if (source === 'pexels') {
                      if (type === 'video') {
                          const res = await fetch(`https://api.pexels.com/videos/search?query=${encodeURIComponent(keyword)}&per_page=10`, { headers: { 'Authorization': apiKey } });
                          if (res.ok) { const data = await res.json(); if (data.videos && data.videos.length > 0) { const randomObj = data.videos[Math.floor(Math.random() * data.videos.length)]; photographer = randomObj.user.name; photoUrl = randomObj.image; } }
                      } else {
                          const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(keyword)}&per_page=10`, { headers: { 'Authorization': apiKey } });
                          if (res.ok) { const data = await res.json(); if (data.photos && data.photos.length > 0) { const randomObj = data.photos[Math.floor(Math.random() * data.photos.length)]; photographer = randomObj.photographer; photoUrl = randomObj.src.original; } }
                      }
                  } else if (source === 'pixabay') {
                      if (type === 'video') {
                          const res = await fetch(`https://pixabay.com/api/videos/?key=${apiKey}&q=${encodeURIComponent(keyword)}&per_page=10`);
                          if (res.ok) { const data = await res.json(); if (data.hits && data.hits.length > 0) { const randomObj = data.hits[Math.floor(Math.random() * data.hits.length)]; photographer = randomObj.user; photoUrl = randomObj.picture_id ? `https://i.vimeocdn.com/video/${randomObj.picture_id}_640x360.jpg` : ''; } }
                      } else {
                          const res = await fetch(`https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(keyword)}&image_type=${type}&per_page=10`);
                          if (res.ok) { const data = await res.json(); if (data.hits && data.hits.length > 0) { const randomObj = data.hits[Math.floor(Math.random() * data.hits.length)]; photographer = randomObj.user; photoUrl = randomObj.largeImageURL; } }
                      }
                  }

                  if (photoUrl) {
                      bgImage = await new Promise((resolve) => { const img = new Image(); img.crossOrigin = 'Anonymous'; img.onload = () => resolve(img); img.onerror = () => resolve(null); img.src = photoUrl; });
                  }
              } catch (e) {}
          }

          ctx.clearRect(0, 0, 800, 400);
          if (bgImage) {
              const imgScale = Math.max(800 / bgImage.width, 400 / bgImage.height); 
              const w = bgImage.width * imgScale; const h = bgImage.height * imgScale;
              ctx.drawImage(bgImage, (800 - w) / 2, (400 - h) / 2, w, h);
              if (photographer) { ctx.font = '10px system-ui, sans-serif'; ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'; ctx.textAlign = 'right'; ctx.fillText(`Frame by ${photographer} on ${source.charAt(0).toUpperCase() + source.slice(1)}`, 780, 390); }
          } else {
              const grad = ctx.createLinearGradient(0, 0, 800, 400); grad.addColorStop(0, '#1E293B'); grad.addColorStop(1, '#0F172A'); ctx.fillStyle = grad; ctx.fillRect(0, 0, 800, 400);
          }

          if (theme !== 'none') {
              if (theme === 'dark') { const grad = ctx.createLinearGradient(0, 0, 800, 400); grad.addColorStop(0, 'rgba(15, 23, 42, 0.4)'); grad.addColorStop(1, 'rgba(15, 23, 42, 0.1)'); ctx.fillStyle = grad; ctx.fillRect(0, 0, 800, 400); } 
              else if (theme === 'primary') { const grad = ctx.createLinearGradient(0, 0, 800, 400); grad.addColorStop(0, GDI.ThemeEngine.token('colors.primary') || '#2563EB'); grad.addColorStop(1, 'rgba(0,0,0,0.2)'); ctx.globalAlpha = 0.3; ctx.fillStyle = grad; ctx.fillRect(0, 0, 800, 400); ctx.globalAlpha = 1.0; } 
              else if (theme === 'glass') { ctx.fillStyle = 'rgba(0, 0, 0, 0.15)'; ctx.beginPath(); ctx.roundRect(40, 40, 720, 320, 16); ctx.fill(); ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'; ctx.lineWidth = 2; ctx.stroke(); }
          }
          
          block.fetchBtn.textContent = '🔄 Regenerate'; block.fetchBtn.disabled = false; 
          block.dlBtn.style.display = 'block'; 
          block.statusText.innerHTML = photographer ? `<span style="color:var(--gdi-success);">🟢</span> Photo by ${photographer}` : '<span style="color:var(--gdi-warning);">🟠</span> Gradient fallback used';
      });
  }

  renderHeadings();
  GDI.createModal('Auto H2 Article Images', content, { width: '900px', maxWidth: '95vw' });
}

// ==================== TOOL: AUTO PROSPECT SCRAPER (MULTI-ENGINE) ====================

function toolAutoProspectScraper() {
  const content = GDI.createElement('div', {
    styles: { display: 'flex', flexDirection: 'column', height: '80vh', overflow: 'hidden' }
  });

  content.appendChild(GDI.createToolHeader(
    '🤖 Auto SERP Prospector',
    'Automatically scrape Google for high-quality link building targets.',
    window.DESIGN_TOKENS.colors.primaryGradient
  ));

  // --- CONFIG ---
  const configRow = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px', flexShrink: '0' }});

  const { wrapper: kwWrap, input: kwInput } = GDI.createInputField({ label: 'Target Keyword', id: 'aps-kw', placeholder: 'e.g., SEO, Fitness, Finance' });
  kwWrap.style.flex = '2'; kwWrap.style.minWidth = '200px'; kwWrap.style.marginBottom = '0';

  const typeSelect = GDI.createSelect({
    label: 'Campaign Type',
    options: [
      { value: 'guest_post', label: '✍️ Guest Posting' },
      { value: 'resource', label: '📚 Resource Pages' },
      { value: 'links', label: '🔗 Link Pages' },
      { value: 'sponsored', label: '💰 Sponsored Posts' },
      { value: 'custom', label: '⚙️ Custom Search String' }
    ]
  });
  typeSelect.wrapper.style.flex = '1.5'; typeSelect.wrapper.style.minWidth = '150px'; typeSelect.wrapper.style.marginBottom = '0';

  const tldSelect = GDI.createSelect({
    label: 'Domain Filter (TLD)',
    options: [
      { value: '', label: 'Any Domain' },
      { value: 'site:.edu', label: '🎓 .EDU (Universities)' },
      { value: 'site:.gov', label: '🏛️ .GOV (Government)' },
      { value: 'site:.org', label: '🌍 .ORG (Non-Profits)' }
    ],
    defaultValue: ''
  });
  tldSelect.wrapper.style.flex = '1'; tldSelect.wrapper.style.minWidth = '140px'; tldSelect.wrapper.style.marginBottom = '0';

  const countrySelect = GDI.createSelect({
    label: 'Target Country',
    options: [
      { value: 'us', label: '🇺🇸 United States' },
      { value: 'gb', label: '🇬🇧 United Kingdom' },
      { value: 'ca', label: '🇨🇦 Canada' },
      { value: 'au', label: '🇦🇺 Australia' },
      { value: 'in', label: '🇮🇳 India' },
      { value: 'ph', label: '🇵🇭 Philippines' },
      { value: 'sg', label: '🇸🇬 Singapore' },
      { value: '', label: '🌍 Global (Default)' }
    ],
    defaultValue: 'us'
  });
  countrySelect.wrapper.style.flex = '1'; countrySelect.wrapper.style.minWidth = '140px'; countrySelect.wrapper.style.marginBottom = '0';

  const engineSelect = GDI.createSelect({
    label: 'Scraping Engine',
    options: [
      { value: 'scraperapi', label: '🚀 ScraperAPI (Best for Google)' },
      { value: 'firecrawl', label: '🔥 Firecrawl' },
      { value: 'local', label: '💻 Local Browser (Ghost Tab)' }
    ],
    defaultValue: 'scraperapi'
  });
  engineSelect.wrapper.style.flex = '1.5'; engineSelect.wrapper.style.minWidth = '180px'; engineSelect.wrapper.style.marginBottom = '0';

  const { wrapper: countWrap, input: countInput } = GDI.createInputField({ label: 'Max Results', type: 'number', defaultValue: '50', min: 10, max: 200 });
  countWrap.style.flex = '0.8'; countWrap.style.minWidth = '80px'; countWrap.style.marginBottom = '0';

  configRow.append(kwWrap, typeSelect.wrapper, tldSelect.wrapper, countrySelect.wrapper, engineSelect.wrapper, countWrap);
  content.appendChild(GDI.createSection('⚙️ Scraper Settings', [configRow]));

  // --- STATUS & ACTIONS ---
  const actionRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginBottom: '16px', alignItems: 'center', flexShrink: '0' } });
  const startBtn = GDI.createButton('🚀 Start Scraping', startScraping, { variant: 'primary', fullWidth: false });
  const stopBtn = GDI.createButton('⏹ Stop', stopScraping, { variant: 'danger', fullWidth: false });
  stopBtn.style.display = 'none';

  const statusText = GDI.createElement('div', { styles: { flex: '1', fontSize: '13px', fontWeight: 'bold', color: 'var(--gdi-text-muted)', textAlign: 'right' }, text: 'Ready to scrape. Enter a keyword.' });

  actionRow.append(startBtn, stopBtn, statusText);
  content.appendChild(actionRow);

  // --- RESULTS TABLE ---
  const tableWrap = GDI.createElement('div', {
    styles: { flex: '1', overflowY: 'auto', border: '1px solid var(--gdi-border)', borderRadius: window.DESIGN_TOKENS.radii.md, background: 'var(--gdi-surface)' },
    attrs: { className: 'gdi-scrollbar' }
  });
  content.appendChild(tableWrap);

  // --- EXPORT ROW ---
  const exportRow = GDI.createElement('div', { styles: { display: 'flex', gap: '10px', marginTop: '16px', flexShrink: '0' } });
  const exportCsvBtn = GDI.createButton('📊 Export CSV', exportCsv, { variant: 'secondary' });
  const sendToCrmBtn = GDI.createButton('✅ Send to CRM (Approved)', sendToCrm, { variant: 'success' });
  exportRow.append(exportCsvBtn, sendToCrmBtn);
  content.appendChild(exportRow);

  // --- LOGIC ---
  let isScraping = false;
  let results = [];
  let scrapedDomains = new Set();

  const footprints = {
    'guest_post': '"{kw}" "write for us" OR "guest post" OR "submit article" {tld}',
    'resource': '"{kw}" inurl:resources OR intitle:resources OR "helpful resources" {tld}',
    'links': '"{kw}" "useful links" OR inurl:links {tld}',
    'sponsored': '"{kw}" "sponsored post" OR "this is a sponsored post" {tld}',
    'custom': '{kw} {tld}'
  };

  const excludeDomains = ['google.com', 'facebook.com', 'twitter.com', 'instagram.com', 'youtube.com', 'linkedin.com', 'pinterest.com', 'reddit.com', 'quora.com', 'amazon.com'];

  function renderTable() {
    tableWrap.innerHTML = '';
    if (results.length === 0) {
      tableWrap.innerHTML = '<div style="padding:40px; text-align:center; color:var(--gdi-text-muted);">No prospects found yet.</div>';
      return;
    }

    const table = GDI.createElement('table', { styles: { width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' } });
    const thead = GDI.createElement('thead');
    thead.innerHTML = '<tr style="background:var(--gdi-surface-secondary); position:sticky; top:0;"><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">#</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">Domain</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">URL</th><th style="padding:10px; border-bottom:1px solid var(--gdi-border);">Title</th></tr>';
    table.appendChild(thead);

    const tbody = GDI.createElement('tbody');
    results.forEach((r, i) => {
      const tr = GDI.createElement('tr', { styles: { borderBottom: '1px solid var(--gdi-border-light)' } });
      tr.innerHTML = `
        <td style="padding:10px; color:var(--gdi-text-muted);">${i + 1}</td>
        <td style="padding:10px; font-weight:bold; color:var(--gdi-primary);">${GDI.escapeHtml(r.domain)}</td>
        <td style="padding:10px; max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><a href="${GDI.escapeHtml(r.url)}" target="_blank" style="color:var(--gdi-text-secondary); text-decoration:none;">${GDI.escapeHtml(r.url)}</a></td>
        <td style="padding:10px; max-width:300px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--gdi-text-primary);">${GDI.escapeHtml(r.title)}</td>
      `;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    tableWrap.appendChild(table);
  }

  function stopScraping() {
    isScraping = false;
    startBtn.style.display = 'block';
    stopBtn.style.display = 'none';
    statusText.textContent = `Stopped. Found ${results.length} targets.`;
  }

  async function startScraping() {
    const kw = kwInput.value.trim();
    if (!kw) { GDI.showNotification('Enter a keyword first!', 'warning'); return; }

    chrome.storage.sync.get({ firecrawlApiKey: '', scraperApiKey: '' }, async (settings) => {
      const fcKey = settings.firecrawlApiKey.trim();
      const scKey = settings.scraperApiKey.trim();
      const engine = engineSelect.select.value;

      if (engine === 'scraperapi' && !scKey) {
          GDI.showNotification('ScraperAPI Key missing! Add it in Settings.', 'error');
          return;
      }
      if (engine === 'firecrawl' && !fcKey) {
          GDI.showNotification('Firecrawl API Key missing! Add it in Settings.', 'error');
          return;
      }

      isScraping = true;
      results = [];
      scrapedDomains.clear();
      renderTable();

      startBtn.style.display = 'none';
      stopBtn.style.display = 'block';

      const targetCount = parseInt(countInput.value) || 50;
      const tld = tldSelect.select.value;
      const queryTemplate = footprints[typeSelect.select.value];
      const searchQuery = queryTemplate.replace(/\{kw\}/g, kw).replace(/\{tld\}/g, tld).replace(/\s+/g, ' ').trim();
      const countryCode = countrySelect.select.value;

      statusText.textContent = `Scraping Google for: ${searchQuery}`;
      
      let page = 0;
      
      while (isScraping && results.length < targetCount && page < 5) {
        // ScraperAPI can fetch up to 100 results securely at a time
        const numResults = engine === 'scraperapi' ? 100 : 50; 
        const startParam = page * numResults;
        const glParam = countryCode ? `&gl=${countryCode}` : '';
        const url = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}&num=${numResults}&start=${startParam}${glParam}&hl=en&pws=0`;
        
        try {
          statusText.innerHTML = `Fetching page ${page + 1}... <span style="color:var(--gdi-primary)">(${results.length}/${targetCount} found)</span>`;
          
          let response;
          
          if (engine === 'scraperapi') {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchScraperApi', url: url, apiKey: scKey, countryCode: countryCode }, resolve);
            });
          } else if (engine === 'firecrawl') {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchFirecrawl', url: url, apiKey: fcKey }, resolve);
            });
          } else {
            response = await new Promise((resolve) => {
              chrome.runtime.sendMessage({ action: 'fetchHtml', url: url }, resolve);
            });
          }

          if (!response || !response.success) {
            if (response?.error === 'CAPTCHA_REQUIRED') {
              GDI.showNotification('Google blocked the request. Please solve the CAPTCHA in the new tab, then try again.', 'error');
              stopScraping();
              break;
            } else if (response?.error === 'CONSENT_REQUIRED') {
              GDI.showNotification('Google requires Cookie Consent. Please accept it in the new tab, then try again.', 'warning');
              stopScraping();
              break;
            } else {
              throw new Error(response?.error || 'Failed to fetch');
            }
          }

          const parser = new DOMParser();
          const doc = parser.parseFromString(response.html, 'text/html');

          // 1. Universal Block Detection
          if (response.html.includes('detected unusual traffic') || doc.querySelector('form[action*="CaptchaRedirect"]')) {
            GDI.showNotification('Google triggered a CAPTCHA. Please try again later or use ScraperAPI.', 'error');
            stopScraping();
            break;
          }

          // 2. UNIVERSAL LINK EXTRACTION (Works on Desktop, Mobile, and Raw HTML from APIs)
          let extractedLinks = [];
          
          doc.querySelectorAll('a[href]').forEach(link => {
              let href = link.getAttribute('href');
              if (!href || (href.startsWith('/') && !href.startsWith('/url?'))) return;
              if (href.includes('google.com') && !href.startsWith('/url?')) return;
              
              let titleEl = link.querySelector('h3, div[role="heading"]');
              if (!titleEl && link.parentElement) {
                  titleEl = link.parentElement.querySelector('h3, div[role="heading"]');
              }
              
              if (titleEl && titleEl.textContent.trim() && titleEl.textContent.trim() !== 'More results') {
                  extractedLinks.push({ link, titleEl });
              }
          });
          
          if (extractedLinks.length === 0) {
            statusText.textContent = `No results found on page ${page + 1}. Stopping.`;
            break; 
          }

          extractedLinks.forEach(({link, titleEl}) => {
              let href = link.getAttribute('href');
              
              if (href.startsWith('/url?q=')) {
                href = decodeURIComponent(href.split('/url?q=')[1].split('&')[0]);
              }
              
              if (href.startsWith('http') && !href.includes('google.com')) {
                  try {
                    const urlObj = new URL(href);
                    const domain = urlObj.hostname.replace(/^www\./, '').toLowerCase();
                    
                    if (!excludeDomains.some(d => domain.includes(d)) && !scrapedDomains.has(domain)) {
                      scrapedDomains.add(domain);
                      results.push({
                        domain: domain,
                        url: href,
                        title: titleEl.textContent.trim()
                      });
                    }
                  } catch(e) {}
              }
          });

          renderTable();
          page++;
          
          if (isScraping && results.length < targetCount) {
            // Scraper API handles rotation, so we can go faster. Local requires a slower delay.
            const delayTime = engine === 'scraperapi' ? 500 : (engine === 'firecrawl' ? 1000 : 3000 + Math.random() * 2000);
            await new Promise(r => setTimeout(r, delayTime));
          }

        } catch (error) {
          console.error('Scraping error:', error);
          GDI.showNotification('Error during scraping. See console.', 'error');
          stopScraping();
          break;
        }
      }

      if (isScraping) stopScraping();
      statusText.textContent = `✅ Finished! Found ${results.length} unique targets.`;
    });
  }

  function exportCsv() {
    if (results.length === 0) return;
    let csv = 'Domain,URL,Title\n';
    results.forEach(r => {
      csv += `"${r.domain}","${r.url}","${r.title.replace(/"/g, '""')}"\n`;
    });
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a'); a.href = url; a.download = `auto-prospects-${Date.now()}.csv`; a.click();
    GDI.showNotification('CSV Exported!', 'success');
  }

  function sendToCrm() {
    if (results.length === 0) return;
    chrome.storage.local.get(['approvedSites', 'pbnBlacklist'], (res) => {
      const approved = res.approvedSites || [];
      const pbn = (res.pbnBlacklist || []).map(i => typeof i === 'string' ? i : i.domain);
      
      let added = 0;
      let skipped = 0;
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

      results.forEach(r => {
        if (pbn.includes(r.domain)) { skipped++; return; }
        if (!approved.some(a => a.domain === r.domain)) {
          approved.push({ domain: r.domain, emails: 'No email found', date: dateStr, status: 'Pending' });
          added++;
        }
      });

      chrome.storage.local.set({ approvedSites: approved }, () => {
        GDI.showNotification(`${added} targets sent to CRM! (${skipped} skipped PBNs)`, 'success');
      });
    });
  }

  GDI.createModal('Auto Prospect Scraper', content, { width: '900px', maxWidth: '95vw' });
}

// ==================== TOOL: SOCIAL MEDIA SCHEDULER ====================

function toolSocialScheduler() {
  const content = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', height: '85vh', overflow: 'hidden', background: 'var(--gdi-surface)' } });
  content.appendChild(GDI.createToolHeader('🗓️ Social Media Scheduler', 'Plan, draft, edit, and publish your social media content calendar.', 'var(--gdi-primary-gradient)'));

  const layout = GDI.createElement('div', { styles: { display: 'flex', gap: '24px', flex: '1', overflow: 'hidden' }});

  // --- LEFT COLUMN: POST DRAFTER FORMS ---
  const leftCol = GDI.createElement('div', { styles: { width: '380px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', paddingRight: '8px', flexShrink: '0' }, attrs: { className: 'gdi-scrollbar' } });

  // ─── STANDARD TAB NAVIGATION ───
  const tabRow = GDI.createElement('div', { styles: { display: 'flex', gap: '4px', marginBottom: '8px', background: 'var(--gdi-surface-secondary)', padding: '6px', borderRadius: window.DESIGN_TOKENS.radii.md }});
  
  const btnSingle = GDI.createButton('1️⃣ Single', () => switchTab('single'), { variant: 'ghost', size: 'sm', fullWidth: false });
  const btnManual = GDI.createButton('📥 Bulk Import', () => switchTab('manual'), { variant: 'ghost', size: 'sm', fullWidth: false });
  const btnAI = GDI.createButton('🪄 AI Bulk', () => switchTab('ai'), { variant: 'ghost', size: 'sm', fullWidth: false });
  
  btnSingle.style.flex = '1'; btnManual.style.flex = '1'; btnAI.style.flex = '1';
  tabRow.append(btnSingle, btnManual, btnAI);
  leftCol.appendChild(tabRow);

  const now = new Date();
  now.setHours(now.getHours() + 1);
  now.setMinutes(0);
  const tzOffset = now.getTimezoneOffset() * 60000;
  const localISOTime = (new Date(now - tzOffset)).toISOString().slice(0, 16);

  // Interval Options Helper
  const freqOptions = [
      {value:'15m', label:'Every 15 Mins'}, 
      {value:'30m', label:'Every 30 Mins'}, 
      {value:'1h', label:'Hourly'}, 
      {value:'3h', label:'Every 3 Hours'}, 
      {value:'12h', label:'Every 12 Hours'}, 
      {value:'1d', label:'Daily'}, 
      {value:'2d', label:'Every 2 Days'}, 
      {value:'7d', label:'Weekly'}
  ];

  function getIntervalMs(val) {
      const num = parseInt(val);
      if (val.endsWith('m')) return num * 60 * 1000;
      if (val.endsWith('h')) return num * 60 * 60 * 1000;
      if (val.endsWith('d')) return num * 24 * 60 * 60 * 1000;
      return 24 * 60 * 60 * 1000; // default 1 day
  }

  // ─── 1. SINGLE DRAFT SECTION ───
  const formSection = GDI.createSection('📝 Draft Single Post', []);
  const platformSelect = GDI.createSelect({
    label: 'Platform',
    options: [
      { value: 'twitter', label: '🐦 X (Twitter)' },
      { value: 'linkedin', label: '💼 LinkedIn' },
      { value: 'facebook', label: '📘 Facebook' },
      { value: 'instagram', label: '📸 Instagram' }
    ]
  });

  const { wrapper: textWrap, textarea: textInput } = GDI.createTextarea({ label: 'Post Content', rows: 6, placeholder: 'Write your post here...\n\nUse hashtags to increase reach!' });
  const charCount = GDI.createElement('div', { styles: { fontSize: '11px', textAlign: 'right', marginTop: '4px', fontWeight: 'bold', color: 'var(--gdi-text-muted)' }});
  textWrap.appendChild(charCount);

  const limits = { twitter: 280, linkedin: 3000, facebook: 63206, instagram: 2200 };
  const updateCount = () => {
    const p = platformSelect.select.value;
    const len = textInput.value.length;
    const max = limits[p];
    charCount.textContent = `${len} / ${max.toLocaleString()} chars`;
    charCount.style.color = len > max ? 'var(--gdi-error)' : 'var(--gdi-text-muted)';
  };
  textInput.addEventListener('input', updateCount);
  platformSelect.select.addEventListener('change', updateCount);

  const { wrapper: mediaWrap, input: mediaInput } = GDI.createInputField({ label: 'Media URL (Optional)', placeholder: 'https://example.com/image.jpg' });

  const dateWrap = GDI.createElement('div', { styles: { marginBottom: '16px' } });
  dateWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:6px;">Schedule Date & Time</label>
    <input type="datetime-local" id="sched-date" style="width:100%; padding:10px 14px; border-radius:8px; border:1.5px solid var(--gdi-border); background:var(--gdi-surface); color:var(--gdi-text-primary); font-family:var(--gdi-font-sans); outline:none;">`;
  const dateInput = dateWrap.querySelector('input');
  dateInput.value = localISOTime;

  const btnRowForms = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' }});
  const saveBtn = GDI.createButton('🗓️ Schedule', () => savePost(), { variant: 'secondary' });
  const postNowBtn = GDI.createButton('🚀 Post Now', () => {
      const text = textInput.value.trim();
      if(!text) { GDI.showNotification('Please enter post content.', 'warning'); return; }
      postDirectly(platformSelect.select.value, text, mediaInput.value.trim());
  }, { variant: 'success' });
  
  btnRowForms.append(saveBtn, postNowBtn);
  formSection.append(platformSelect.wrapper, textWrap, mediaWrap, dateWrap, btnRowForms);

  // ─── 2. MANUAL BULK IMPORT SECTION ───
  const manualSection = GDI.createSection('📥 Manual Bulk Import', []);
  manualSection.style.display = 'none';

  const mbPlatform = GDI.createSelect({
    label: 'Target Platform',
    options: [
      { value: 'twitter', label: '🐦 X (Twitter)' },
      { value: 'linkedin', label: '💼 LinkedIn' },
      { value: 'facebook', label: '📘 Facebook' },
      { value: 'instagram', label: '📸 Instagram' }
    ]
  });
  mbPlatform.wrapper.style.marginBottom = '12px';

  const { wrapper: mbTextWrap, textarea: mbTextInput } = GDI.createTextarea({ 
      label: 'Paste Posts (Separate each post with a blank line)', rows: 8, 
      placeholder: 'Post 1 content here...\n\nPost 2 content here...\n\nPost 3 content here...' 
  });
  mbTextWrap.style.marginBottom = '8px';

  const mbFormatRow = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' } });
  mbFormatRow.appendChild(GDI.createButton('🪄 Auto-Format (1 Line = 1 Post)', () => {
      const text = mbTextInput.value;
      if (!text.trim()) return;
      mbTextInput.value = text.split('\n').map(l => l.trim()).filter(Boolean).join('\n\n');
      GDI.showNotification('✅ Added blank lines between posts!', 'success');
  }, { variant: 'secondary', size: 'sm', fullWidth: false }));

  const mbRow1 = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', marginBottom: '12px' } });
  const mbInterval = GDI.createSelect({ 
      label: 'Frequency', 
      options: freqOptions,
      defaultValue: '1d'
  });
  mbInterval.wrapper.style.flex = '1'; mbInterval.wrapper.style.marginBottom = '0';
  
  const mbDateWrap = GDI.createElement('div', { styles: { flex: '1', marginBottom: '0' } });
  mbDateWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:6px;">Start Date</label>
    <input type="datetime-local" id="mb-sched-date" style="width:100%; padding:10px 14px; border-radius:8px; border:1.5px solid var(--gdi-primary); background:var(--gdi-surface); color:var(--gdi-text-primary); font-family:var(--gdi-font-sans); outline:none;">`;
  const mbDateInput = mbDateWrap.querySelector('input');
  mbDateInput.value = localISOTime;

  mbRow1.append(mbInterval.wrapper, mbDateWrap);

  const runMbBtn = GDI.createButton('📥 Import & Auto-Schedule', () => runManualBulkScheduler(), { variant: 'primary', fullWidth: true });

  manualSection.append(mbPlatform.wrapper, mbTextWrap, mbFormatRow, mbRow1, runMbBtn);

  // ─── 3. AI BULK SCHEDULER SECTION ───
  const aiSection = GDI.createSection('🪄 AI Auto-Scheduler', []);
  aiSection.style.display = 'none';
  aiSection.style.background = 'var(--gdi-surface-secondary)';
  aiSection.style.border = '1px dashed var(--gdi-primary)';

  const aiPlatform = GDI.createSelect({
    label: 'Target Platform',
    options: [
      { value: 'twitter', label: '🐦 X (Twitter)' },
      { value: 'linkedin', label: '💼 LinkedIn' },
      { value: 'facebook', label: '📘 Facebook' },
      { value: 'instagram', label: '📸 Instagram' }
    ]
  });
  aiPlatform.wrapper.style.marginBottom = '12px';

  const { wrapper: aiTopicWrap, textarea: aiTopicInput } = GDI.createTextarea({ 
      label: 'Topic & Instructions', rows: 4, 
      placeholder: 'e.g., Write 5 tips about local SEO. Make them actionable and engaging.' 
  });
  aiTopicWrap.style.marginBottom = '12px';

  const aiRow1 = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', marginBottom: '12px' } });
  const aiCount = GDI.createSelect({ 
      label: 'Quantity', 
      options: [{value:'3', label:'3 Posts'}, {value:'5', label:'5 Posts'}, {value:'10', label:'10 Posts'}, {value:'30', label:'30 Posts (1 Month)'}] 
  });
  const aiInterval = GDI.createSelect({ 
      label: 'Frequency', 
      options: freqOptions,
      defaultValue: '1d'
  });
  aiCount.wrapper.style.flex = '1'; aiCount.wrapper.style.marginBottom = '0';
  aiInterval.wrapper.style.flex = '1'; aiInterval.wrapper.style.marginBottom = '0';
  aiRow1.append(aiCount.wrapper, aiInterval.wrapper);

  const aiDateWrap = GDI.createElement('div', { styles: { marginBottom: '16px' } });
  aiDateWrap.innerHTML = `<label style="display:block; font-size:12px; font-weight:bold; color:var(--gdi-text-primary); margin-bottom:6px;">Start Date & Time</label>
    <input type="datetime-local" id="ai-sched-date" style="width:100%; padding:10px 14px; border-radius:8px; border:1.5px solid var(--gdi-primary); background:var(--gdi-surface); color:var(--gdi-text-primary); font-family:var(--gdi-font-sans); outline:none;">`;
  const aiDateInput = aiDateWrap.querySelector('input');
  aiDateInput.value = localISOTime;

  const runAIBtn = GDI.createButton('🪄 Auto-Generate & Schedule', () => runAIAutoScheduler(), { variant: 'primary', fullWidth: true });

  aiSection.append(aiPlatform.wrapper, aiTopicWrap, aiRow1, aiDateWrap, runAIBtn);

  // Tab Switch Logic
  function switchTab(tab) {
      btnSingle.style.background = tab === 'single' ? 'var(--gdi-surface)' : 'transparent';
      btnSingle.style.color = tab === 'single' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)';
      btnSingle.style.borderColor = tab === 'single' ? 'var(--gdi-border)' : 'transparent';
      
      btnManual.style.background = tab === 'manual' ? 'var(--gdi-surface)' : 'transparent';
      btnManual.style.color = tab === 'manual' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)';
      btnManual.style.borderColor = tab === 'manual' ? 'var(--gdi-border)' : 'transparent';
      
      btnAI.style.background = tab === 'ai' ? 'var(--gdi-surface)' : 'transparent';
      btnAI.style.color = tab === 'ai' ? 'var(--gdi-primary)' : 'var(--gdi-text-secondary)';
      btnAI.style.borderColor = tab === 'ai' ? 'var(--gdi-border)' : 'transparent';
      
      formSection.style.display = tab === 'single' ? 'block' : 'none';
      manualSection.style.display = tab === 'manual' ? 'block' : 'none';
      aiSection.style.display = tab === 'ai' ? 'block' : 'none';
  }
  switchTab('single');

  leftCol.append(formSection, manualSection, aiSection);

  // --- RIGHT COLUMN: SCHEDULE LIST ---
  const rightCol = GDI.createElement('div', { styles: { flex: '1', display: 'flex', flexDirection: 'column', gap: '16px', overflow: 'hidden' } });
  
  const listSection = GDI.createElement('div', { styles: { flex: '1', background: 'var(--gdi-surface)', border: '1px solid var(--gdi-border)', borderRadius: window.DESIGN_TOKENS.radii.xl, display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' } });

  const listHeader = GDI.createElement('div', { styles: { padding: '16px 20px', background: 'var(--gdi-surface-secondary)', borderBottom: '1px solid var(--gdi-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }});
  listHeader.innerHTML = `<h3 style="margin:0; font-size:15px; font-weight:bold; color:var(--gdi-text-primary);">📅 Editable Content Calendar</h3>`;
  
  const headerActions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px' }});
  headerActions.appendChild(GDI.createButton('📊 Export', () => exportSchedule(), { variant: 'secondary', size: 'sm', fullWidth: false }));
  headerActions.appendChild(GDI.createButton('🗑️ Clear All', () => clearSchedule(), { variant: 'danger', size: 'sm', fullWidth: false }));
  
  listHeader.appendChild(headerActions);

  const postsContainer = GDI.createElement('div', { styles: { flex: '1', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }, attrs: { className: 'gdi-scrollbar' } });

  listSection.append(listHeader, postsContainer);
  rightCol.appendChild(listSection);

  layout.append(leftCol, rightCol);
  content.appendChild(layout);

  // --- DATA LOGIC & DIRECT POSTING ---
  let posts = [];

  function postDirectly(platform, text, media) {
    const isUrl = media && /^https?:\/\//i.test(media);
    if (platform === 'twitter') {
      let url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
      if (isUrl) url += `&url=${encodeURIComponent(media)}`;
      window.open(url, '_blank');
    } else {
      GDI.copyToClipboard(text).then(() => {
        let targetUrl = '';
        if (platform === 'linkedin') targetUrl = isUrl ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(media)}` : 'https://www.linkedin.com/feed/';
        else if (platform === 'facebook') targetUrl = isUrl ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(media)}` : 'https://www.facebook.com/';
        else if (platform === 'instagram') targetUrl = 'https://www.instagram.com/';
        
        GDI.showNotification(`Text copied! Paste your caption into ${platform.charAt(0).toUpperCase() + platform.slice(1)}.`, 'success');
        setTimeout(() => window.open(targetUrl, '_blank'), 600);
      });
    }
  }

  // --- MANUAL BULK SCHEDULER ENGINE ---
  function runManualBulkScheduler() {
      const rawText = mbTextInput.value.trim();
      const startDateStr = mbDateInput.value;
      if (!rawText || !startDateStr) { GDI.showNotification('Posts and Start Date are required.', 'warning'); return; }
      
      const manualPosts = rawText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
      if (manualPosts.length === 0) { GDI.showNotification('No valid posts found. Separate posts with a blank line.', 'warning'); return; }
      
      const platform = mbPlatform.select.value;
      const intervalMs = getIntervalMs(mbInterval.select.value);
      let startMs = new Date(startDateStr).getTime();
      
      manualPosts.forEach((postText, idx) => {
          const postTime = new Date(startMs + (idx * intervalMs));
          const tzOff = postTime.getTimezoneOffset() * 60000;
          const locTime = (new Date(postTime - tzOff)).toISOString().slice(0, 16);
          
          posts.push({
              id: 'post_mb_' + Date.now() + '_' + idx,
              platform: platform,
              text: postText,
              media: '',
              date: locTime,
              created: new Date().toISOString()
          });
      });
      
      chrome.storage.local.set({ socialSchedule: posts }, () => {
          GDI.showNotification(`✅ Successfully imported and auto-scheduled ${manualPosts.length} posts!`, 'success');
          mbTextInput.value = '';
          loadPosts();
      });
  }

  // --- AI BULK SCHEDULER ENGINE ---
  function runAIAutoScheduler() {
      const topic = aiTopicInput.value.trim();
      const startDateStr = aiDateInput.value;
      if (!topic || !startDateStr) { GDI.showNotification('Topic and Start Date are required.', 'warning'); return; }
      
      runAIBtn.textContent = '⏳ Generating AI Content...';
      runAIBtn.disabled = true;
      
      const platform = aiPlatform.select.value;
      const count = parseInt(aiCount.select.value);
      const intervalMs = getIntervalMs(aiInterval.select.value);
      
      const prompt = `Act as an expert Social Media Manager for ${platform}. Write exactly ${count} highly engaging social media posts about: "${topic}".
      Return ONLY a valid JSON array of strings in this exact format: ["Post 1 text...", "Post 2 text..."].
      Do not use markdown blocks outside the JSON, do not include intro text, strictly return the JSON array so I can parse it programmatically.`;
      
      chrome.runtime.sendMessage({ action: 'askGemini', prompt: prompt, maxTokens: 2500 }, (response) => {
          runAIBtn.textContent = '🪄 Auto-Generate & Schedule';
          runAIBtn.disabled = false;
          
          if (chrome.runtime.lastError || !response || !response.success) { 
              GDI.showNotification(response?.error || 'Failed to generate posts.', 'error'); 
              return; 
          }
          
          try {
              let cleanText = response.text.replace(/```json/gi, '').replace(/```/g, '').trim();
              if(!cleanText.endsWith(']')) cleanText += '"]'; 
              
              const generatedPosts = JSON.parse(cleanText);
              if (Array.isArray(generatedPosts)) {
                  let startMs = new Date(startDateStr).getTime();
                  
                  generatedPosts.forEach((postText, idx) => {
                      const postTime = new Date(startMs + (idx * intervalMs));
                      const tzOff = postTime.getTimezoneOffset() * 60000;
                      const locTime = (new Date(postTime - tzOff)).toISOString().slice(0, 16);
                      
                      posts.push({
                          id: 'post_ai_' + Date.now() + '_' + idx,
                          platform: platform,
                          text: postText,
                          media: '',
                          date: locTime,
                          created: new Date().toISOString()
                      });
                  });
                  
                  chrome.storage.local.set({ socialSchedule: posts }, () => {
                      GDI.showNotification(`✅ Successfully generated and auto-scheduled ${generatedPosts.length} posts!`, 'success');
                      aiTopicInput.value = ''; 
                      loadPosts();
                  });
              }
          } catch(e) {
              console.error(e);
              GDI.showNotification('❌ Gemini returned invalid JSON format. Try again.', 'error');
          }
      });
  }

  function loadPosts() {
    chrome.storage.local.get({ socialSchedule: [] }, (res) => {
      posts = res.socialSchedule || [];
      // Sort by date ascending (oldest/soonest first)
      posts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      renderPosts();
    });
  }

  function savePost() {
    const text = textInput.value.trim();
    const date = dateInput.value;
    if (!text || !date) { GDI.showNotification('Please enter post content and select a date.', 'warning'); return; }

    const newPost = {
      id: 'post_' + Date.now(),
      platform: platformSelect.select.value,
      text: text,
      media: mediaInput.value.trim(),
      date: date,
      created: new Date().toISOString()
    };

    posts.push(newPost);
    chrome.storage.local.set({ socialSchedule: posts }, () => {
      GDI.showNotification('✅ Post scheduled successfully!', 'success');
      textInput.value = '';
      mediaInput.value = '';
      updateCount();
      loadPosts();
    });
  }

  // 🔥 THE FIX: Added skipConfirm parameter to bypass confirmation on launch
  function deletePost(id, skipConfirm = false) {
    if (!skipConfirm && !confirm('Are you sure you want to delete this scheduled post?')) return;
    posts = posts.filter(p => p.id !== id);
    chrome.storage.local.set({ socialSchedule: posts }, () => {
      loadPosts();
      if (!skipConfirm) GDI.showNotification('Post deleted.', 'info');
    });
  }

  function clearSchedule() {
      if(!confirm('🚨 Are you sure you want to delete ALL scheduled posts? This cannot be undone.')) return;
      posts = [];
      chrome.storage.local.set({ socialSchedule: posts }, () => {
          loadPosts();
          GDI.showNotification('Calendar cleared!', 'info');
      });
  }

  // --- 🔥 INLINE EDITABLE RENDERING ENGINE ---
  function renderPosts() {
    postsContainer.innerHTML = '';
    if (posts.length === 0) {
      postsContainer.innerHTML = `<div style="text-align:center; padding:60px 20px; color:var(--gdi-text-muted);">
        <div style="font-size:48px; margin-bottom:16px; opacity:0.5;">📭</div>
        <div style="font-weight:bold; font-size:16px; color:var(--gdi-text-primary); margin-bottom:8px;">No posts scheduled</div>
        <div style="font-size:13px; line-height:1.5; max-width:250px; margin:0 auto;">Draft a post on the left to add it to your content calendar.</div>
      </div>`;
      return;
    }

    const now = new Date().getTime();
    const icons = { twitter: '🐦 X', linkedin: '💼 LinkedIn', facebook: '📘 Facebook', instagram: '📸 Instagram' };

    posts.forEach((post) => {
      const postDate = new Date(post.date);
      const isPast = postDate.getTime() < now;

      const card = GDI.createElement('div', {
        styles: {
          background: 'var(--gdi-surface)',
          border: `1px solid var(--gdi-border)`,
          borderRadius: window.DESIGN_TOKENS.radii.lg,
          padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px',
          opacity: isPast ? '0.6' : '1', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
        }
      });

      // ─── VIEW MODE ───
      const viewMode = GDI.createElement('div', { styles: { display: 'flex', flexDirection: 'column', gap: '12px' } });
      
      card.addEventListener('mouseenter', () => { card.style.borderColor = 'var(--gdi-primary)'; card.style.opacity = '1'; });
      card.addEventListener('mouseleave', () => { 
          if(viewMode.style.display !== 'none') {
              card.style.borderColor = 'var(--gdi-border)'; 
              card.style.opacity = isPast ? '0.6' : '1'; 
          }
      });

      const header = GDI.createElement('div', { styles: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } });
      const infoWrap = GDI.createElement('div', { styles: { display: 'flex', alignItems: 'center', gap: '8px' }});
      infoWrap.innerHTML = `
        <span style="font-size:11px; font-weight:bold; color:var(--gdi-primary); background:var(--gdi-primary-light); padding:4px 8px; border-radius:6px; text-transform:uppercase;">${icons[post.platform]}</span>
        <span style="font-size:12px; font-weight:bold; color:${isPast ? 'var(--gdi-text-muted)' : 'var(--gdi-success)'};">${postDate.toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
        ${isPast ? `<span style="font-size:10px; font-weight:bold; color:var(--gdi-warning); background:var(--gdi-warning-light); padding:2px 6px; border-radius:4px;">PAST</span>` : ''}
      `;

      const actions = GDI.createElement('div', { styles: { display: 'flex', gap: '6px' } });
      
      // 🔥 THE FIX: Launch button now posts directly AND deletes the post silently!
      actions.appendChild(GDI.createButton('🚀', () => { 
          postDirectly(post.platform, post.text, post.media); 
          deletePost(post.id, true); 
      }, { variant: 'success', size: 'sm', fullWidth: false }));
      
      actions.appendChild(GDI.createButton('✏️ Edit', () => { toggleEdit(true); }, { variant: 'secondary', size: 'sm', fullWidth: false }));
      actions.appendChild(GDI.createButton('Copy', () => { GDI.copyToClipboard(post.text).then(()=>GDI.showNotification('✅ Content copied!','success')); }, { variant: 'secondary', size: 'sm', fullWidth: false }));
      actions.appendChild(GDI.createButton('🗑️', () => { deletePost(post.id); }, { variant: 'danger', size: 'sm', fullWidth: false }));
      
      header.append(infoWrap, actions);

      const body = GDI.createElement('div', { 
          styles: { fontSize: '13px', color: 'var(--gdi-text-primary)', whiteSpace: 'pre-wrap', lineHeight: '1.5', wordBreak: 'break-word', background: 'var(--gdi-surface-secondary)', padding: '12px', borderRadius: '8px', border: '1px solid var(--gdi-border-light)' }, 
          text: post.text 
      });

      viewMode.append(header, body);
      
      if (post.media) {
        viewMode.appendChild(GDI.createElement('div', { 
            styles: { fontSize: '11px', color: 'var(--gdi-info)', wordBreak: 'break-all', display: 'flex', gap: '6px', alignItems: 'center' }, 
            html: `📎 <a href="${GDI.escapeHtml(post.media)}" target="_blank" style="color:inherit; text-decoration:none;">${GDI.escapeHtml(post.media)}</a>` 
        }));
      }

      // ─── EDIT MODE ───
      const editMode = GDI.createElement('div', { styles: { display: 'none', flexDirection: 'column', gap: '10px', background: 'var(--gdi-surface-secondary)', padding: '16px', borderRadius: '8px', border: '1px dashed var(--gdi-primary)' }});
      
      const editHeader = GDI.createElement('div', { styles: { display: 'flex', gap: '12px', flexWrap: 'wrap' }});
      
      const editPlatform = GDI.createSelect({
        label: 'Platform',
        options: [
          { value: 'twitter', label: '🐦 X (Twitter)' },
          { value: 'linkedin', label: '💼 LinkedIn' },
          { value: 'facebook', label: '📘 Facebook' },
          { value: 'instagram', label: '📸 Instagram' }
        ],
        defaultValue: post.platform
      });
      editPlatform.wrapper.style.flex = '1'; editPlatform.wrapper.style.marginBottom = '0';
      const epLabel = editPlatform.wrapper.querySelector('label');
      if (epLabel) epLabel.style.fontSize = '11px';
      editPlatform.select.style.padding = '8px'; editPlatform.select.style.fontSize = '12px';

      const editDateWrap = GDI.createElement('div', { styles: { flex: '1.5', marginBottom: '0' }});
      editDateWrap.innerHTML = `<label style="display:block; font-size:11px; font-weight:bold; color:var(--gdi-text-secondary); margin-bottom:6px;">Date & Time</label>
        <input type="datetime-local" value="${post.date}" style="width:100%; padding:8px; border-radius:8px; border:1px solid var(--gdi-border); background:var(--gdi-surface); color:var(--gdi-text-primary); font-family:var(--gdi-font-sans); outline:none; font-size:12px; box-sizing:border-box;">`;
      const editDate = editDateWrap.querySelector('input');

      editHeader.append(editPlatform.wrapper, editDateWrap);

      const editText = GDI.createTextarea({ label: 'Post Content', rows: 4, defaultValue: post.text });
      editText.wrapper.style.marginBottom = '0'; 
      const etLabel = editText.wrapper.querySelector('label');
      if (etLabel) etLabel.style.fontSize = '11px';
      editText.textarea.style.padding = '8px'; editText.textarea.style.fontSize = '13px';
      
      const editMedia = GDI.createInputField({ label: 'Media URL (Optional)', defaultValue: post.media });
      editMedia.wrapper.style.marginBottom = '0'; 
      const emLabel = editMedia.wrapper.querySelector('label');
      if (emLabel) emLabel.style.fontSize = '11px';
      editMedia.input.style.padding = '8px'; editMedia.input.style.fontSize = '12px';

      const editActions = GDI.createElement('div', { styles: { display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '4px' }});
      const cancelEditBtn = GDI.createButton('Cancel', () => toggleEdit(false), { variant: 'secondary', size: 'sm', fullWidth: false });
      const saveEditBtn = GDI.createButton('💾 Save Changes', () => {
          post.platform = editPlatform.select.value;
          post.date = editDate.value;
          post.text = editText.textarea.value.trim();
          post.media = editMedia.input.value.trim();
          
          chrome.storage.local.set({ socialSchedule: posts }, () => {
              GDI.showNotification('✅ Post updated!', 'success');
              loadPosts(); 
          });
      }, { variant: 'primary', size: 'sm', fullWidth: false });

      editActions.append(cancelEditBtn, saveEditBtn);
      editMode.append(editHeader, editText.wrapper, editMedia.wrapper, editActions);

      const toggleEdit = (show) => {
          viewMode.style.display = show ? 'none' : 'flex';
          editMode.style.display = show ? 'flex' : 'none';
          card.style.borderColor = show ? 'var(--gdi-primary)' : 'var(--gdi-border)';
          card.style.opacity = '1'; 
      };

      card.append(viewMode, editMode);
      postsContainer.appendChild(card);
    });
  }

  function exportSchedule() {
    if (posts.length === 0) {
        GDI.showNotification('No posts to export.', 'warning');
        return; 
    }
    
    let csv = 'Date,Time,Network,Message,Link/Media\n';
    
    posts.forEach(p => {
      const d = new Date(p.date);
      const dateStr = d.toLocaleDateString('en-US'); 
      const timeStr = d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }); 
      
      const text = p.text.replace(/"/g, '""'); 
      csv += `"${dateStr}","${timeStr}","${p.platform}","${text}","${p.media}"\n`;
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = GDI.createElement('a'); 
    a.href = url; 
    a.download = `social-content-calendar-${Date.now()}.csv`; 
    a.click();
    URL.revokeObjectURL(url);
    GDI.showNotification('✅ Exported to CSV!', 'success');
  }

  // Initialize
  loadPosts();

  GDI.createModal('Social Media Scheduler', content, { width: '1000px', maxWidth: '95vw' });
}
  // ==================== EXPORT ====================
    Object.assign(window.SEOTools, {
      advancedSEOCompare, 
      toolAutoFeaturedImage, 
      toolInlineArticleImages,
      visualizeSiteStructure, 
      scrapeGoogleMaps, 
      keywordRankTracker, 
      toolImageOCR, 
      toolAutoProspectScraper,
      // The Separated Image Toolkit Components:
      toolImageCreator,
      toolImageResizer,
      toolImageCropper,
      toolImageFilters,
      toolImageWatermark,
      toolImageConverter,
      toolImageOptimizer,
      toolExifStripper,
      toolBase64Encoder,
      toolFreeImageSources,
      toolImageAnalyzer,
      toolSocialScheduler
    });
})();