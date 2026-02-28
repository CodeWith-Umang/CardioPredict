import os
import json

base_file = "app.py"

with open(base_file, "r") as f:
    content = f.read()

# Make sure not to insert twice
if "PATIENTS_FILE =" not in content:
    imports_to_add = "import json\nimport uuid\nimport datetime\n"
    content = content.replace("import os", "import os\n" + imports_to_add)

    endpoints = """
PATIENTS_FILE = os.path.join(BASE_DIR, 'patients.json')

def load_patients():
    if not os.path.exists(PATIENTS_FILE):
        return []
    with open(PATIENTS_FILE, 'r') as f:
        return json.load(f)

def save_patients(patients):
    with open(PATIENTS_FILE, 'w') as f:
        json.dump(patients, f, indent=4)
        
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
    
    for p in patients:
        if p['name'].lower() == name.lower() and str(p['age']) == str(age):
            return jsonify({"error": f"Patient {name} already exists."}), 409
            
    # generate a realistic 4 digit random PT ID
    import random
    new_patient = {
        "id": f"PT-{random.randint(1000, 9999)}",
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

"""

    content = content.replace("BASE_DIR = os.path.dirname(os.path.abspath(__file__))", "BASE_DIR = os.path.dirname(os.path.abspath(__file__))\n" + endpoints)

    with open(base_file, "w") as f:
        f.write(content)
    print("Injected patients endpoints in app.py")
else:
    print("Already injected")
