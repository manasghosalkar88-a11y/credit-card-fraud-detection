from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import os
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load model
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'model', 'fraud_model.pkl')
with open(MODEL_PATH, 'rb') as f:
    model = pickle.load(f)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Ensure all required features are present
        features = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'V9', 'V10', 
                    'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17', 'V18', 'V19', 'V20', 
                    'V21', 'V22', 'V23', 'V24', 'V25', 'V26', 'V27', 'V28', 'Amount']
        
        input_data = []
        for feat in features:
            if feat not in data:
                return jsonify({'error': f'Missing feature: {feat}'}), 400
            input_data.append(float(data[feat]))
            
        # Reshape for prediction
        prediction = model.predict([input_data])[0]
        probability = model.predict_proba([input_data])[0][1]
        
        result = {
            'prediction': int(prediction),
            'fraud_probability': float(probability),
            'status': 'Fraud Detected' if prediction == 1 else 'Normal Transaction'
        }
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/stats')
def get_stats():
    # Simple mock data for dashboard based on typical credit card datasets
    # In a real app, this would come from a database or analyzed CSV
    return jsonify({
        'fraud_count': 492,
        'normal_count': 284315,
        'amount_dist': {
            'labels': ['0-100', '100-500', '500-1000', '1000-5000', '5000+'],
            'data': [220000, 50000, 10000, 4000, 315]
        },
        'fraud_by_category': {
            'labels': ['Retail', 'Online', 'Travel', 'Food', 'Other'],
            'data': [120, 250, 60, 40, 22]
        }
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
