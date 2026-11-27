from flask import Flask, request, jsonify, send_from_directory
import joblib
import numpy as np

app = Flask(__name__)

# Load trained model and label encoder
data = joblib.load("iris_model.pkl")
model = data["model"]
encoder = data["encoder"]


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Iris ML REST API is running"
    })


@app.route("/ui", methods=["GET"])
def ui():
    return send_from_directory(".", "index.html")


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        req_data = request.get_json()
        if not req_data or "features" not in req_data:
            return jsonify({"error": "Missing 'features' key in JSON body"}), 400

        features = req_data["features"]

        if len(features) != 4:
            return jsonify({
                "error": "Exactly 4 features are required"
            }), 400

        input_data = np.array(features, dtype=float).reshape(1, -1)
        prediction = model.predict(input_data)
        predicted_class = encoder.inverse_transform(prediction)[0]

        probability = model.predict_proba(input_data)[0]
        confidence = float(max(probability))

        return jsonify({
            "prediction": predicted_class,
            "confidence": round(confidence, 4),
            "status": "success"
        })
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 400


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
