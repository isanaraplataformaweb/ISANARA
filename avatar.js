(function () {
  function source(nome, foto) {
    if (typeof foto === 'string' && foto.trim()) return foto;

    const nomeLimpo = typeof nome === 'string' ? nome.trim() : '';
    const inicial = Array.from(nomeLimpo)[0]?.toLocaleUpperCase('pt-BR') || '?';
    const inicialSegura = inicial.replace(/[&<>"']/g, (caractere) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;'
    })[caractere]);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs><linearGradient id="fundo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8279ff"/><stop offset="100%" stop-color="#5148d7"/>
      </linearGradient></defs>
      <rect width="100" height="100" fill="url(#fundo)"/>
      <text x="50" y="52" text-anchor="middle" dominant-baseline="central"
        font-family="Arial, sans-serif" font-size="48" font-weight="700" fill="#ffffff">${inicialSegura}</text>
    </svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  window.ISANARAAvatar = { source };
})();
