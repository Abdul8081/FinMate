from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoModelForSequenceClassification, AutoTokenizer
import torch
import pandas as pd
import json
import os

from pathlib import Path
from transformers import AutoModelForSequenceClassification

app = Flask(__name__)

# ✅ Enable CORS for frontend access
CORS(app, resources={
    r"/*": {
        "origins": ["http://localhost:8080", "http://127.0.0.1:8080", "http://29.91.3.133:8080"],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

# -----------------------------
# Load your fine-tuned model
# -----------------------------

# BASE_DIR = Path(__file__).parent.resolve()   # directory where main.py lives
# save_dir = BASE_DIR / "finbert-category-model"   # relative path -> guaranteed local


save_dir = r"C:\1.Mine\FinMate\Model\finbert-category-model"

print("🔄 Loading FinBERT model...")
# model = AutoModelForSequenceClassification.from_pretrained(save_dir)
model = AutoModelForSequenceClassification.from_pretrained(save_dir, local_files_only=True)
tokenizer = AutoTokenizer.from_pretrained(save_dir, local_files_only=True)

with open(os.path.join(save_dir, "label_map.json")) as f:
    label_map = json.load(f)

id2label = {v: k for k, v in label_map.items()}

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)
model.eval()
print(f"✅ Model loaded on device: {device}")

# -----------------------------
# Batched prediction
# -----------------------------
def predict_batch(texts, batch_size=16):
    preds = []
    for i in range(0, len(texts), batch_size):
        batch_texts = texts[i:i + batch_size]
        inputs = tokenizer(
            list(batch_texts),
            return_tensors="pt",
            truncation=True,
            padding=True,
            max_length=128
        ).to(device)
        with torch.no_grad():
            outputs = model(**inputs)
            pred_ids = torch.argmax(outputs.logits, dim=1).cpu().numpy()
        preds.extend([id2label[int(x)] for x in pred_ids])
    return preds

# -----------------------------
# Flask routes
# -----------------------------
@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "status": "running",
        "message": "FinBERT Transaction Category Prediction API",
        "model": "FinBERT Fine-tuned",
        "device": str(device),
        "endpoints": {
            "/predict": "POST - Upload CSV/XLSX file",
            "/health": "GET - Health check"
        }
    })

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status": "healthy",
        "model": "FinBERT",
        "device": str(device)
    })

@app.route('/predict', methods=['POST', 'OPTIONS'])
def predict_file():
    # Handle preflight OPTIONS request
    if request.method == 'OPTIONS':
        return '', 204
    
    try:
        print("📥 Received prediction request")
        
        if 'file' not in request.files:
            print("❌ No file in request")
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files['file']
        
        if not file or file.filename == '':
            print("❌ Empty filename")
            return jsonify({"error": "No file selected"}), 400
        
        print(f"📄 Processing file: {file.filename}")
        
        # Read Excel or CSV file
        if file.filename.endswith(('.xlsx', '.xls')):
            df = pd.read_excel(file)
        elif file.filename.endswith('.csv'):
            df = pd.read_csv(file)
        else:
            return jsonify({"error": "Please upload a CSV or Excel file (.csv, .xlsx, .xls)"}), 400
        
        print(f"✅ File read successfully. Rows: {len(df)}")
        print(f"📊 Columns: {df.columns.tolist()}")
        
        # Validate required columns
        required_columns = ['Description']
        missing_columns = [col for col in required_columns if col not in df.columns]
        
        if missing_columns:
            print(f"❌ Missing columns: {missing_columns}")
            return jsonify({"error": f"Excel/CSV file must contain: {', '.join(required_columns)}"}), 400

        # Run batched predictions
        print("🔄 Running predictions with FinBERT...")
        df['Predicted_Category'] = predict_batch(df['Description'].astype(str).tolist())
        
        print(f"✅ Predictions completed for {len(df)} transactions")
        
        # Convert DataFrame to JSON and return
        result = df.to_dict(orient='records')
        return jsonify(result), 200
    
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

