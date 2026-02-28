import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Scikit-learn imports for preprocessing
from sklearn.model_selection import train_test_split, RandomizedSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer

# Scikit-learn imports for modeling
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier

# Scikit-learn imports for evaluation
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

print("=========================================")
print("      IMPROVED MACHINE LEARNING PIPELINE")
print("=========================================\n")

# ---------------------------------------------------------
# 1. DATA LOADING
# ---------------------------------------------------------
print("[1/6] Loading data...")
try:
    # Load the dataset
    df = pd.read_csv('cardio.csv')
    # Drop the index column if it exists
    if 'Unnamed: 0' in df.columns:
        df = df.drop(columns=['Unnamed: 0'])
    print(f"Data loaded successfully. Shape: {df.shape}")
except FileNotFoundError:
    print("Error: 'cardio.csv' not found. Please ensure the file is in the same directory.")
    exit()

# Separate features (X) and target (y)
X = df.drop(columns=['cardio'])
y = df['cardio']

# Identify numerical and categorical features
# age(days), height, weight, bp_hi, bp_lo are continuous
# gender, cholesterol, gluc, smoke, alco, active are categorical
numerical_features = ['age', 'height', 'weight', 'bp_hi', 'bp_lo']
categorical_features = ['gender', 'cholesterol', 'gluc', 'smoke', 'alco', 'active']

# Use only columns that exist in the dataframe
numerical_features = [col for col in numerical_features if col in X.columns]
categorical_features = [col for col in categorical_features if col in X.columns]

# ---------------------------------------------------------
# 2. DATA CLEANING & MISSING VALUES
# ---------------------------------------------------------
print("\n[2/6] Cleaning data and handling missing values...")

# Create imputers
# For numerical data, we use the median strategy because it's robust to outliers
num_imputer = SimpleImputer(strategy='median')
# For categorical data, we use the most frequent (mode) strategy
cat_imputer = SimpleImputer(strategy='most_frequent')

# Apply imputers
X_num = pd.DataFrame(num_imputer.fit_transform(X[numerical_features]), columns=numerical_features)
X_cat = pd.DataFrame(cat_imputer.fit_transform(X[categorical_features]), columns=categorical_features)

# Combine them back
X_cleaned = pd.concat([X_num, X_cat], axis=1)
print("Missing values handled using median (for numerical) and mode (for categorical).")

# ---------------------------------------------------------
# 3. DETECTING AND HANDLING OUTLIERS
# ---------------------------------------------------------
print("\n[3/6] Handling outliers...")
# Outliers in blood pressure and height/weight can mislead the model.
# We will use the Interquartile Range (IQR) method to "clip" outliers 
# so they don't skew our data, without deleting the rows entirely.

def clip_outliers(series):
    Q1 = series.quantile(0.25)
    Q3 = series.quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    # Clip values to be within the bounds
    return series.clip(lower=lower_bound, upper=upper_bound)

for col in ['weight', 'bp_hi', 'bp_lo']:
    if col in X_cleaned.columns:
        X_cleaned[col] = clip_outliers(X_cleaned[col])

print("Outliers handled using IQR clipping.")

# Note: For categorical variables, they are already label encoded in this dataset (e.g. 0,1,2,3)
# If we had text categories (e.g. 'Male', 'Female'), we would use pd.get_dummies() or OneHotEncoder here.

# ---------------------------------------------------------
# 4. DATA SPLITTING & FEATURE SCALING
# ---------------------------------------------------------
print("\n[4/6] Splitting data and feature scaling...")

# Train-test split (80% training, 20% testing)
X_train, X_test, y_train, y_test = train_test_split(X_cleaned, y, test_size=0.2, random_state=42, stratify=y)

# Feature Scaling using StandardScaler
# Models like Logistic Regression perform much better when numbers are on a similar scale
scaler = StandardScaler()
X_train_scaled = X_train.copy()
X_test_scaled = X_test.copy()

