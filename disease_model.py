# Heavy imports moved inside functions for lazy loading
import os
import io

MODEL_PATH = "models/crop_disease_model.h5"

def create_placeholder_model():
    """Creates a dummy model for demonstration if the real model doesn't exist."""
    import tensorflow as tf
    model = tf.keras.Sequential([
        tf.keras.layers.Input(shape=(224, 224, 3)),
        tf.keras.layers.Conv2D(32, (3, 3), activation='relu'),
        tf.keras.layers.Flatten(),
        tf.keras.layers.Dense(4, activation='softmax') # 4 classes: Healthy, Leaf Blight, Brown Spot, Powdery Mildew
    ])
    model.compile(optimizer='adam', loss='categorical_crossentropy')
    
    if not os.path.exists("models"):
        os.makedirs("models")
    
    model.save(MODEL_PATH)
    print(f"Placeholder model created at {MODEL_PATH}")

model = None
classes = ['Healthy', 'Leaf Blight', 'Brown Spot', 'Powdery Mildew']

def load_disease_model():
    global model
    if model is not None:
        return model
    
    try:
        import tensorflow as tf
        if not os.path.exists(MODEL_PATH):
            create_placeholder_model()
        model = tf.keras.models.load_model(MODEL_PATH)
        return model
    except Exception as e:
        print(f"Error loading disease model: {e}")
        return None

def predict_disease(image_bytes):
    m = load_disease_model()
    if not m:
        return "Disease detection model not loaded."
    
    try:
        import numpy as np
        from PIL import Image
        # Load and preprocess image
        img = Image.open(io.BytesIO(image_bytes))
        img = img.convert('RGB')
        img = img.resize((224, 224))
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        
        # Predict
        predictions = m.predict(img_array)
        class_idx = np.argmax(predictions[0])
        return classes[class_idx]
    except Exception as e:
        return f"Error during detection: {str(e)}"
