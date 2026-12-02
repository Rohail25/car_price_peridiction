# Pakistani Used Car Price Prediction

A machine-learning-based application that estimates used car prices in Pakistan using CatBoost Regression. The project provides two ways to use the trained model:

1. **Streamlit Application** – a simple Python-based interface.
2. **Full-Stack Web Application** – a Next.js frontend connected to a FastAPI backend.

The model predicts estimated vehicle prices in Pakistani Rupees (PKR).

> **Disclaimer:** Predictions are estimates based on available vehicle listing data. They are not guaranteed selling prices or certified vehicle valuations.

---

## 1. Project Overview

### Technologies Used

| Component | Technology |
|---|---|
| Programming language | Python |
| Machine learning | CatBoost Regression |
| Data processing | Pandas, NumPy |
| Model evaluation | Scikit-learn |
| Data visualisation | Matplotlib |
| Backend API | FastAPI |
| Frontend | Next.js |
| Simple interface | Streamlit |
| Model format | CatBoost `.cbm` |
| Configuration | JSON metadata |

### How the system works

**Streamlit version**

User enters vehicle details → Streamlit prepares the input features → CatBoost predicts the price → Estimated price is displayed.

**Full-stack version**

Next.js frontend → FastAPI backend → Feature builder → CatBoost model → Predicted price in PKR → Frontend displays the result.

---

## 2. Project Structure

The following is the recommended folder structure. Adjust paths if your downloaded repository uses different folder names.

```text
Pakistani-Used-Car-Price-Prediction/
│
├── dataset/
│   ├── usedCars.json
│   └── latestUsedCars.json
│
├── new_trained_model/
│   ├── car_price_model.cbm
│   ├── grouped_car_price_model.cbm
│   └── metadata.json
│
├── app.py
│
├── backend/
│   ├── main.py
│   ├── predictor.py
│   ├── feature_builder.py
│   ├── requirements.txt
│   └── new_trained_model/
│       ├── grouped_car_price_model.cbm
│       └── metadata.json
│
├── frontend/
│   ├── package.json
│   ├── app/
│   ├── components/
│   └── ...
│
├── notebooks/
│   └── model_training.ipynb
│
└── README.md
```

**Important:** This is an example layout, not a claim that every directory is included in the repository. Keep your existing file structure and update the paths in the configuration if necessary.

---

## 3. Requirements

Install the following software before starting.

- Python 3.10 or a compatible version supported by the project's dependencies.
- Node.js LTS and npm (for the Next.js application).
- Git (optional, for cloning the repository).
- A code editor such as Visual Studio Code.

Check the installations:

```bash
python --version
node --version
npm --version
git --version
```

If the `python` command does not work on Windows, try:

```bash
py --version
```

---

# PART A — Streamlit Application

## 4. Set Up the Streamlit Version

### Step 1: Download the project

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Open the project directory:

```bash
cd Pakistani-Used-Car-Price-Prediction
```

Alternatively, download the repository as a ZIP file and extract it.

### Step 2: Create a Python virtual environment

```bash
python -m venv venv
```

Activate it.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

### Step 3: Install Python dependencies

Install the packages required by the Streamlit application:

```bash
pip install streamlit pandas numpy catboost
```

If you have a project-specific `requirements.txt`, use that file instead:

```bash
pip install -r requirements.txt
```

### Step 4: Configure the trained model

The Streamlit application loads the model and metadata from:

```text
new_trained_model/
    car_price_model.cbm
    metadata.json
```

Check that both files exist.

The current `app.py` configuration expects:

```python
MODEL_DIR = Path("new_trained_model")

MODEL_PATH = MODEL_DIR / "car_price_model.cbm"
METADATA_PATH = MODEL_DIR / "metadata.json"
```

If your trained model has a different filename, update `MODEL_PATH` accordingly.

The metadata file contains the feature column order, categorical features, and target transformation.

### Step 5: Run Streamlit

From the project root directory:

```bash
streamlit run app.py
```

The application will normally open at:

```text
http://localhost:8501
```

Open this address in your browser if it does not open automatically.

---

## 5. Test the Streamlit Application

Once the interface opens:

