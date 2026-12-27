"""Pruebas del aviso de tiempo, el filtro de falladas y el guardado sin almacenamiento local.
Uso: python3 tests/ux_test.py   (requiere playwright con Chromium; la API se simula)"""
import functools, http.server, threading
from playwright.sync_api import sync_playwright
from css_test import PUBLIC, Quiet

def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(PUBLIC)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_address[1]}/index.html'
    sent, errors = [], []

    def api(route):
        if route.request.method == 'POST' and 'attempts' in route.request.url:
            if route.request.post_data_json['uid'] == 'malo':
                return route.fulfill(status=400, json={'error': 'Intento no válido.'})
            sent.append(route.request.post_data_json)
        route.fulfill(json={'users': [], 'user': {'id': 1, 'name': 'Prueba'}, 'attempts': [], 'ok': True})

    with sync_playwright() as p:
        browser = p.chromium.launch()

        def enter():
            page = browser.new_context(service_workers='block', viewport={'width': 360, 'height': 730}).new_page()
            page.set_default_timeout(8000)
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.route('**/api/**', api)
            page.clock.install()
            page.goto(url)
            page.fill('input', 'Prueba'); page.click('text=Entrar como nuevo')
            return page

        page = enter()
        page.click('text=¿Qué examen elijo?')
        assert page.locator('text=Para todos los días').is_visible()
        page.click('text=Examen diario')
        assert page.locator('#low').count() == 0
        page.clock.run_for(21 * 60 * 1000 + 2000)  # quedan menos de 5 de los 26 minutos
        assert page.locator('#low').count() == 1 and page.locator('#clk.low').count() == 1
        print('ok aviso de poco tiempo')
        # se contestan preguntas hasta tener al menos un acierto y un fallo
        answer = page.evaluate('() => S.qs.map(q => [q.o.indexOf(q.c), q.o.findIndex(o => o !== q.c)])')
        page.locator('.op').nth(answer[0][0]).click(); page.click('text=Siguiente →')
        page.locator('.op').nth(answer[1][1]).click()
        page.clock.run_for(6 * 60 * 1000)
        assert page.locator('text=Se acabó el tiempo.').is_visible()
        print('ok fin por tiempo')
        page.click('text=Ver solo falladas')
        assert page.locator('details.review:visible').count() == 19
        page.locator('.map button').first.click()  # la primera fue correcta: quita el filtro
        assert page.locator('details.review:visible').count() == 20
        print('ok filtro de falladas')

        sent.clear()
        page = enter()
        page.evaluate("() => { Storage.prototype.setItem = () => { throw new DOMException('lleno', 'QuotaExceededError') } }")
        page.click('text=Examen diario'); page.locator('.op').first.click()
        assert page.locator('text=no está guardando el avance').is_visible()
        page.click('.finish'); page.click('.finish')
        page.wait_for_selector('text=este dispositivo no pudo guardar copia')
        assert len(sent) == 1
        print('ok sin almacenamiento el examen llega al servidor')

        sent.clear()
        page = enter()
        page.wait_for_selector('text=Registro guardado.')
        page.evaluate("""() => write('simipn:1:pendientes', ['malo', 'bueno'].map(uid =>
          ({uid, at: '2026-01-01T00:00:00Z', name: uid, n: 0, x: 0, total: 1, done: true, r: []})))""")
        page.evaluate('() => push()')
        page.wait_for_function("() => JSON.parse(localStorage.getItem('simipn:1:pendientes')).length === 1")
        assert [a['uid'] for a in sent] == ['bueno']
        print('ok un examen rechazado no detiene la cola')

        assert not errors, errors
        browser.close()
    server.shutdown()
    print('ux correcta')

main()
