import streamlit as st
import cv2
import numpy as np
from tensorflow.keras.models import load_model
from PIL import Image

# Load model
model = load_model(r"C:\Users\afnaf\Downloads\eye_disease_model.h5")

st.set_page_config(page_title="Eyetect", layout="centered")
st.title("Eyetect – Real-Time Eye Disease Detection")

st.markdown("Use your webcam for live eye disease detection")

run = st.checkbox("Start Webcam")
FRAME_WINDOW = st.image([])

cap = cv2.VideoCapture(0)

def preprocess(frame):
    img = cv2.resize(frame, (224, 224))
    img = img / 255.0
    img = np.expand_dims(img, axis=0)
    return img

while run:
    ret, frame = cap.read()
    if not ret:
        st.error("Failed to access webcam")
        break

    input_img = preprocess(frame)
    pred = model.predict(input_img)
    class_id = np.argmax(pred)
    confidence = np.max(pred) * 100

    label_map = {
        0: "Normal",
        1: "Cataract",
        2: "Glaucoma",
        3: "Diabetic Retinopathy"
    }

    label = label_map.get(class_id, "Unknown")

    cv2.putText(
        frame,
        f"{label} ({confidence:.2f}%)",
        (20, 40),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        (0, 255, 0),
        2
    )

    FRAME_WINDOW.image(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))

cap.release()