1. Enter the model year.
2. Enter the mileage in kilometres.
3. Enter engine capacity in CC.
4. Select the manufacturer and vehicle details.
5. Select the fuel type and transmission.
6. Enter the city and registration details.
7. Select the available vehicle condition indicators.
8. Select the vehicle equipment and accessories.
9. Click **Predict Car Price**.

### Expected result

The application should display:

- Prediction completed successfully.
- Estimated vehicle price in PKR.
- Submitted vehicle specifications.

For example:

```text
Estimated Vehicle Price

Rs. 2,500,000
```

This is only an example of the expected output, not a fixed prediction.

---

# PART B — Next.js + FastAPI Application

## 6. Set Up the FastAPI Backend

### Step 1: Open the backend directory

Open a terminal:

```bash
cd backend
```

### Step 2: Create a virtual environment

```bash
python -m venv venv
```

Activate it.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

### Step 3: Install backend dependencies

If the backend contains `requirements.txt`:

```bash
pip install -r requirements.txt
```

Otherwise, install the packages used by the backend:

```bash
pip install fastapi uvicorn pandas numpy catboost pydantic
```

### Step 4: Configure model files

The backend requires:

- Trained CatBoost model.
- `metadata.json`.
- `predictor.py`.
- `feature_builder.py`.
- `main.py`.

Example model directory:

```text
backend/
    new_trained_model/
        grouped_car_price_model.cbm
        metadata.json
```

Make sure the model path used in `predictor.py` points to the correct `.cbm` file.

The model and metadata must belong to the same trained model version.

### Step 5: Configure the feature builder

The `feature_builder.py` file prepares the vehicle information before prediction.

It must:

- Validate the submitted vehicle information.
- Generate the required numerical features.
- Generate the categorical features.
- Generate the equipment indicators.
- Follow the exact feature order saved in metadata.

The trained model uses 66 input features:

| Feature type | Number |
|---|---:|
| Categorical | 10 |
| Numerical, keyword and powertrain | 12 |
| Equipment indicators | 44 |
| **Total** | **66** |

Do not change the feature names or order without updating the training pipeline and metadata.

### Step 6: Start the backend

From the backend directory:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The backend should be available at:

```text
http://127.0.0.1:8000
```

### Step 7: Check the backend

Open:

```text
http://127.0.0.1:8000/health
```

Expected response, if the health route is implemented:

```json
{
  "status": "ok"
}
```

You can also open the interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

This allows you to inspect available endpoints and submit test requests.

---

## 7. Set Up the Next.js Frontend

### Step 1: Open a second terminal

Keep the FastAPI backend running.

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

### Step 2: Install Node.js dependencies

```bash
npm install
```

### Step 3: Configure the API URL

Create a `.env.local` file inside the frontend directory.

Add:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

This tells the frontend where to send prediction requests.

If your frontend code uses a different environment variable name, use the name expected by that code.

### Step 4: Start the frontend

```bash
npm run dev
```

The Next.js application will normally run at:

```text
http://localhost:3000
```

Open this address in your browser.

---

## 8. Test the Full-Stack Application

Follow these steps:

1. Make sure the FastAPI backend is running.
2. Make sure the Next.js frontend is running.
3. Open the frontend in your browser.
4. Enter the vehicle specifications.
5. Submit the prediction form.
6. Wait for the backend response.
7. Check the estimated price displayed on the frontend.

### Expected application flow

```text
Vehicle Information
        |
        v
Next.js Frontend
        |
        v
FastAPI /predict
        |
        v
Feature Builder
        |
        v
66 Model Features
        |
        v
CatBoost Model
        |
        v
Log Price Prediction
        |
        v
Convert Back to PKR
        |
        v
Display Estimated Price
```

---

## 9. Test the API Independently

Before testing the frontend, check whether the backend prediction endpoint works.

Open:

```text
http://127.0.0.1:8000/docs
```

Find the `POST /predict` endpoint.

Submit a valid request using the structure expected by your Pydantic request model.

Example structure:

```json
{
  "vehicle": {
    "modelDate": 2020,
    "mileage_km": 45000,
    "engine_cc": 1000,
    "manufacturer": "Suzuki",
    "brand": "Suzuki",
    "model": "Alto",
    "fuelType": "Petrol",
    "vehicleTransmission": "Automatic",
    "color": "White",
    "bodyType": "Hatchback",
    "city": "Lahore",
    "registered_in": "Lahore",
    "assembly": "Local",
    "features": {}
  }
}
```

