import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import SGDClassifier
import joblib

# Read the labeled tweets dataset
df_scraped = pd.read_csv('labeled_tweets.csv')
df_scraped.drop_duplicates(inplace=True)

#
df_public = pd.read_csv('public_data_labeled.csv')
df_public.drop_duplicates(inplace = True)
df = pd.concat([df_scraped, df_public])
#


# Instantiate the CountVectorizer method
count_vector = CountVectorizer(stop_words='english', lowercase=True)

# Fit the training data and then return the matrix
training_data = count_vector.fit_transform(df['full_text'])
labels = df['label']

# Train the SGDClassifier model
sgd_model = SGDClassifier()
sgd_model.fit(training_data, labels)



# Function to predict label for a single string
def predict_label(text):
    # Transform the input text using the same CountVectorizer
    text_transformed = count_vector.transform([text])
    # Make predictions using the trained model
    prediction = sgd_model.predict(text_transformed)
    return prediction[0]

# Example usage:
input_text = "shut up n_iGG.a"
prediction = predict_label(input_text)
print(prediction)
input_text = "hey"
prediction = predict_label(input_text)
print(prediction)