# -----------------------------
# Run the app
# -----------------------------
if __name__ == '__main__':
    print("🚀 Starting FinBERT API Server on port 6000...")
    print("📡 Listening on all interfaces (0.0.0.0)")
    app.run(host='0.0.0.0', port=6000, debug=False)

















# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from transformers import AutoModelForSequenceClassification, AutoTokenizer
# import torch
# import pandas as pd
# import json
# import os

# app = Flask(__name__)

# # ✅ Enable CORS for ALL origins (for development)
# CORS(app)

# # For production, use specific origins:
# # CORS(app, resources={
# #     r"/*": {
# #         "origins": ["http://localhost:8080", "http://127.0.0.1:8080"],
# #         "methods": ["GET", "POST", "OPTIONS"],
# #         "allow_headers": ["Content-Type"]
# #     }
# # })

# # Load model
# save_dir = r"C:\1.Mine\BNPHack\Model\finbert-category-model"

# print("🔄 Loading FinBERT model...")
# try:
#     model = AutoModelForSequenceClassification.from_pretrained(save_dir)
#     tokenizer = AutoTokenizer.from_pretrained(save_dir)
    
#     with open(os.path.join(save_dir, "label_map.json")) as f:
#         label_map = json.load(f)
    
#     id2label = {v: k for k, v in label_map.items()}
    
#     device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
#     model.to(device)
#     model.eval()
#     print(f"✅ Model loaded successfully on device: {device}")
# except Exception as e:
#     print(f"❌ Error loading model: {str(e)}")
#     exit(1)

# # Batched prediction
# def predict_batch(texts, batch_size=16):
#     preds = []
#     for i in range(0, len(texts), batch_size):
#         batch_texts = texts[i:i + batch_size]
#         inputs = tokenizer(
#             list(batch_texts),
#             return_tensors="pt",
#             truncation=True,
#             padding=True,
#             max_length=128
#         ).to(device)
#         with torch.no_grad():
#             outputs = model(**inputs)
#             pred_ids = torch.argmax(outputs.logits, dim=1).cpu().numpy()
#         preds.extend([id2label[int(x)] for x in pred_ids])
#     return preds

# @app.route('/', methods=['GET'])
# def home():
#     return jsonify({
#         "status": "running",
#         "message": "FinBERT API",
#         "model": "FinBERT Fine-tuned",
#         "device": str(device)
#     })

# @app.route('/health', methods=['GET'])
# def health():
#     return jsonify({"status": "healthy", "model": "FinBERT", "device": str(device)})

# @app.route('/predict', methods=['POST', 'OPTIONS'])
# def predict_file():
#     # Handle preflight
#     if request.method == 'OPTIONS':
#         return '', 204
    
#     try:
#         print("📥 Received prediction request")
        
#         if 'file' not in request.files:
#             return jsonify({"error": "No file uploaded"}), 400
        
#         file = request.files['file']
        
#         if not file or file.filename == '':
#             return jsonify({"error": "No file selected"}), 400
        
#         print(f"📄 Processing: {file.filename}")
        
#         # Read file
#         if file.filename.endswith(('.xlsx', '.xls')):
#             df = pd.read_excel(file)
#         elif file.filename.endswith('.csv'):
#             df = pd.read_csv(file)
#         else:
#             return jsonify({"error": "Upload CSV or Excel file"}), 400
        
#         print(f"✅ Read {len(df)} rows")
        
#         if 'Description' not in df.columns:
#             return jsonify({"error": "File must contain 'Description' column"}), 400
        
#         # Predict
#         print("🔄 Predicting...")
#         df['Predicted_Category'] = predict_batch(df['Description'].astype(str).tolist())
        
#         print(f"✅ Predicted {len(df)} transactions")
        
#         return jsonify(df.to_dict(orient='records')), 200
    
#     except Exception as e:
#         print(f"❌ Error: {str(e)}")
#         import traceback
#         traceback.print_exc()
#         return jsonify({"error": str(e)}), 500

# if __name__ == '__main__':
#     print("🚀 Starting FinBERT API on port 6000...")
#     app.run(host='0.0.0.0', port=6000, debug=False)