This is an illustrative request. The actual request must include all required condition and equipment fields expected by `feature_builder.py`. An empty `features` object is not guaranteed to pass validation.

### Expected response structure

```json
{
  "success": true,
  "predicted_price": 2500000,
  "currency": "PKR"
}
```

The price above is an illustrative example.

---

## 10. Model Prediction and Price Transformation

The model was trained using a logarithmic transformation of the target variable.

During training:

```python
y = np.log1p(price)
```

During prediction, the result is converted back to the original PKR scale:

```python
predicted_price = np.expm1(log_prediction)
```

The metadata contains:

```json
{
  "target_transform": "log1p"
}
```

This setting must match the model that is loaded by the application.

Do not apply `np.expm1()` twice.

---

## 11. Common Errors and Solutions

| Error | Possible solution |
|---|---|
| Model file not found | Check the model directory and filename. |
| Metadata file not found | Place the matching `metadata.json` in the configured directory. |
| Missing Python module | Install the required dependency. |
| Port 8000 already in use | Stop the existing backend or use another port and update the frontend URL. |
| Frontend cannot connect to API | Check the backend status and `.env.local` URL. |
| CORS error | Add the frontend origin to FastAPI CORS configuration. |
| Missing feature error | Check the request and feature builder. |
| Feature count mismatch | Confirm the model and metadata both use the same 66 features. |
| 404 Not Found | Check that the frontend is calling the correct API route, such as `/predict`. |
| Incorrect prediction scale | Check the `target_transform` configuration and avoid double conversion. |

### Important model compatibility check

The Streamlit code shown in this project expects:

```text
car_price_model.cbm
```

The full-stack deployment may use:

```text
grouped_car_price_model.cbm
```

These filenames should not be treated as interchangeable without checking which model was trained and which metadata belongs to it.

Use the intended model consistently in each application.

---

## 12. Dataset and Model Training

The repository may also contain the original datasets and training notebook.

The project dataset files are:

```text
usedCars.json
latestUsedCars.json
```

The documented source record counts are:

- `usedCars.json`: 55,675 records.
- `latestUsedCars.json`: 5,000 records.
- Combined: 60,675 records before cleaning.

The training workflow includes:

1. Load and combine datasets.
2. Inspect and clean the data.
3. Perform exploratory data analysis.
4. Extract vehicle specifications.
5. Create numerical and categorical features.
6. Apply the target transformation.
7. Split the dataset into training, validation and test sets.
8. Train the baseline CatBoost model.
9. Experiment with price-category sample weights.
10. Compare RMSE, MAE and Huber losses.
11. Perform hyperparameter experiments.
12. Evaluate the selected model.
13. Save the model and metadata.

**Note:** Running either application does not require retraining the model if the trained model and matching metadata files are already supplied. The original datasets and notebook are needed for reproducing the training workflow.

---

## 13. Final Verification Checklist

Before considering the installation complete, verify the following:

### Streamlit

- [ ] Python environment activated.
- [ ] Dependencies installed.
- [ ] Model file available.
- [ ] Metadata file available.
- [ ] Streamlit starts successfully.
- [ ] Vehicle form loads.
- [ ] Prediction is generated in PKR.

### Next.js + FastAPI

- [ ] Backend dependencies installed.
- [ ] Model and metadata configured.
- [ ] FastAPI starts successfully.
- [ ] Health endpoint responds.
- [ ] API documentation opens.
- [ ] Frontend dependencies installed.
- [ ] API URL configured.
- [ ] Next.js starts successfully.
- [ ] Frontend can communicate with backend.
- [ ] Prediction is displayed successfully.

---

## 14. Conclusion

This project provides two interfaces for the same used-car price prediction concept.

- **Streamlit:** Suitable for quickly testing the trained machine-learning model.
- **Next.js + FastAPI:** Provides a full-stack web application with a separate frontend and backend.

Both versions use vehicle specifications to generate an estimated used-car price in Pakistani Rupees.

The system is intended to support buyers and sellers with an indicative market reference, not replace professional vehicle inspection or market judgement.

