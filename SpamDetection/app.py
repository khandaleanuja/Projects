import streamlit as st
import pickle

# Load model and vectorizer
model = pickle.load(open("models/model.pkl", "rb"))
vectorizer = pickle.load(open("models/vectorizer.pkl", "rb"))

# Title
st.title("📧 Spam Detection System")

st.write("Enter a message to check whether it is Spam or Ham")

# Input box
message = st.text_area("Enter message here")

# Button
if st.button("Check Message"):
    
    if message.strip() != "":
        
        # Convert message to vector
        data = vectorizer.transform([message])
        
        # Predict
        result = model.predict(data)
        
        if result[0] == 1:
            st.error("This is a Spam Message ❌")
        else:
            st.success("This is a Ham Message ✅")
    
    else:
        st.warning("Please enter a message")



# To run :  streamlit run app.py