# We only scale numerical features, not categorical ones
X_train_scaled[numerical_features] = scaler.fit_transform(X_train[numerical_features])
X_test_scaled[numerical_features] = scaler.transform(X_test[numerical_features])

print(f"Training set: {X_train_scaled.shape[0]} samples")
print(f"Testing set: {X_test_scaled.shape[0]} samples")

# ---------------------------------------------------------
# 5. MODEL TRAINING & HYPERPARAMETER TUNING
# ---------------------------------------------------------
print("\n[5/6] Training models...")

# We will test three models:
models = {
    "Logistic Regression": LogisticRegression(max_iter=1000, random_state=42),
    "Random Forest": RandomForestClassifier(random_state=42),
    "Gradient Boosting": GradientBoostingClassifier(random_state=42) # XGBoost alternative that doesn't need external pip install
}

best_model_name = ""
best_model = None
best_accuracy = 0

for name, model in models.items():
    print(f"Training {name}...")
    model.fit(X_train_scaled, y_train)
    y_pred = model.predict(X_test_scaled)
    acc = accuracy_score(y_test, y_pred)
    
    if acc > best_accuracy:
        best_accuracy = acc
        best_model_name = name
        best_model = model

print(f"\nThe best base model is {best_model_name} with Accuracy = {best_accuracy:.4f}")

print(f"\nPerforming Hyperparameter Tuning on {best_model_name}...")
# Let's tune the best model using RandomizedSearchCV
if best_model_name == "Logistic Regression":
    param_dist = {"C": [0.01, 0.1, 1, 10], "solver": ["lbfgs", "liblinear"]}
elif best_model_name == "Random Forest":
    param_dist = {"n_estimators": [50, 100, 200], "max_depth": [5, 10, None], "min_samples_split": [2, 5, 10]}
else:
    param_dist = {"n_estimators": [50, 100], "learning_rate": [0.01, 0.1, 0.2], "max_depth": [3, 5]}

random_search = RandomizedSearchCV(best_model, param_distributions=param_dist, n_iter=5, cv=3, scoring='accuracy', random_state=42, n_jobs=-1)
random_search.fit(X_train_scaled, y_train)

tuned_model = random_search.best_estimator_
print(f"Best parameters found: {random_search.best_params_}")

# ---------------------------------------------------------
# 6. FINAL EVALUATION
# ---------------------------------------------------------
print("\n[6/6] Final Evaluation on Test Set...")

# Predict using the tuned model
y_pred_final = tuned_model.predict(X_test_scaled)

# Calculate metrics
acc = accuracy_score(y_test, y_pred_final)
prec = precision_score(y_test, y_pred_final)
rec = recall_score(y_test, y_pred_final)
f1 = f1_score(y_test, y_pred_final)
cm = confusion_matrix(y_test, y_pred_final)

print("-----------------------------------------")
print("          PERFORMANCE METRICS            ")
print("-----------------------------------------")
print(f"Accuracy:  {acc:.4f}  (Overall correctness)")
print(f"Precision: {prec:.4f}  (When it predicts disease, how often is it right?)")
print(f"Recall:    {rec:.4f}  (How many actual diseases did it find?)")
print(f"F1-score:  {f1:.4f}  (Balance of Precision and Recall)")
print("\nConfusion Matrix:")
print(cm)
print("-----------------------------------------")
print("\nPipeline execution complete! Great job improving your ML structure!")

import os
import joblib

print("\n--- Phase 8: Exporting Models for Backend API ---")
# Create backend directory if it doesn't exist
backend_dir = os.path.join(os.getcwd(), 'backend')
os.makedirs(backend_dir, exist_ok=True)

# Save the scaler
scaler_path = os.path.join(backend_dir, 'scaler.pkl')
joblib.dump(scaler, scaler_path)
print(f"Scaler saved to {scaler_path}")

# Save the tuned model
model_path = os.path.join(backend_dir, 'model.pkl')
joblib.dump(tuned_model, model_path)
print(f"Tuned Model saved to {model_path}")

print("\n🚀 Export finished successfully!")
