# 🥑 Avocado Price Prediction App

A machine learning web application that predicts avocado prices based on various features like volume, region, and date information.

## Features

- **ML Model**: Random Forest Regressor with 91.9% R² score
- **Frontend**: Modern, responsive UI with gradient design
- **Backend**: Flask REST API
- **Real-time Predictions**: Interactive form with instant results

## Local Development

### Prerequisites
- Python 3.12+
- pip

### Installation

```bash
# Install dependencies
pip3 install -r requirements.txt

# Run the app
python3 app.py
```

Visit `http://localhost:8000` in your browser.

## Deployment on Render

### Step 1: Push to GitHub

```bash
# On GitHub, create a new repository (don't initialize with README)
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `avocado-price-predictor` (or any name)
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
5. Click **"Create Web Service"**

Render will automatically deploy your app! 🚀

## Tech Stack

- **Backend**: Flask, scikit-learn, pandas, joblib
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **ML**: Random Forest Regressor with OneHotEncoder preprocessing
- **Server**: Gunicorn (production)

## Model Features

The model uses these input features:
- Total Volume
- Total Bags
- Year
- Region (54 US regions)
- Month
- Day of Week
- Week of Year

## License

MIT License
