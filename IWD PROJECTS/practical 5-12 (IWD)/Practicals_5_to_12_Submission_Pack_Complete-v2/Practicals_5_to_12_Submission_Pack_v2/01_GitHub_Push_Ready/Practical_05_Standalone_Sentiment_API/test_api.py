"""
Experiment 5 Automated API Test Script
Tests 5 positive sentences, 5 negative sentences, and invalid/empty inputs.
Run while `python app.py` is active on http://127.0.0.1:5000
"""
import requests

BASE_URL = "http://127.0.0.1:5000"

TEST_CASES = [
    ("I really enjoyed this product.", "POSITIVE"),
    ("I love this application.", "POSITIVE"),
    ("The service was excellent.", "POSITIVE"),
    ("This product is wonderful.", "POSITIVE"),
    ("The application is very useful.", "POSITIVE"),
    ("I am very disappointed.", "NEGATIVE"),
    ("The application is terrible.", "NEGATIVE"),
    ("I hate this product.", "NEGATIVE"),
    ("The service was very poor.", "NEGATIVE"),
    ("I am extremely unhappy with this service.", "NEGATIVE"),
]


def main():
    print("1. Checking GET / ...")
    r = requests.get(f"{BASE_URL}/", timeout=10)
    print("   Response:", r.status_code, r.json())

    print("\n2. Testing 10 Sentiment Sentences (POST /predict):")
    print(f"{'No.':<4} | {'Input Text':<44} | {'Predicted':<10} | {'Confidence':<10} | {'Match'}")
    print("-" * 88)
    for idx, (text, expected) in enumerate(TEST_CASES, start=1):
        res = requests.post(f"{BASE_URL}/predict", json={"text": text}, timeout=15)
        data = res.json()
        pred = data.get("sentiment", "ERR")
        conf = data.get("confidence", 0.0)
        ok = "PASS" if pred == expected else "DIFF"
        print(f"{idx:<4} | {text:<44} | {pred:<10} | {conf:<10} | {ok}")

    print("\n3. Testing Empty Input Handling:")
    r_empty = requests.post(f"{BASE_URL}/predict", json={"text": ""}, timeout=10)
    print("   Empty text ->", r_empty.status_code, r_empty.json())

    r_invalid = requests.post(
        f"{BASE_URL}/predict",
        data="not-json",
        headers={"Content-Type": "application/json"},
        timeout=10,
    )
    print("   Invalid JSON ->", r_invalid.status_code, r_invalid.json())


if __name__ == "__main__":
    main()
