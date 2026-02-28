import json
import uuid
import datetime

# --- Add this right below BASE_DIR in app.py ---
PATIENTS_FILE = os.path.join(BASE_DIR, 'patients.json')

def load_patients():
    if not os.path.exists(PATIENTS_FILE):
        return []
    with open(PATIENTS_FILE, 'r') as f:
        return json.load(f)

def save_patients(patients):
    with open(PATIENTS_FILE, 'w') as f:
        json.dump(patients, f, indent=4)
        
# Initialize with mock data if empty
if not os.path.exists(PATIENTS_FILE):
    initial_data = [
        { "id": "PT-8291", "name": "Sarah Jenkins", "age": 45, "gender": "Female", "bmi": 24.2, "bp": "120/80", "lastScan": "Today", "risk": "Low", "prediction": 0 },
        { "id": "PT-1033", "name": "Marcus Webb", "age": 58, "gender": "Male", "bmi": 29.1, "bp": "145/90", "lastScan": "Yesterday", "risk": "High", "prediction": 1 },
        { "id": "PT-4217", "name": "Elena Rostova", "age": 62, "gender": "Female", "bmi": 31.5, "bp": "150/95", "lastScan": "Oct 12, 2025", "risk": "High", "prediction": 1 }
    ]
    save_patients(initial_data)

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
    
    # Check for duplication (naively by name and age)
    for p in patients:
        if p['name'].lower() == name.lower() and str(p['age']) == str(age):
            return jsonify({"error": "Patient already exists."}), 409
            
    new_patient = {
        "id": f"PT-{str(uuid.uuid4().int)[:4]}",
        "name": name,
        "age": age,
        "gender": data.get('gender', 'Unknown'),
        "bmi": data.get('bmi', 0),
        "bp": data.get('bp', '120/80'),
        "lastScan": datetime.datetime.now().strftime("%b %d, %Y"),
        "risk": data.get('risk', 'Unknown'),
        "prediction": data.get('prediction', 0)
    }
    
    patients.insert(0, new_patient)
    save_patients(patients)
    
    return jsonify({"message": "Patient added successfully", "patient": new_patient}), 201
