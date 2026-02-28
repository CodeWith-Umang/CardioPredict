from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import os
import json
import uuid
import datetime
import random

app = Flask(__name__)
# Enable CORS for the React frontend (running on port 5173 by default)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Determine the absolute directory where this app.py file is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load the saved ML model and scaler globally
model_path = os.path.join(BASE_DIR, 'model.pkl')
scaler_path = os.path.join(BASE_DIR, 'scaler.pkl')

PATIENTS_FILE = os.path.join(BASE_DIR, 'patients.json')

def load_patients():
    if not os.path.exists(PATIENTS_FILE):
        return []
    with open(PATIENTS_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_patients(patients):
    with open(PATIENTS_FILE, 'w', encoding='utf-8') as f:
        json.dump(patients, f, indent=4)
        
# Initialize with mock data if empty
if not os.path.exists(PATIENTS_FILE):
    initial_data = [
        { "id": "PT-8291", "name": "Sarah Jenkins", "age": 45, "gender": "Female", "bmi": 24.2, "bp": "120/80", "lastScan": "Today", "risk": "Low", "prediction": 0 },
        { "id": "PT-1033", "name": "Marcus Webb", "age": 58, "gender": "Male", "bmi": 29.1, "bp": "145/90", "lastScan": "Yesterday", "risk": "High", "prediction": 1 },
        { "id": "PT-4217", "name": "Elena Rostova", "age": 62, "gender": "Female", "bmi": 31.5, "bp": "150/95", "lastScan": "Oct 12, 2025", "risk": "High", "prediction": 1 }
    ]
    save_patients(initial_data)

try:
    model = joblib.load(model_path)
    scaler = joblib.load(scaler_path)
    print("✅ Model and Scaler loaded successfully.")
except Exception as e:
    print(f"❌ Error loading model/scaler: {e}")
    print("⚠️ Please run improved_ml_pipeline.py first to generate the .pkl files.")
    model, scaler = None, None

@app.route('/api/login', methods=['POST'])
def login():
    """
    Login Endpoint for the SaaS Frontend.
    Checks for specific test credentials.
    """
    data = request.json
    email = data.get('email')
    password = data.get('password')

    # Specific production credentials per user request
    ACCOUNTS = {
        "user@example.com": {"password": "User#example.com", "role": "user", "name": "Standard Provider"},
        "admin@example.com": {"password": "Admin#example.com", "role": "admin", "name": "System Administrator"}
    }

    if email in ACCOUNTS and password == ACCOUNTS[email]["password"]:
        user_info = ACCOUNTS[email]
        return jsonify({
            "message": "Login successful",
            "token": "sk_heart_jwt_" + str(uuid.uuid4()),
            "user": {
                "name": user_info["name"],
                "email": email,
                "role": user_info["role"]
            }
        }), 200
    
    return jsonify({"message": "Invalid email or password. Please check your credentials."}), 401

@app.route('/api/patients', methods=['GET'])
def get_patients():
    patients = load_patients()
    return jsonify(patients), 200

@app.route('/api/patients', methods=['POST'])
def add_patient():
    data = request.json
    name = data.get('name')
    age = data.get('age')
    
    if not name or not age:
        return jsonify({"error": "Name and age are required fields."}), 400
        
    patients = load_patients()
    
    for p in patients:
        if p['name'].lower() == name.lower() and str(p['age']) == str(age):
            return jsonify({"error": f"Patient {name} ({age} yrs) already exists in the system."}), 409
            
    try:
        age_num = float(age)
        height = float(data.get('height', 170))
        weight = float(data.get('weight', 70))
        # Simple manual BMI calculate if needed
        bmi = round(weight / ((height/100)**2), 1)
    except:
        bmi = 0

    new_patient = {
        "id": f"PT-{random.randint(1000, 9999)}",
        "name": name,
        "age": age,
        "gender": data.get('gender', 'Unknown'),
        "bmi": bmi,
        "bp": f"{data.get('ap_hi', 120)}/{data.get('ap_lo', 80)}",
        "lastScan": datetime.datetime.now().strftime("%b %d, %Y"),
        "risk": data.get('risk_status', 'Unknown').split(' ')[0], # Just 'High' or 'Healthy'
        "prediction": data.get('prediction_class', 0)
    }
    
    patients.insert(0, new_patient)
    save_patients(patients)
    
    return jsonify({"message": "Patient added successfully", "patient": new_patient}), 201

@app.route('/api/predict', methods=['POST'])
def predict():
    """
    ML Model Inference Endpoint.
    """
    if not model or not scaler:
         return jsonify({"error": "ML Model is not loaded on the backend."}), 500

    try:
        data = request.json
        model_type = data.get('model', 'rf')
        print(f"Requesting inference using model type: {model_type}")
        
        # Mapping frontend IDs to human names for logs
        model_names = {
            'rf': 'Random Forest',
            'lr': 'Logistic Regression',
            'gb': 'Gradient Boosting'
        }
        
        # Convert incoming data to DataFrame
        # Convert incoming data to DataFrame
        # Map frontend fields to match original dataset expectations (bp_hi/bp_lo)
        input_data = pd.DataFrame({
            'age': [int(data.get('age', 50)) * 365], # Convert years to days
            'height': [int(data.get('height', 165))],
            'weight': [float(data.get('weight', 70))],
            'bp_hi': [int(data.get('ap_hi', 120))],
            'bp_lo': [int(data.get('ap_lo', 80))],
            'gender': [int(data.get('gender', 1))],
            'cholesterol': [int(data.get('cholesterol', 1))],
            'gluc': [int(data.get('gluc', 1))],
            'smoke': [int(data.get('smoke', 0))],
            'alco': [int(data.get('alco', 0))],
            'active': [int(data.get('active', 1))]
        })

        num_cols = ['age', 'height', 'weight', 'bp_hi', 'bp_lo']
        input_data[num_cols] = scaler.transform(input_data[num_cols])

        prediction_val = int(model.predict(input_data)[0])
        prediction_proba = float(model.predict_proba(input_data)[0][prediction_val])

        return jsonify({
            "success": True,
            "prediction_class": prediction_val,
            "risk_status": "High Risk of Cardiovascular Disease" if prediction_val == 1 else "Healthy / Low Risk",
            "confidence": f"{prediction_proba * 100:.2f}%",
            "message": "Prediction complete."
        }), 200

    except Exception as e:
        print(f"Prediction Error: {str(e)}")
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    # Run the Flask app
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port)
