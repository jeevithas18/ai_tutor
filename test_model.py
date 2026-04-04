from http.server import BaseHTTPRequestHandler, HTTPServer
import urllib.parse
from ml.mental_health import get_mood
from ml.learning_speed import train_speed_model, get_speed_category
from ml.learning_growth import detect_learning_style

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        path, _, query_string = self.path.partition("?")
        params = urllib.parse.parse_qs(query_string)

        if path == "/mood":
            text = params.get("text", [""])[0]
            mood, score = get_mood(text)
            response = f"Mood: {mood}, Score: {score}"

        elif path == "/speed":
            model, df = train_speed_model()
            speed = get_speed_category(df['cluster'].iloc[-1])
            response = f"Learning Speed: {speed}"

        elif path == "/growth":
            query = params.get("query", [""])[0]
            style = detect_learning_style(query)
            response = f"Learning Style: {style}"

        else:
            response = "Invalid Route"

        self.send_response(200)
        self.send_header("Content-type", "text/plain")
        self.end_headers()
        self.wfile.write(response.encode())

server = HTTPServer(("localhost", 5000), Handler)
print("Running on http://localhost:5000")
server.serve_forever()
