"""Repaso espaciado, formulario, progreso y modo sin conexión. Uso: python3 tests/extras_test.py"""
import functools, http.server, re, threading
from playwright.sync_api import sync_playwright
from css_test import PUBLIC, Quiet

def main():
    listed = set(re.findall(r"'([^']+)'", (PUBLIC / 'sw.js').read_text().split('const FILES=')[1].split(';')[0]))
    used = set(re.findall(r'(?:src|href)="([^":]+)"', (PUBLIC / 'index.html').read_text()))
    assert not used - listed, f'faltan en sw.js: {used - listed}'
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(PUBLIC)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_address[1]}/'
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context()
        page = context.new_page(); page.set_default_timeout(8000)
        errors = []; page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(url)
        # escalones: falla el día 1; aciertos los días 2, 5 y 12 la sacan de la cola
        steps = page.evaluate('''() => {
          const at = d => new Date(2026, 0, d, 12).toISOString();
          const run = days => schedule(days.map(([d, ok]) => ({at: at(d), r: [{k: 'x', ok, resp: 'r'}]}))).map(x => x.step + ' ' + x.due);
          return [run([[1,0]]), run([[1,0],[1,1]]), run([[1,0],[2,1]]), run([[1,0],[2,1],[5,1]]), run([[1,0],[2,1],[5,1],[12,1]])];
        }''')
        assert steps == [['0 2026-01-02'], ['0 2026-01-02'], ['1 2026-01-05'], ['2 2026-01-12'], []], steps
        print('ok escalones')
        page.evaluate('''() => {
          const q = Q.find(q => q.m === 'Física' && q.g === '1.6.19'), at = new Date(Date.now() - 2 * 864e5).toISOString();
          localStorage.setItem('simipn:usuario', JSON.stringify({id: 1, name: 'Prueba'}));
          localStorage.setItem('simipn:1:historial', JSON.stringify([{uid: 'a', at, name: 'Diario', n: 0, x: 1, total: 1, done: true,
            r: [{k: q.m + '|' + q.t, m: q.m, g: q.g, ok: 0, resp: q.o[1], c: q.c, o: q.o, why: 'formula', s: 40}]}]));
        }''')
        page.evaluate('navigator.serviceWorker.ready.then(() => 1)')
        # las explicaciones de Gemini siguen ahí al recargar, sin volver a pedirlas
        calls = []
        page.route('**/api/ai', lambda r: (calls.append(1), r.fulfill(json={'text': 'Explicación guardada'})))
        page.route('**/api/users', lambda r: r.abort())
        def detail():
            page.goto(url); page.reload(); page.click('.user'); page.click('text=Historial de exámenes')
            page.locator('.attempt').first.click()
            page.evaluate("() => document.querySelectorAll('details').forEach(d => d.open = true)")
        detail(); page.click('text=Explícame esta pregunta'); page.wait_for_selector('text=Explicación guardada')
        page.locator('text=Leí mal').click()  # marcar la causa no debe perder la conversación
        detail(); page.wait_for_selector('text=Explicación guardada')
        assert len(calls) == 1
        page.click('text=¿En qué me equivoqué?'); page.wait_for_function("() => document.querySelectorAll('.ai .md').length === 2")
        assert len(calls) == 2 and page.locator('text=Volver a generar').count() == 1
        page.locator('text=No me sabía la fórmula').click()  # el formulario se prueba después
        print('ok explicaciones guardadas'); page.goto(url)
        context.set_offline(True); page.reload()
        page.click('text=Repaso de hoy · 1 pregunta'); assert page.locator('.op').count() == 4
        print('ok repaso sin conexión')
        page.click('text=Inicio'); page.click('text=Formulario')
        assert page.locator('h2').first.inner_text().endswith('(1)'); print('ok formulario')
        page.click('text=← Inicio'); page.click('.user'); assert page.locator('.chart svg').count() == 2; print('ok progreso')
        assert not errors, errors
        browser.close()

if __name__ == '__main__':
    main()
