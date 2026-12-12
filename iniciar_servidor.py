import http.server
import socketserver
import socket
import webbrowser
import os

PORT = 8080

def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Evitar cache para ver siempre la última versión
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    local_ip = get_local_ip()
    url_local = f"http://localhost:{PORT}"
    url_movil = f"http://{local_ip}:{PORT}"

    print("=" * 65)
    print(" 🗳️  SERVIDOR DE RECUENTO ELECTORAL INICIADO")
    print("=" * 65)
    print(f"\n🏛️  VERSIÓN OFICIAL (Día de elecciones, sin simulaciones):")
    print(f"   💻 Ordenador:   {url_local}/oficial.html")
    print(f"   📱 Móvil/Tablet: {url_movil}/oficial.html")
    print(f"\n🧪  VERSIÓN DE PRUEBA / MUESTRA (Con censo demo y simulación):")
    print(f"   💻 Ordenador:   {url_local}/index.html")
    print(f"   📱 Móvil/Tablet: {url_movil}/index.html")
    print("\n" + "=" * 65)
    print("Pulsa Ctrl + C en esta ventana para detener el servidor.")
    print("=" * 65)

    try:
        webbrowser.open(f"{url_local}/oficial.html")
    except Exception:
        pass

    with socketserver.TCPServer(("", PORT), CustomHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor detenido.")
