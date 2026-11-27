# Practical 3: Develop Backend RESTful APIs to Serve a Machine Learning Model Using Flask

## Aim
To develop a RESTful API using Python Flask that loads a trained Machine Learning model and provides flower-species predictions through HTTP requests.

## Project Structure
```text
ML_REST_API_Project/
├── Iris.csv
├── explore_data.py
├── train_model.py
├── app.py
├── iris_model.pkl
├── index.html
├── requirements.txt
└── README.md
```

## Setup & Execution
1. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Explore the dataset:
   ```bash
   python explore_data.py
   ```
4. Train and save the ML model:
   ```bash
   python train_model.py
   ```
5. Start the Flask REST API server:
   ```bash
   python app.py
   ```

## API Endpoints
- `GET /` — Verify API is running
- `GET /health` — Server health check
- `GET /ui` — Optional HTML/JS Frontend
- `POST /predict` — Predict Iris flower species from 4 numerical features

## Example Request (`POST /predict`)
```json
{
  "features": [5.1, 3.5, 1.4, 0.2]
}
```

## Example Response
```json
{
  "prediction": "Iris-setosa",
  "confidence": 1.0,
  "status": "success"
}
```
