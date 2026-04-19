// =====================
// SCROLL REVEAL
// =====================
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));


// =====================
// ARTIVIVE — DÉTECTION PLATEFORME
// =====================

/**
 * Renvoie 'ios', 'android', ou 'desktop'
 */
function detectPlatform() {
  const ua = navigator.userAgent || navigator.vendor || window.opera;
  if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) return 'ios';
  if (/android/i.test(ua)) return 'android';
  return 'desktop';
}

// Liens directs vers les stores
const STORE_LINKS = {
  ios: "https://apps.apple.com/app/artivive/id1188737494",
  android: "https://play.google.com/store/apps/details?id=com.artivive",
};

// QR code : on génère dynamiquement via l'API qrserver.com (pas de dépendance externe)
function qrUrl(text, size = 180) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&bgcolor=1a1410&color=c8a96e&margin=2`;
}

// ── Modale desktop ──────────────────────────────────────────
function createModal() {
  // Fond
  const overlay = document.createElement('div');
  overlay.id = 'artivive-modal';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Télécharger Artivive');

  overlay.innerHTML = `
    <div class="modal-box" role="document">
      <button class="modal-close" aria-label="Fermer">✕</button>

      <p class="modal-label">Application mobile</p>
      <h2 class="modal-title">Artivive</h2>
      <p class="modal-subtitle">
        Artivive est disponible uniquement sur smartphone.<br>
        Scannez le QR code avec votre téléphone pour l'installer.
      </p>

      <div class="modal-qr-row">
        <div class="modal-qr-block">
          <img
            src="${qrUrl(STORE_LINKS.ios)}"
            alt="QR code App Store"
            class="modal-qr-img"
            loading="lazy"
          />
          <span class="modal-qr-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
            App Store (iOS)
          </span>
        </div>
        <div class="modal-qr-sep"></div>
        <div class="modal-qr-block">
          <img
            src="${qrUrl(STORE_LINKS.android)}"
            alt="QR code Play Store"
            class="modal-qr-img"
            loading="lazy"
          />
          <span class="modal-qr-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.3.17.64.22.99.14l13.24-7.41-2.87-2.88-11.36 10.15zm-1.93-20.7C1.1 3.4 1 3.73 1 4.1v15.8c0 .37.1.7.25 1.01l.07.07 8.85-8.85v-.2L1.32 3.0l-.07.06zm19.1 9.01l-2.64-1.48-3.16 3.16 3.16 3.16 2.67-1.49c.76-.43.76-1.92-.03-2.35zM4.17.24L17.41 7.65l-2.87 2.88L3.18.38A1.17 1.17 0 0 1 4.17.24z"/></svg>
            Play Store (Android)
          </span>
        </div>
      </div>
 
      <p class="modal-hint">
        Ou cherchez <strong>« Artivive »</strong> directement dans le store de votre téléphone.
      </p>
    </div>
  `;

  // Fermeture
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  overlay.querySelector('.modal-close').addEventListener('click', closeModal);

  // Fermeture clavier
  document.addEventListener('keydown', onEsc);

  document.body.appendChild(overlay);
  // Forcer le reflow pour l'animation
  requestAnimationFrame(() => overlay.classList.add('modal-visible'));
}

function closeModal() {
  const modal = document.getElementById('artivive-modal');
  if (!modal) return;
  modal.classList.remove('modal-visible');
  modal.addEventListener('transitionend', () => modal.remove(), { once: true });
  document.removeEventListener('keydown', onEsc);
}

function onEsc(e) {
  if (e.key === 'Escape') closeModal();
}

// ── Attacher le comportement sur tous les liens Artivive ────
document.addEventListener('DOMContentLoaded', () => {
  const artiviveLinks = document.querySelectorAll('[data-artivive]');

  artiviveLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const platform = detectPlatform();

      if (platform === 'ios') {
        window.location.href = STORE_LINKS.ios;
      } else if (platform === 'android') {
        window.location.href = STORE_LINKS.android;
      } else {
        // Desktop → modale QR code
        if (!document.getElementById('artivive-modal')) {
          createModal();
        }
      }
    });
  });
});
