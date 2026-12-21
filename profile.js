(() => {
  try {
    if (!localStorage.getItem('sas_clean_v5')) {
      localStorage.clear();
      localStorage.setItem('sas_clean_v5', '1');
    }
  } catch { /* ignore */ }

  const PROFILES_KEY = 'sas_profiles_v1';
  const ACTIVE_KEY = 'sas_active_profile_v1';
  const BANK_CACHE_KEY = 'sas_bank_cache_v1';

  function syncBankToLocalStorage() {
    try {
      if (Array.isArray(window.SAS_SUBJECTS) && window.SAS_QUESTIONS) {
        localStorage.setItem(BANK_CACHE_KEY, JSON.stringify({
          updatedAt: Date.now(),
          subjects: window.SAS_SUBJECTS,
          questions: window.SAS_QUESTIONS
        }));
      } else {
        const cached = loadJson(BANK_CACHE_KEY, null);
        if (cached) {
          if (!window.SAS_SUBJECTS && Array.isArray(cached.subjects)) window.SAS_SUBJECTS = cached.subjects;
          if (!window.SAS_QUESTIONS && cached.questions) window.SAS_QUESTIONS = cached.questions;
        }
      }
    } catch { /* ignore quota errors */ }
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch { /* ignore */ }
  }

  function getProfiles() {
    return loadJson(PROFILES_KEY, []);
  }

  function getActiveId() {
    try {
      return localStorage.getItem(ACTIVE_KEY) || '';
    } catch {
      return '';
    }
  }

  function getActiveProfile() {
    const list = getProfiles();
    const id = getActiveId();
    return list.find((p) => p.id === id) || list[0] || null;
  }

  function getInitials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'SW';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function getFirstName(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    return parts[0] || 'Siswa';
  }

  function getStorageKey(baseKey) {
    const active = getActiveProfile();
    return active ? `${baseKey}__${active.id}` : baseKey;
  }

  function createProfile(name, className) {
    const list = getProfiles();
    const id = 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const profile = {
      id,
      name: String(name || '').trim() || 'Siswa',
      className: String(className || '').trim() || 'XI'
    };
    list.push(profile);
    saveJson(PROFILES_KEY, list);
    try { localStorage.setItem(ACTIVE_KEY, id); } catch { /* ignore */ }
    return profile;
  }

  function updateActiveProfile(name, className) {
    const list = getProfiles();
    const active = getActiveProfile();
    if (!active) return createProfile(name, className);
    const updated = list.map((p) => (p.id === active.id ? {
      ...p,
      name: String(name || '').trim() || p.name,
      className: String(className || '').trim() || p.className
    } : p));
    saveJson(PROFILES_KEY, updated);
    return updated.find((p) => p.id === active.id);
  }

  function switchProfile(id) {
    const list = getProfiles();
    if (!list.some((p) => p.id === id)) return;
    try { localStorage.setItem(ACTIVE_KEY, id); } catch { /* ignore */ }
    location.reload();
  }

  function deleteProfile(id) {
    const list = getProfiles().filter((p) => p.id !== id);
    saveJson(PROFILES_KEY, list);
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k && k.endsWith(`__${id}`)) localStorage.removeItem(k);
      }
      if (getActiveId() === id) {
        if (list[0]) localStorage.setItem(ACTIVE_KEY, list[0].id);
        else localStorage.removeItem(ACTIVE_KEY);
      }
    } catch { /* ignore */ }
    location.reload();
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectModalStyles() {
    if (document.getElementById('sasProfileStyles')) return;
    const style = document.createElement('style');
    style.id = 'sasProfileStyles';
    style.textContent = `
      .sp-backdrop { position: fixed; inset: 0; z-index: 120; background: rgba(14, 27, 49, 0.58); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); display: grid; place-items: center; padding: 18px; }
      .sp-backdrop[hidden] { display: none !important; }
      .sp-box { width: 100%; max-width: 460px; background: #ffffff; border-radius: 26px; overflow: hidden; box-shadow: 0 28px 70px rgba(14, 27, 49, 0.34); border: 1px solid rgba(255, 255, 255, 0.75); color: #0e1b31; font-family: 'Inter', system-ui, sans-serif; animation: spPop 0.24s cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes spPop { from { opacity: 0; transform: translateY(10px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
      .sp-banner { position: relative; overflow: hidden; padding: 22px 24px 20px; background: linear-gradient(135deg, #215182 0%, #2c68a5 100%); color: #ffffff; display: flex; align-items: center; justify-content: space-between; gap: 14px; }
      .sp-banner::after { content: ""; position: absolute; right: -28px; top: -32px; width: 118px; height: 118px; border-radius: 50%; background: rgba(185, 194, 85, 0.24); pointer-events: none; }
      .sp-banner-left { position: relative; z-index: 1; display: flex; align-items: center; gap: 14px; }
      .sp-preview-av { width: 46px; height: 46px; border-radius: 50%; background: #b9c255; color: #0e1b31; display: grid; place-items: center; font: 800 16px 'Plus Jakarta Sans', sans-serif; box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3); flex-shrink: 0; }
      .sp-banner h2 { margin: 0; font: 800 19px/1.2 'Plus Jakarta Sans', 'Inter', sans-serif; color: #ffffff; }
      .sp-banner p { margin: 4px 0 0; font-size: 12.5px; color: #e6f1fa; line-height: 1.45; }
      .sp-close { position: relative; z-index: 1; width: 32px; height: 32px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.45); background: rgba(255, 255, 255, 0.16); color: #ffffff; font-size: 16px; font-weight: 700; cursor: pointer; flex-shrink: 0; display: grid; place-items: center; transition: background-color 0.15s; }
      .sp-close:hover { background: rgba(255, 255, 255, 0.3); }
      .sp-body { padding: 20px 24px 24px; }
      .sp-list { display: grid; gap: 8px; margin-bottom: 16px; max-height: 168px; overflow-y: auto; }
      .sp-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 12px; border-radius: 14px; border: 1px solid #cde0f2; background: #f3f8fd; transition: border-color 0.15s, background-color 0.15s; }
      .sp-item:hover { border-color: #5798d7; }
      .sp-item.is-active { border-color: #2c68a5; background: #e6f1fa; }
      .sp-item-main { display: flex; align-items: center; gap: 10px; background: transparent; border: none; text-align: left; cursor: pointer; flex: 1; padding: 0; color: inherit; }
      .sp-av { width: 32px; height: 32px; border-radius: 50%; background: #6b751c; color: #ffffff; display: grid; place-items: center; font: 800 11.5px 'Plus Jakarta Sans', sans-serif; flex-shrink: 0; }
      .sp-item-main strong { display: block; font-size: 13.5px; }
      .sp-item-main small { display: block; font-size: 11.5px; color: #4b617d; }
      .sp-del { border: 1px solid #f2c9c6; background: #fff0ef; color: #b42318; border-radius: 999px; padding: 4px 10px; font-size: 11.5px; font-weight: 700; cursor: pointer; }
      .sp-form { display: grid; gap: 12px; }
      .sp-form label { display: grid; gap: 5px; font-size: 12.5px; font-weight: 700; color: #2b3f5c; }
      .sp-form input { width: 100%; padding: 11px 14px; border-radius: 12px; border: 1.5px solid #cde0f2; background: #f3f8fd; font: inherit; font-size: 14px; color: #0e1b31; transition: border-color 0.15s, background-color 0.15s, box-shadow 0.15s; }
      .sp-form input:focus { outline: none; border-color: #2c68a5; background: #ffffff; box-shadow: 0 0 0 3px rgba(87, 152, 215, 0.22); }
      .sp-note { display: flex; align-items: flex-start; gap: 9px; font-size: 12px; line-height: 1.5; color: #4b617d; background: #f3f8fd; padding: 10px 12px; border-radius: 12px; border: 1px solid #cde0f2; }
      .sp-note svg { color: #2c68a5; flex-shrink: 0; margin-top: 2px; }
      .sp-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 4px; }
      .sp-btn { padding: 10px 18px; border-radius: 999px; border: 1px solid #a9c7e4; background: #ffffff; color: #2b3f5c; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: background-color 0.15s, transform 0.12s; }
      .sp-btn:hover { background: #f3f8fd; }
      .sp-btn:active { transform: scale(0.97); }
      .sp-btn-primary { background: #2c68a5; border-color: #2c68a5; color: #ffffff; box-shadow: 0 8px 18px rgba(44, 104, 165, 0.24); }
      .sp-btn-primary:hover { background: #225386; }
    `;
    document.head.appendChild(style);
  }

  function openProfileModal(forceSetup = false) {
    injectModalStyles();
    let backdrop = document.getElementById('sasProfileBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'sasProfileBackdrop';
      backdrop.className = 'sp-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      document.body.appendChild(backdrop);
    }

    const profiles = getProfiles();
    const active = getActiveProfile();
    let mode = active ? 'edit' : 'new';

    function renderModal() {
      const listHtml = profiles.length ? `
        <div class="sp-list">
          ${profiles.map((p) => `
            <div class="sp-item${active && p.id === active.id ? ' is-active' : ''}">
              <button type="button" class="sp-item-main" data-sp-switch="${esc(p.id)}">
                <span class="sp-av">${esc(getInitials(p.name))}</span>
                <span><strong>${esc(p.name)}</strong><small>${esc(p.className)}</small></span>
              </button>
              ${profiles.length > 1 ? `<button type="button" class="sp-del" data-sp-del="${esc(p.id)}">Hapus</button>` : ''}
            </div>
          `).join('')}
        </div>
      ` : '';

      const isNew = mode === 'new';
      const initName = isNew ? '' : (active ? active.name : '');
      backdrop.innerHTML = `
        <div class="sp-box">
          <div class="sp-banner">
            <div class="sp-banner-left">
              <span class="sp-preview-av" id="spPreviewAv">${esc(getInitials(initName || 'SW'))}</span>
              <div>
                <h2>${active ? 'Profil Belajar Lokal' : 'Selamat Datang!'}</h2>
                <p>${active ? 'Ganti atau ubah profilmu. Tiap profil punya riwayat terpisah.' : 'Buat profil belajarmu sendiri — cepat, gratis, tanpa login.'}</p>
              </div>
            </div>
            ${!forceSetup ? '<button type="button" class="sp-close" id="spCloseBtn" aria-label="Tutup">×</button>' : ''}
          </div>
          <div class="sp-body">
            ${listHtml}
            <form class="sp-form" id="spForm">
              <label>Nama Lengkap
                <input type="text" id="spName" required maxlength="50" placeholder="Masukkan namamu" value="${esc(initName)}">
              </label>
              <label>Kelas
                <input type="text" id="spClass" maxlength="24" placeholder="Mis. XI IUPP 2" value="${isNew ? '' : esc(active ? active.className : '')}">
              </label>
              <div class="sp-note">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>Tanpa password — semua soal, nilai, catatan, dan progres tersimpan pribadi di browser perangkatmu.</span>
              </div>
              <div class="sp-actions">
                ${active && !isNew ? '<button type="button" class="sp-btn" id="spNewModeBtn">+ Profil Baru</button>' : ''}
                ${active && isNew ? '<button type="button" class="sp-btn" id="spEditModeBtn">Batal</button>' : ''}
                <button type="submit" class="sp-btn sp-btn-primary">${isNew ? 'Mulai Belajar' : 'Simpan Perubahan'}</button>
              </div>
            </form>
          </div>
        </div>
      `;
      backdrop.hidden = false;

      const nameInput = backdrop.querySelector('#spName');
      const previewAv = backdrop.querySelector('#spPreviewAv');
      if (nameInput && previewAv) {
        nameInput.addEventListener('input', () => {
          previewAv.textContent = getInitials(nameInput.value || 'SW');
        });
      }

      const closeBtn = backdrop.querySelector('#spCloseBtn');
      if (closeBtn) closeBtn.addEventListener('click', () => { backdrop.hidden = true; });
      const newBtn = backdrop.querySelector('#spNewModeBtn');
      if (newBtn) newBtn.addEventListener('click', () => { mode = 'new'; renderModal(); });
      const editBtn = backdrop.querySelector('#spEditModeBtn');
      if (editBtn) editBtn.addEventListener('click', () => { mode = 'edit'; renderModal(); });

      backdrop.querySelectorAll('[data-sp-switch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.spSwitch;
          if (!active || targetId !== active.id) switchProfile(targetId);
          else backdrop.hidden = true;
        });
      });

      backdrop.querySelectorAll('[data-sp-del]').forEach((btn) => {
        btn.addEventListener('click', () => deleteProfile(btn.dataset.spDel));
      });

      backdrop.querySelector('#spForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = backdrop.querySelector('#spName').value;
        const cls = backdrop.querySelector('#spClass').value;
        if (isNew) {
          createProfile(name, cls);
          location.reload();
        } else {
          updateActiveProfile(name, cls);
          location.reload();
        }
      });
    }

    renderModal();
  }

  window.addEventListener('DOMContentLoaded', syncBankToLocalStorage);

  window.SASProfile = {
    getProfiles,
    getActiveProfile,
    getInitials,
    getFirstName,
    getStorageKey,
    openProfileModal,
    syncBankToLocalStorage
  };
})();
