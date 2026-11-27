from flask import Flask, request, jsonify
from transformers import pipeline

app = Flask(__name__)

print("Loading sentiment analysis model...")
sentiment_model = pipeline("sentiment-analysis")
print("Model loaded successfully!")


@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Sentiment Analysis API is running"})


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True)
    if data is None:
        return jsonify({"error": "Invalid JSON request"}), 400

    text = data.get("text", "")
    if not isinstance(text, str) or not text.strip():
        return jsonify({"error": "Text is required"}), 400

    result = sentiment_model(text)[0]
    return jsonify({
        "text": text,
        "sentiment": result["label"],
        "confidence": round(float(result["score"]), 4),
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
