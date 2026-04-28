import pandas as pd
import pickle
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

# Load data
df = pd.read_csv('../creditcard.csv')

# Features and target
# Using all V features and Amount
features = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'V9', 'V10', 
            'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17', 'V18', 'V19', 'V20', 
            'V21', 'V22', 'V23', 'V24', 'V25', 'V26', 'V27', 'V28', 'Amount']
X = df[features]
y = df['Class']

# Undersample to speed up and handle imbalance for this demo
fraud = df[df['Class'] == 1]
normal = df[df['Class'] == 0].sample(len(fraud) * 2) # 2:1 ratio for demo
df_balanced = pd.concat([fraud, normal])
X_balanced = df_balanced[features]
y_balanced = df_balanced['Class']

# Train model
model = RandomForestClassifier(n_estimators=50, random_state=42)
model.fit(X_balanced, y_balanced)

# Save model
with open('model/fraud_model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("Model trained and saved to model/fraud_model.pkl")
