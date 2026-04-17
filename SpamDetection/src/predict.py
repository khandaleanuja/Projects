import pickle

# Load model and vectorizer
model = pickle.load(open("../models/model.pkl", "rb"))
vectorizer = pickle.load(open("../models/vectorizer.pkl", "rb"))

# Test message
message = input("Enter message: ")

# Convert text to vector
data = vectorizer.transform([message])

# Predict
prediction = model.predict(data)

# Output result
if prediction[0] == 1:
    print("Spam Message")
else:
    print("Ham Message")