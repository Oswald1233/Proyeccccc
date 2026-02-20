document.addEventListener('DOMContentLoaded', () => {
  // Imagenes: abrir en overlay al hacer click
  document.querySelectorAll('img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      const overlay = document.createElement('div');
      Object.assign(overlay.style, {
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000
      });
      const modalImg = document.createElement('img');
      modalImg.src = img.src;
      modalImg.alt = img.alt || '';
      modalImg.style.maxWidth = '90%';
      modalImg.style.maxHeight = '90%';
      modalImg.style.borderRadius = '6px';
      overlay.appendChild(modalImg);
      overlay.addEventListener('click', () => document.body.removeChild(overlay));
      document.body.appendChild(overlay);
    });
  });

  // Botón flotante para ir arriba
  const topBtn = document.createElement('button');
  topBtn.textContent = '↑ Top';
  Object.assign(topBtn.style, {
    position: 'fixed',
    right: '16px',
    bottom: '16px',
    padding: '8px 10px',
    borderRadius: '6px',
    border: 'none',
    background: '#007bff',
    color: '#fff',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
    zIndex: 1000
  });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(topBtn);

  // Modo oscuro simple (tecla 'd'), con persistencia
  const applyDark = on => {
    if (on) {
      document.body.style.backgroundColor = '#111';
      document.body.style.color = '#eee';
    } else {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    }
    localStorage.setItem('darkMode', on ? '1' : '0');
  };
  const saved = localStorage.getItem('darkMode');
  if (saved === '1') applyDark(true);
  document.addEventListener('keydown', e => {
    if (e.key === 'd' || e.key === 'D') {
      const on = localStorage.getItem('darkMode') !== '1';
      applyDark(on);
    }
  });
});
