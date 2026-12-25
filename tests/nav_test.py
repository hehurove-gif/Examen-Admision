"""Pruebas de navegación: Atrás, Adelante y recargar se quedan dentro del simulador.
Uso: python3 tests/nav_test.py   (requiere playwright con Chromium; la API se simula)"""
import functools, http.server, threading
from playwright.sync_api import sync_playwright
from css_test import PUBLIC, Quiet

def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(PUBLIC)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_address[1]}/index.html'
    saved, errors = [], []

    def api(route):
        if route.request.method == 'POST' and 'attempts' in route.request.url:
            a = route.request.post_data_json
            saved.append({**a, 'n': sum(x['ok'] for x in a['r']), 'x': len(a['r'])})
        route.fulfill(json={'users': [], 'user': {'id': 1, 'name': 'Prueba'}, 'attempts': saved, 'ok': True})

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(service_workers='block')
        page.set_default_timeout(8000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/api/**', api)

        def at(hash_, title, step):
            page.wait_for_timeout(150)
            now = page.evaluate('location.hash')
            heading = page.locator('h1, header').first.inner_text()
            assert now.startswith(hash_) and title in heading, f'{step}: dirección {now!r}, título {heading!r}'
            print('ok', step)

        def back(): page.go_back()

        page.goto('about:blank'); page.goto(url)
        page.fill('input', 'Prueba'); page.click('text=Entrar como nuevo'); at('#/', 'Simulacro', 'inicio')
        page.click('text=Examen diario'); at('#/examen', 'Pregunta 1', 'examen')
        page.locator('.op').first.click(); page.click('text=Siguiente →')
        back(); at('#/', 'Simulacro', 'atrás en el examen vuelve al inicio')
        assert page.locator('text=Continuar').count() == 1
        page.go_forward(); at('#/examen', 'Pregunta 2', 'adelante retoma el examen')
        # varias respuestas para que haya temas con fallas en la cuenta
        for i in range(8):
            page.locator('.op').nth(i % 4).click(); page.click('text=Siguiente →')
        page.click('.finish'); page.click('.finish'); page.click('text=Ver mis estadísticas'); at('#/cuenta', 'Cuenta', 'cuenta')
        page.click('text=Ver mis preguntas'); at('#/preguntas?f=bad', 'Tus preguntas', 'preguntas')
        page.click('text=Todas ('); at('#/preguntas?f=all', 'Tus preguntas', 'filtro todas')
        page.click('text=Con duda ('); at('#/preguntas?f=doubt', 'Tus preguntas', 'filtro duda')
        back(); at('#/preguntas?f=all', 'Tus preguntas', 'atrás deshace un filtro')
        back(); at('#/preguntas?f=bad', 'Tus preguntas', 'atrás deshace otro')
        back(); at('#/cuenta', 'Cuenta', 'atrás a cuenta')
        page.locator('table .link').first.click(); at('#/preguntas?f=all&m=', 'Tus preguntas', 'filtro por tema')
        page.reload(); at('#/preguntas?f=all&m=', 'Tus preguntas', 'recargar conserva el filtro')
        assert page.locator('text=Quitar filtro').count() == 1
        page.click('text=Quitar filtro'); at('#/preguntas?f=all', 'Tus preguntas', 'quitar filtro')
        back(); at('#/preguntas?f=all&m=', 'Tus preguntas', 'atrás recupera el filtro')
        page.click('text=← Cuenta'); at('#/cuenta', 'Cuenta', 'botón a cuenta')
        page.click('text=Historial de exámenes'); at('#/historial', 'Historial', 'historial')
        page.locator('.attempt').first.click(); at('#/historial/', 'Diario', 'detalle')
        page.reload(); at('#/historial/', 'Diario', 'recargar conserva el detalle')
        page.click('text=← Historial'); at('#/historial', 'Historial', 'botón a historial')
        back(); at('#/cuenta', 'Cuenta', 'atrás a cuenta desde historial')
        assert not errors, errors
        browser.close()
    print('navegación correcta')

if __name__ == '__main__':
    main()
