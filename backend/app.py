
import streamlit as st
import pandas as pd
import numpy as np
import json
from pathlib import Path
from catboost import CatBoostRegressor

# --------------------------------------------------
# 1. PAGE CONFIGURATION
# --------------------------------------------------

st.set_page_config(
    page_title="Used Car Price Predictor",
    page_icon="🚗",
    layout="wide"
)

st.title("🚗 Pakistan Used Car Price Prediction")
st.write(
    "Enter the vehicle specifications below to estimate "
    "its price in Pakistani Rupees."
)

# --------------------------------------------------
# 2. LOAD TRAINED MODEL AND METADATA
# --------------------------------------------------

MODEL_DIR = Path("new_trained_model")

MODEL_PATH = MODEL_DIR / "car_price_model.cbm"
METADATA_PATH = MODEL_DIR / "metadata.json"

if not MODEL_PATH.exists():
    st.error(f"Model file not found: {MODEL_PATH}")
    st.stop()

if not METADATA_PATH.exists():
    st.error(f"Metadata file not found: {METADATA_PATH}")
    st.stop()

@st.cache_resource
def load_model():
    model = CatBoostRegressor()
    model.load_model(str(MODEL_PATH))
    return model

@st.cache_data
def load_metadata():
    with open(METADATA_PATH, "r") as file:
        return json.load(file)

model = load_model()
metadata = load_metadata()

tabular_columns = metadata["tabular_columns"]
categorical_features = metadata["categorical_features"]

# --------------------------------------------------
# 3. VEHICLE SPECIFICATIONS
# --------------------------------------------------

st.header("1. Basic Vehicle Information")

col1, col2, col3 = st.columns(3)

with col1:
    modelDate = st.number_input(
        "Model Year",
        min_value=1980,
        max_value=2027,
        value=2013,
        step=1
    )

with col2:
    mileage_km = st.number_input(
        "Mileage (KM)",
        min_value=0,
        max_value=1000000,
        value=42000,
        step=1000
    )

with col3:
    engine_cc = st.number_input(
        "Engine Capacity (CC)",
        min_value=100,
        max_value=10000,
        value=800,
        step=100
    )

manufacturer_options = [
    "Suzuki", "Toyota", "Honda", "Daihatsu",
    "Kia", "Hyundai", "Mitsubishi", "Nissan",
    "Changan", "MG", "Other"
]

fuel_options = [
    "Petrol", "Diesel", "Hybrid", "Electric",
    "CNG", "LPG", "REEV"
]

transmission_options = [
    "Manual", "Automatic"
]

color_options = [
    "White", "Black", "Silver", "Grey", "Red",
    "Blue", "Green", "Brown", "Golden", "Other"
]

body_options = [
    "Hatchback", "Sedan", "SUV", "Crossover",
    "Van", "Coupe", "Pickup", "Other"
]

assembly_options = ["Local", "Imported"]

st.header("2. Vehicle Details")

col1, col2, col3 = st.columns(3)

with col1:
    manufacturer = st.selectbox(
        "Manufacturer",
        manufacturer_options
    )

    brand = st.text_input(
        "Brand",
        value="Suzuki"
    )

    model_name = st.text_input(
        "Vehicle Model",
        value="Mehran"
    )

with col2:
    fuelType = st.selectbox(
        "Fuel Type",
        fuel_options
    )

    vehicleTransmission = st.selectbox(
        "Transmission",
        transmission_options
    )

    color = st.selectbox(
        "Colour",
        color_options
    )

with col3:
    bodyType = st.selectbox(
        "Body Type",
        body_options
    )

    city = st.text_input(
        "City",
        value="Rawalpindi"
    )

    registered_in = st.text_input(
        "Registered In",
        value="Islamabad"
    )

assembly = st.selectbox(
    "Assembly",
    assembly_options
)

feature_count = st.number_input(
    "Feature Count",
    min_value=0,
    max_value=100,
    value=4,
    step=1,
    help="Enter the feature count using the same definition as your training dataset."
)

# --------------------------------------------------
# 4. VEHICLE CONDITION / LISTING CLAIMS
# --------------------------------------------------

st.header("3. Vehicle Condition and Listing Information")

col1, col2, col3 = st.columns(3)

with col1:
    kw_no_accident = st.checkbox("No Accident")
    kw_original = st.checkbox("Original Condition")
    
with col2:
    kw_first_owner = st.checkbox("First Owner")
    kw_new_tyres = st.checkbox("New Tyres")

with col3:
    kw_complete_documents = st.checkbox("Complete Documents")

# --------------------------------------------------
# 5. VEHICLE EQUIPMENT
# --------------------------------------------------

st.header("4. Vehicle Features")

