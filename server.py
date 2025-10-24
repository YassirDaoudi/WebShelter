import http.server
import socketserver
import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import SGDClassifier
import json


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



class MyRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()


    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(b'Hello, World!')
    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        body = self.rfile.read(content_length).decode('utf-8')
        j = json.loads(body)['text']
        if (predict_label(j) == 'Non-offensive') :
            predict_label(j)
            self.send_response(200)
            self.end_headers()

        # Create a JSON response
            data = {
                'response' : 0
            }
            json_response = json.dumps(data)

        # Send the response
            self.wfile.write(json_response.encode('utf-8'))
        elif (predict_label(j) == "Offensive") : 
            print(predict_label(j))
            self.send_response(200)
            self.end_headers()

        # Create a JSON response
            data = {
                'response' : 1
            }
            json_response = json.dumps(data)

        # Send the response
            self.wfile.write(json_response.encode('utf-8'))
        
        #json_data = json.loads(body)
        #print(json_data)
        self.send_response(200)

PORT = 3103

with socketserver.TCPServer(("", PORT), MyRequestHandler) as httpd:
    print("Server started on port", PORT)
    httpd.serve_forever()