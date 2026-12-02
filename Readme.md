# Pakistani Used Car Price Prediction

This project predicts the estimated market price of used cars in Pakistan using Machine Learning.

It uses a **CatBoost Regression model** trained on Pakistani used-car listing data. The model considers vehicle specifications, condition, location, and available equipment to estimate the car's price in PKR.

## Features

- Predicts used car prices in Pakistani Rupees (PKR).
- Uses 66 vehicle features for prediction.
- Considers 10 categorical features and 44 equipment indicators.
- Includes vehicle condition and technical specifications.
- Provides an interactive and responsive web interface.
- Connects the machine learning model with a FastAPI backend.

## Technologies Used

- **Python:** Data preprocessing and model development.
- **Pandas & NumPy:** Data analysis and processing.
- **CatBoost:** Price prediction model.
- **FastAPI:** Backend API.
- **Next.js:** Frontend application.

## How It Works

1. The user enters vehicle information.
2. The frontend sends the information to the FastAPI backend.
3. The backend prepares the required 66 model features.
4. The trained CatBoost model predicts the price.
5. The estimated price is returned and displayed in PKR.

## Project Structure

- `frontend/` – Next.js user interface.
- `backend/` – FastAPI application and prediction logic.
- `new_trained_model/` – Saved CatBoost model and metadata.
- `final_corrected.ipynb` – Data preprocessing, experiments, model training and evaluation.

## Model Files

- `.cbm` – Stores the trained CatBoost model.
- `metadata.json` – Stores model feature names, feature order, categorical features and target transformation information.

## Purpose

The main goal is to develop an intelligent and user-friendly system that helps users estimate used car prices in the Pakistani automobile market.

**Note:** Predicted prices are estimates and may differ from actual market prices and transaction values.