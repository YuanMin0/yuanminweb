"""PDF 生成用的本地静态服务：把 js/auth.js 替换为空壳，避免生成时被门禁跳转。

用法：python _tools/_pdfserver.py [port]（默认 8765）
"""
import http.server
import os
import socketserver
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765

STUB = b"window.WB = window.WB || {};"


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def _api(self):
        body = b'{}'
        self.send_response(200)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.path.startswith('/api/'):
            return self._api()
        self.send_error(405)

    def do_GET(self):
        if self.path.startswith('/api/'):
            return self._api()
        if self.path.split('?')[0].endswith('/js/auth.js'):
            self.send_response(200)
            self.send_header('Content-Type', 'application/javascript; charset=utf-8')
            self.send_header('Content-Length', str(len(STUB)))
            self.end_headers()
            self.wfile.write(STUB)
            return
        return super().do_GET()

    def log_message(self, *a):
        pass


socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('127.0.0.1', PORT), Handler) as httpd:
    print('serving', ROOT, 'on', PORT, flush=True)
    httpd.serve_forever()
