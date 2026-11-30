
from flask import Flask, render_template, request, jsonify
from healthcare_engine import generate_response

app = Flask(__name__)


# Main application page

@app.route("/")
def home():

    return render_template("index.html")


# Server status

@app.route("/api/health", methods=["GET"])
def health_check():

    return jsonify({
        "status": "running",
        "application": "Rural Health Companion"
    })


# Healthcare chat API

@app.route("/api/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Invalid request"
        }), 400

    message = data.get("message", "")
    language = data.get("language", "en-IN")
    previous = data.get("context", "")

    if not isinstance(message, str):
        return jsonify({
            "error": "Invalid message"
        }), 400

    if not isinstance(language, str):
        language = "en-IN"

    if not isinstance(previous, str):
        previous = ""

    message = message.strip()

    if not message or len(message) > 1000:

        return jsonify({
            "error": "Enter a message of 1 to 1000 characters"
        }), 400

    result = generate_response(
        message,
        language,
        previous
    )

    return jsonify(result)


# Start Flask server

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=3000,
        debug=False
    )
