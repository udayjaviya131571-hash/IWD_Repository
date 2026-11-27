import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# Load dataset
df = pd.read_csv("Iris.csv")
print("First 5 records:")
print(df.head())
print("\nDataset shape:")
print(df.shape)

# Remove unnecessary Id column
if "Id" in df.columns:
    df = df.drop("Id", axis=1)

# Separate features and target
X = df[["SepalLengthCm", "SepalWidthCm", "PetalLengthCm", "PetalWidthCm"]]
y = df["Species"]

# Encode target labels
encoder = LabelEncoder()
y = encoder.fit_transform(y)

# Split dataset (80% Training, 20% Testing)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Create and train Random Forest model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Evaluate model
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print("\nAccuracy:", accuracy)
print("\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=encoder.classes_))

# Save model and encoder
joblib.dump(
    {
        "model": model,
        "encoder": encoder
    },
    "iris_model.pkl"
)
print("\nModel saved as iris_model.pkl")
