"""Pruebas de CSS: elementos encimados o pegados, desbordes, botones chicos y contraste.
Uso: python3 tests/css_test.py   (requiere playwright con Chromium; la API se simula)"""
import functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright

PUBLIC = pathlib.Path(__file__).resolve().parent.parent / 'public'

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

CHECK = r"""() => {
 const out = [], seen = el => el.getClientRects().length && el.checkVisibility({visibilityProperty: true, contentVisibilityAuto: true});
 const name = el => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '') + ' "' + (el.textContent || '').trim().slice(0, 25) + '"';
 if (document.documentElement.scrollWidth > innerWidth) out.push('desborde horizontal de ' + (document.documentElement.scrollWidth - innerWidth) + 'px');
 // bloques y controles que no deben tocarse entre sí
 const boxes = [...document.querySelectorAll('main button:not(.link):not(.more), main input, main select, .card, .tile, .subject, .attempt')].filter(seen);
 boxes.forEach((a, i) => boxes.slice(i + 1).forEach(b => {
  if (a.contains(b) || b.contains(a) || a.closest('header, .jump, .pager, .startbar') || b.closest('header, .jump, .pager, .startbar')) return;
  const p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
  const x = Math.max(p.left, q.left) - Math.min(p.right, q.right), y = Math.max(p.top, q.top) - Math.min(p.bottom, q.bottom);
  if (x < 4 && y < 4) out.push((x < 0 && y < 0 ? 'encimados: ' : 'pegados: ') + name(a) + ' | ' + name(b));
 }));
 [...document.querySelectorAll('main button:not(.link):not(.more)')].filter(seen).forEach(b => {
  const r = b.getBoundingClientRect(); if (r.height < 36 || r.width < 36) out.push('botón chico: ' + name(b) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
 });
 // contraste mínimo 4.5 del texto contra su fondo sólido
 const cv = document.createElement('canvas').getContext('2d', {willReadFrequently: true});
 const rgba = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
 const lum = c => c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
 const bg = el => { const layers = []; for (; el; el = el.parentElement) { const c = rgba(getComputedStyle(el).backgroundColor); if (c[3]) layers.push(c); if (c[3] === 1) break; }
  return layers.reverse().reduce((u, c) => u.map((v, i) => c[i] * c[3] + v * (1 - c[3])), [255, 255, 255]); };
 const bad = new Set();
 [...document.querySelectorAll('main *, footer *')].filter(seen).forEach(el => {
  if (el.closest('svg, :disabled, option') || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
  const f = lum(rgba(getComputedStyle(el).color)), b = lum(bg(el)), ratio = (Math.max(f, b) + .05) / (Math.min(f, b) + .05);
  if (ratio < 4.5) bad.add('contraste ' + ratio.toFixed(1) + ': ' + el.tagName.toLowerCase() + '.' + el.className);
 });
 return out.concat([...bad]);
}"""

def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(PUBLIC)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_address[1]}/index.html'
    problems, shots = {}, pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width in (320, 360, 375, 768, 1280):
            for scheme in ('light', 'dark'):
                page = browser.new_page(service_workers='block', viewport={'width': width, 'height': 800}, color_scheme=scheme)
                page.set_default_timeout(8000)
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.route('**/api/**', lambda r: r.fulfill(json={'users': [{'id': 1, 'name': 'Prueba'}], 'attempts': [], 'ok': True,
                    'text': '## Explicación\nSe usa **F = ma**.\n1. Sustituye `m`.\n- Unidades: N\n' + 'palabra_muy_larga_' * 8}))

                def check(view):
                    page.mouse.move(0, 0)
                    for problem in page.evaluate(CHECK):
                        problems.setdefault(problem, []).append(f'{view} {width}px {scheme}')
                    if shots:
                        page.screenshot(path=str(shots / f'{view}-{width}-{scheme}.png'), full_page=True)

                page.goto(url)
                page.wait_for_selector('text=Prueba'); check('nombres')
                page.click('button:text("Prueba")'); check('inicio')
                page.click('text=¿Qué examen elijo?'); page.locator('.subject summary').first.click(); page.locator('.more').first.click(); check('temas')
                page.click('text=Examen diario'); page.locator('.op').first.click(); page.click('text=Marcar como duda'); page.locator('.drop').nth(1).click(); check('pregunta')
                for i in range(1, 8):
                    page.click('text=Siguiente →'); page.locator('.op').nth(i % 4).click()
                page.click('.finish'); page.click('.finish'); check('resultado')
                check('revision plegada'); page.locator('details.review summary').first.click(); page.locator('.ask').first.click(); page.wait_for_selector('.md'); check('gemini')
                page.click('text=Ver mis estadísticas'); check('cuenta')
                page.locator('summary').first.click(); page.locator('.subject .more').first.click()
                page.locator('table .link').first.click(); page.locator('details.review summary').first.click(); check('preguntas')
                page.click('text=← Cuenta')
                page.click('text=← Inicio'); page.click('text=Formulario'); page.locator('.flash summary').first.click(); check('formulario')
                page.click('text=← Inicio'); page.click('.user')
                page.click('text=Historial de exámenes'); check('historial')
                page.click('text=Seleccionar para'); check('seleccion')
                page.click('text=Cancelar'); page.locator('.attempt').first.click(); check('detalle')
                for error in errors:
                    problems.setdefault('error de JavaScript: ' + error, []).append(f'{width}px {scheme}')
                page.close()
        browser.close()
    for problem, where in problems.items():
        print(f'- {problem}  [{len(where)}: {", ".join(where[:3])}]')
    print(f'{len(problems)} problemas')
    sys.exit(1 if problems else 0)

if __name__ == '__main__':
    main()
