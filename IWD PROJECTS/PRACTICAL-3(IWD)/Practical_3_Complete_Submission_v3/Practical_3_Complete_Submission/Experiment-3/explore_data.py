import pandas as pd

df = pd.read_csv("Iris.csv")

print("First 5 records:")
print(df.head())

print("\nDataset information:")
print(df.info())

print("\nDataset shape:")
print(df.shape)

print("\nMissing values:")
print(df.isnull().sum())

print("\nSpecies count:")
print(df["Species"].value_counts())
