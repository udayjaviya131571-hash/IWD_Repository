import os
import re

POSITIVE_WORDS = {
    "love", "loved", "loving", "great", "excellent", "wonderful", "amazing",
    "awesome", "good", "best", "happy", "enjoy", "enjoyed", "useful", "fast",
    "clean", "helpful", "fantastic", "superb", "nice", "perfect", "brilliant",
    "pleasant", "satisfied", "recommend", "impressive", "smooth", "easy",
}

NEGATIVE_WORDS = {
    "hate", "hated", "terrible", "horrible", "bad", "worst", "disappointed",
    "disappointing", "poor", "unhappy", "awful", "slow", "broken", "useless",
    "annoying", "crash", "crashed", "error", "bug", "bugs", "fail", "failed",
    "pathetic", "frustrating", "ugly", "waste", "boring", "rude", "sad",
}

NEGATIONS = {"not", "no", "never", "dont", "don't", "isnt", "isn't", "wasnt", "wasn't"}


class SentimentService:
    """Uses Hugging Face Transformers pipeline when enabled, with fast lexicon fallback."""

    def __init__(self):
        self.model = None
        self.engine = "lexicon-fallback"
        use_transformers = os.getenv("USE_TRANSFORMERS", "false").lower() == "true"

        if use_transformers:
            try:
                from transformers import pipeline
                print("[AI] Loading Hugging Face sentiment-analysis pipeline...")
                self.model = pipeline("sentiment-analysis")
                self.engine = "huggingface-transformers"
                print("[AI] Transformer sentiment model loaded successfully.")
            except Exception as exc:
                print(f"[AI] Could not load transformers ({exc}). Falling back to lexicon analyzer.")

    def predict(self, text: str) -> dict:
        if self.model is not None:
            result = self.model(text)[0]
            return {
                "text": text,
                "sentiment": result["label"].upper(),
                "confidence": round(float(result["score"]), 4),
                "engine": self.engine,
            }

        # Lightweight rule-based fallback (works instantly without GPU/PyTorch)
        tokens = re.findall(r"[a-zA-Z']+", text.lower())
        pos_score = 0
        neg_score = 0

        for i, word in enumerate(tokens):
            negated = i > 0 and tokens[i - 1] in NEGATIONS
            if word in POSITIVE_WORDS:
                if negated:
                    neg_score += 1
                else:
                    pos_score += 1
            elif word in NEGATIVE_WORDS:
                if negated:
                    pos_score += 1
                else:
                    neg_score += 1

        if pos_score > neg_score:
            sentiment = "POSITIVE"
            confidence = min(0.995, 0.78 + 0.08 * (pos_score - neg_score))
        elif neg_score > pos_score:
            sentiment = "NEGATIVE"
            confidence = min(0.995, 0.78 + 0.08 * (neg_score - pos_score))
        else:
            sentiment = "NEUTRAL"
            confidence = 0.725

        return {
            "text": text,
            "sentiment": sentiment,
            "confidence": round(confidence, 4),
            "engine": self.engine,
        }


sentiment_service = SentimentService()