feature_labels = {
    "has_air_conditioning": "Air Conditioning",
    "has_am_fm_radio": "AM/FM Radio",
    "has_power_steering": "Power Steering",
    "has_power_locks": "Power Locks",
    "has_power_mirrors": "Power Mirrors",
    "has_power_windows": "Power Windows",
    "has_keyless_entry": "Keyless Entry",
    "has_abs": "ABS",
    "has_immobilizer_key": "Immobilizer Key",
    "has_cd_player": "CD Player",
    "has_alloy_rims": "Alloy Rims",
    "has_air_bags": "Airbags",
    "has_dvd_player": "DVD Player",
    "has_navigation_system": "Navigation System",
    "has_cruise_control": "Cruise Control",
    "has_sun_roof": "Sunroof",
    "has_cassette_player": "Cassette Player",
    "has_front_speakers": "Front Speakers",
    "has_rear_speakers": "Rear Speakers",
    "has_rear_camera": "Rear Camera",
    "has_steering_switches": "Steering Switches",
    "has_climate_control": "Climate Control",
    "has_rear_ac_vents": "Rear AC Vents",
    "has_coolbox": "Coolbox",
    "has_usb_and_auxillary_cable": "USB and AUX",

    "has_infotainment_system": "Infotainment System",
    "has_drls": "Daytime Running Lights",
    "has_push_start": "Push Start",
    "has_traction_control": "Traction Control",
    "has_parking_sensors": "Parking Sensors",
    "has_front_fog_lights": "Front Fog Lights",
    "has_android_auto": "Android Auto",
    "has_apple_carplay": "Apple CarPlay",
    "has_front_camera": "Front Camera",
    "has_led_headlights": "LED Headlights",
    "has_tyre_pressure_monitoring_system_tpms": "Tyre Pressure Monitoring",
    "has_power_seats": "Power Seats",
    "has_360_camera": "360 Camera",
    "has_panoramic_sunroof": "Panoramic Sunroof",
    "has_ventilated_seats": "Ventilated Seats",
    "has_heated_seats": "Heated Seats",
    "has_paddle_shifters": "Paddle Shifters",
    "has_head_up_display_hud": "Head-Up Display",
    "has_rear_seat_entertainment": "Rear Seat Entertainment"
}
feature_values = {}

feature_items = list(feature_labels.items())

for start in range(0, len(feature_items), 3):
    cols = st.columns(3)

    for col, (feature, label) in zip(
        cols,
        feature_items[start:start + 3]
    ):
        with col:
            feature_values[feature] = int(
                st.checkbox(label, key=feature)
            )

# --------------------------------------------------
# 6. PREDICTION
# --------------------------------------------------

st.divider()

if st.button("Predict Car Price", type="primary", use_container_width=True):

    # Create input using the exact training feature names
    input_data = {
        "modelDate": int(modelDate),
        "mileage_km": int(mileage_km),
        "engine_cc": float(engine_cc),
        "feature_count": int(feature_count),
            # Powertrain indicators
        "is_electric": int(fuelType == "Electric"),
        "is_reev": int(fuelType == "REEV"),
        "is_hybrid": int(fuelType == "Hybrid"),


        "kw_no_accident": int(kw_no_accident),
        "kw_original": int(kw_original),
        "kw_first_owner": int(kw_first_owner),
        "kw_new_tyres": int(kw_new_tyres),
        "kw_complete_documents": int(kw_complete_documents),

        **feature_values,

        "manufacturer": manufacturer,
        "brand": brand.strip(),
        "model": model_name.strip(),
        "fuelType": fuelType,
        "vehicleTransmission": vehicleTransmission,
        "color": color,
        "bodyType": bodyType,
        "city": city.strip(),
        "registered_in": registered_in.strip(),
        "assembly": assembly
    }

    # Ensure exact feature order used during training
    input_df = pd.DataFrame(
        [input_data],
        columns=tabular_columns
    )

    # Convert categorical columns to strings
    for col in categorical_features:
        input_df[col] = input_df[col].fillna("").astype(str)

    # if input_df.isnull().any().any():
    #     st.error("Some input features are missing.")
    #     st.stop()
    missing_features = input_df.columns[
    input_df.isnull().any()
    ].tolist()

    if missing_features:
        st.error("Missing input features detected:")
        st.write(missing_features)

        st.dataframe(
            input_df[missing_features],
            use_container_width=True
        )
        st.stop()

    # Predict
    try:
        prediction = float(model.predict(input_df)[0])

        # Reverse log transformation if the saved model uses log1p
        target_transform = metadata.get(
            "target_transform", "raw"
        )

        if target_transform in ["log1p", "log"]:
            prediction = np.expm1(prediction)

        prediction = max(0, prediction)

        st.success("Prediction completed!")

        st.subheader("Estimated Vehicle Price")

        st.metric(
            label="Predicted Price",
            value=f"Rs. {prediction:,.0f}"
        )

        st.info(
            "This is a machine-learning estimate, not a guaranteed "
            "market selling price. Actual prices depend on vehicle "
            "condition, location, demand and current market conditions."
        )

        with st.expander("View submitted vehicle specifications"):
            display_df = pd.DataFrame(
                input_data.items(),
                columns=["Feature", "Input Value"]
            )
            st.dataframe(display_df, use_container_width=True)

    except Exception as e:
        st.error(f"Prediction error: {e}")
