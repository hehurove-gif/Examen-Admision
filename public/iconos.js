/* Iconos por materia (trazos SVG propios, heredan el color del texto) y escala de dificultad 0–100 */
const ICONS={
 'Matemáticas':'<path d="M5 7h6M8 4v6M14 7h6M5 15l5 5M10 15l-5 5M14 16h6M14 20h6"/>',
 'Comprensión lectora':'<path d="M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1Zm0 0v14"/>',
 'Competencia escrita':'<path d="M4 20l1-5L16 4l4 4L9 19Zm10-14 4 4"/>',
 'Física':'<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
 'Química':'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9"/>',
 'Biología':'<path d="M7 3c0 9 10 9 10 18M17 3c0 9-10 9-10 18M8.5 6h7M8.5 18h7M10 12h4"/>',
 'Historia y entorno':'<path d="M3 9 12 4l9 5ZM5 12v6M10 12v6M14 12v6M19 12v6M3 21h18"/>',
 'Inglés':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
};
function icon(m){
 const s=document.createElement('span');s.className='icon';s.setAttribute('aria-hidden','true');
 s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[m]||'')+'</svg>';
 return s;
}
/* 0 = verde (lo más fácil), 100 = rojo (lo más difícil) */
const hue=d=>Math.round(120-1.2*d);
