<div align="center">

# 🧬 Skin Cancer Detection System

**An AI-powered full-stack web application for automated multi-class skin lesion classification using Deep Learning, FastAPI, Node.js/Express, MongoDB, and React.**

[![🚀 Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Vercel-00C7B7?style=for-the-badge&logo=vercel&logoColor=white)](https://cancer-detection-lime.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-ML_Service-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-Keras_CNN-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas_%26_Local-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

**Live Application:** https://cancer-detection-lime.vercel.app/

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Machine Learning Details](#-machine-learning-details)
- [Installation & Local Setup](#-installation--local-setup)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Medical Disclaimer](#-medical-disclaimer)
- [Author](#-author)

---

## 🔍 Overview

Early visual screening of pigmented skin lesions is critical for identifying potentially malignant conditions such as **Melanoma** and **Basal Cell Carcinoma**. However, preliminary visual differentiation between benign moles and high-risk lesions can be difficult without specialist tools.

The **Skin Cancer Detection System** is a three-tier full-stack platform combining a **React + Vite** telemetry dashboard, a **Node.js + Express** application server with **MongoDB** persistence, and a **Python + FastAPI** deep learning inference service powered by a trained **Convolutional Neural Network (`model.h5`)**. Users can register/log in securely, upload a skin lesion image through an interactive web interface, and receive a real-time 7-class diagnostic prediction with a confidence percentage.

---

## 🚀 Live Demo

> **[🚀 Live Demo](https://cancer-detection-lime.vercel.app/)**
>
> Live Application URL: https://cancer-detection-lime.vercel.app/

---

## ✨ Key Features

- **AI-Powered Skin Lesion Classification:** Classifies uploaded skin lesion images across 7 dermatological categories using a trained TensorFlow/Keras CNN (`Backend/model.h5`).
- **Confidence Score Reporting:** Returns both the predicted lesion category and its softmax probability confidence score (`%`).
- **Image Upload & Preview Workflow:** Interactive upload interface (`ScanMole`) with instant client-side image preview, animated scanning state, and diagnostic result card displaying the server-hosted scan image.
- **JWT User Authentication:** User registration and login endpoints backed by `bcryptjs` password hashing and JSON Web Token (`Bearer`) authorization (`ProtectedRoute` & `authMiddleware`).
- **Interactive React Dashboard:**
  - **Quick Stats Cards:** Tracks session total scans, melanoma critical-risk flags, and system status.
  - **Recent Scan Logs Table:** Displays scan ID, image thumbnail, scan date, diagnosis, and confidence score for scans performed during the active session.
  - **Real-Time Telemetry Chart:** Live-updating `Recharts` area chart reflecting scan activity and melanoma risk indicators.
- **Database Persistence & Dual-Mode Connection:** Stores user accounts and scan metadata (`user`, `imageUrl`, `prediction`, `confidence`, `notes`, timestamps) in MongoDB, with automatic fallback from MongoDB Atlas (`MONGO_URI`) to a local MongoDB instance (`MONGO_LOCAL_URI`).
- **Local Static Image Serving:** Persists uploaded lesion images on the Express server (`server/uploads/`) and serves them via `/uploads`.

---

## 🛠️ Technology Stack

### Frontend
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=flat-square)

### Application Backend & Database
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express_5-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose_9-880000?style=flat-square)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)

### AI / ML Service
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Uvicorn](https://img.shields.io/badge/Uvicorn-499848?style=flat-square)
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=flat-square&logo=tensorflow&logoColor=white)
![Keras](https://img.shields.io/badge/Keras-D00000?style=flat-square&logo=keras&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white)
![Pillow](https://img.shields.io/badge/Pillow-PIL-blue?style=flat-square)

### Developer & Deployment Tools
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=flat-square&logo=postman&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, React Router DOM 7, Recharts 3, Fetch API |
| **App Server** | Node.js, Express 5, Mongoose 9, Multer 2, Axios, Form-Data, bcryptjs, JWT, CORS |
| **ML Service** | Python, FastAPI, Uvicorn, TensorFlow / Keras, Pillow, NumPy, `python-multipart` |
| **Model & Dataset** | Convolutional Neural Network (`Backend/model.h5`), HAM10000 7-class taxonomy |
| **Database** | MongoDB (MongoDB Atlas cloud primary with local MongoDB fallback) |
| **Tools & Hosting** | Git, GitHub, VS Code, Postman, Vercel (Frontend) |

---

## 🏗️ System Architecture

The system separates UI rendering, authentication/persistence, and deep learning inference into three decoupled services:

```mermaid
flowchart LR
    A["React + Vite Frontend (Port 5173)"] -->|"1. Auth & Multipart Image"| B["Node.js / Express Server (Port 5000)"]
    B -->|"2. Verify JWT & Save to /uploads"| B
    B -->|"3. POST /predict"| C["Python FastAPI ML Service (Port 8000)"]
    C -->|"4. Resize 100x75 & Run Inference"| D["TensorFlow / Keras CNN (model.h5)"]
    D -->|"5. Class + Confidence"| C
    C -->|"6. JSON Prediction"| B
    B -->|"7. Save Scan Record"| E[("MongoDB Atlas / Local")]
    B -->|"8. Scan Result + Image URL"| A
```

### Component Communication
1. **React Frontend (`frontend/`)** authenticates users and sends authenticated `multipart/form-data` scan requests via `apiService` (`src/services/api.js`) to the Express server.
2. **Express Server (`server/`)** validates the JWT via `authMiddleware.js`, stores the uploaded image in `server/uploads/` using `multer`, and forwards the file stream to the FastAPI `/predict` endpoint via `axios`.
3. **FastAPI ML Service (`Backend/`)** loads `model.h5` into memory at startup, preprocesses the image, executes CNN inference, and returns the predicted label and confidence score.
4. **Express Server** persists the scan record (`user`, `imageUrl`, `prediction`, `confidence`, `notes`) in MongoDB (`Scan` schema) and returns the saved scan document to the frontend dashboard.

---

## 📁 Project Structure

```text
Cancer-Detection/
├── Backend/                         # Python FastAPI ML inference service
│   ├── main.py                      # FastAPI app, CORS, model startup loader, GET / & POST /predict
│   ├── model.h5                     # Trained Keras Sequential CNN weights (43.01 MB)
│   └── requirements.txt             # Python dependencies (fastapi, uvicorn, tensorflow, pillow, numpy)
│
├── server/                          # Node.js / Express application server
│   ├── config/
│   │   └── db.js                    # MongoDB Atlas connector with local MongoDB fallback
│   ├── models/
│   │   ├── User.js                  # Mongoose User schema (name, email, password, role)
│   │   └── Scan.js                  # Mongoose Scan schema (user ref, imageUrl, prediction, confidence, notes)
│   ├── routes/
│   │   └── scan.js                  # Protected /api/scan/upload route (Multer + FastAPI proxy + DB save)
│   ├── uploads/                     # Local storage directory for uploaded lesion images
│   ├── authMiddleware.js            # JWT Bearer token verification middleware
│   ├── server.js                    # Express bootstrap, CORS, static /uploads, /api/auth/* routes
│   ├── .env.example                 # Environment variable template for Express server
│   └── package.json                 # Server dependencies and start/dev scripts
│
├── frontend/                        # React + Vite frontend application
│   ├── public/                      # Static icons (favicon.svg, icons.svg)
│   ├── src/
│   │   ├── components/
│   │   │   ├── cancer-detect/       # ImageUploader.jsx, ImageCropper.jsx, PredictionResult.jsx
│   │   │   ├── common/              # Navbar.jsx, Sidebar.jsx, Loader.jsx
│   │   │   └── dashboard/           # QuickStats.jsx, HistoryTable.jsx, AnalyticsChart.jsx
│   │   ├── context/                 # AuthContext.jsx & ScanContext.jsx state providers
│   │   ├── hooks/                   # useAuth.js custom hook
│   │   ├── pages/                   # Login.jsx, Register.jsx, Dashboard.jsx, ScanMole.jsx, Home.jsx
│   │   ├── services/
│   │   │   └── api.js               # Centralized Fetch API wrapper & asset URL helper
│   │   ├── styles/
│   │   │   └── index.css            # Tailwind CSS v4 entry stylesheet
│   │   ├── App.jsx                  # Route definitions & AppLayout shell
│   │   ├── main.jsx                 # React DOM + BrowserRouter entrypoint
│   │   └── ProtectedRoute.jsx       # Client-side JWT route guard
│   ├── .env.example                 # Frontend environment variable template
│   ├── vite.config.js               # Vite config (port 5173 + /api and /uploads dev proxy)
│   └── package.json                 # Frontend scripts and dependencies
│
├── .gitignore
└── README.md
```

---

## ⚙️ How It Works

1. **Authentication:** A user creates an account on `/register` or logs in on `/login`. Express hashes passwords with `bcryptjs` and issues a 24-hour JWT stored in `localStorage`.
2. **Route Protection:** `ProtectedRoute.jsx` checks for the stored JWT before granting access to `/dashboard` and `/scanmole`.
3. **Image Upload:** On `/scanmole`, the user selects a skin lesion image file (up to 5 MB), previews it locally, and triggers **Execute Neural Scan**.
4. **Backend Orchestration:** The frontend sends a `POST /api/scan/upload` `multipart/form-data` request with the `Authorization: Bearer <token>` header.
5. **Storage & ML Forwarding:** Express verifies the JWT, writes the uploaded file to `server/uploads/`, and forwards it as `file` to FastAPI (`POST /predict`).
6. **CNN Preprocessing & Inference:** FastAPI converts the image to RGB, resizes it to `(100, 75)`, normalizes pixel values to `[0, 1]`, and passes the `(1, 75, 100, 3)` tensor through `model.h5`.
7. **Persistence & UI Update:** Express saves the classification result and confidence score in MongoDB and returns the `scan` object. The frontend displays the diagnosis report and appends it to `ScanContext` so `QuickStats`, `HistoryTable`, and `AnalyticsChart` update immediately.

---

## 🧠 Machine Learning Details

### Dataset & Classification Taxonomy
The model is built for the **HAM10000** (*Human Against Machine with 10000 training images*) 7-class pigmented skin lesion classification schema. `Backend/main.py` maps the 7 softmax output indices to the following diagnostic labels:

| Index | Class Code | Human-Readable Label Returned by API |
| :---: | :---: | :--- |
| `0` | `akiec` | Actinic keratoses (Pre-cancerous) |
| `1` | `bcc` | Basal Cell Carcinoma (Cancerous) |
| `2` | `bkl` | Benign Keratosis (Non-cancerous) |
| `3` | `df` | Dermatofibroma (Non-cancerous) |
| `4` | `mel` | Melanoma (Highly Cancerous) |
| `5` | `nv` | Melanocytic Nevi (Normal Mole/Til) |
| `6` | `vasc` | Vascular Lesions (Normal Skin Mark) |

### Model Architecture (`Backend/model.h5`)
Inspection of the saved Keras `Sequential` model (`43.01 MB`) verifies the following architecture:

- **Input Shape:** `(75, 100, 3)` — Height `75 px`, Width `100 px`, `3` RGB channels
- **Feature Extractor Block 1:**
  - `Conv2D(32 filters, 3x3 kernel, padding='same', activation='relu')`
  - `Conv2D(32 filters, 3x3 kernel, padding='same', activation='relu')`
  - `MaxPooling2D(pool_size=(2, 2))`
  - `Dropout(0.25)`
- **Feature Extractor Block 2:**
  - `Conv2D(64 filters, 3x3 kernel, padding='same', activation='relu')`
  - `Conv2D(64 filters, 3x3 kernel, padding='same', activation='relu')`
  - `MaxPooling2D(pool_size=(2, 2))`
  - `Dropout(0.40)`
- **Classifier Head:**
  - `Flatten()`
  - `Dense(128 units, activation='relu')`
  - `Dropout(0.50)`
  - `Dense(7 units, activation='softmax')`
- **Saved Training Configuration:** `Adam` optimizer (`learning_rate ≈ 0.001`), `categorical_crossentropy` loss, `categorical_accuracy` metric.

### Image Preprocessing & Prediction Pipeline
In `Backend/main.py`:
1. Reads uploaded file bytes and converts the image to `RGB` using Pillow.
2. Resizes to `(100, 75)` (`(width, height)` in PIL, producing array shape `(75, 100, 3)`).
3. Normalizes pixel intensities to `[0, 1]` (`np.array(image) / 255.0`).
4. Expands dimensions to `(1, 75, 100, 3)` and runs `model.predict(img_array)`.
5. Selects the highest-probability class via `np.argmax(predictions[0])` and computes `confidence = float(predictions[0][class_idx]) * 100`.

---

## 💻 Installation & Local Setup

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **Python** (3.9–3.11 compatible with TensorFlow)
- **MongoDB** (Local MongoDB service and/or a MongoDB Atlas cluster URI)
- **Git**

### 1. Clone the Repository
```bash
git clone https://github.com/asmitprajapati52/Cancer-Detection.git
cd Cancer-Detection
```

### 2. Setup & Start the Python FastAPI ML Service (`Backend/`)
```bash
cd Backend
python -m venv venv
```

Activate the virtual environment:
- **Windows (PowerShell):**
  ```powershell
  .\venv\Scripts\Activate.ps1
  ```
- **macOS / Linux:**
  ```bash
  source venv/bin/activate
  ```

Install Python dependencies and start Uvicorn on port `8000`:
```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
The ML service will run at `http://127.0.0.1:8000`.

### 3. Setup & Start the Node.js Express Server (`server/`)
Open a second terminal from the repository root:
```bash
cd server
npm install
```

Create `server/.env` from `server/.env.example` (see [Environment Variables](#-environment-variables)), then start the server on port `5000`:
```bash
npm run dev
```
*(Or `npm start` for production mode without `nodemon`.)*  
The Express API server will run at `http://localhost:5000`.

### 4. Setup & Start the React Frontend (`frontend/`)
Open a third terminal from the repository root:
```bash
cd frontend
npm install
```

Create `frontend/.env` from `frontend/.env.example`, then start the Vite dev server on port `5173`:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 🔐 Environment Variables

Create `.env` files locally using placeholder values below (never commit real secrets or database credentials).

### `server/.env` (from `server/.env.example`)
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri_here
MONGO_LOCAL_URI=mongodb://127.0.0.1:27017/cancer_db
JWT_SECRET=your_jwt_secret_here
FASTAPI_URL=http://127.0.0.1:8000
```

### `frontend/.env` (from `frontend/.env.example`)
```env
VITE_API_BASE_URL=http://localhost:5000
```
*(For production builds targeting a deployed backend, set `VITE_API_BASE_URL` to your deployed Express server origin without a trailing `/api`.)*

---

## 📡 API Documentation

### Express App Server (`http://localhost:5000`)

#### 1. Health Check
- **Method:** `GET`
- **Endpoint:** `/`
- **Purpose:** Verifies that the Express server is running.
- **Response (`200 OK`):**
  ```json
  {
    "status": "OK",
    "message": "Cancer Detection API is running 🚀"
  }
  ```

#### 2. Register User
- **Method:** `POST`
- **Endpoint:** `/api/auth/register`
- **Purpose:** Creates a new user account with a `bcryptjs`-hashed password.
- **Request Body (`application/json`):**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "secure_password"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "message": "User created successfully!"
  }
  ```

#### 3. Login User
- **Method:** `POST`
- **Endpoint:** `/api/auth/login`
- **Purpose:** Authenticates credentials and returns a JWT (`1d` expiry) and user profile.
- **Request Body (`application/json`):**
  ```json
  {
    "email": "jane@example.com",
    "password": "secure_password"
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "token": "<jwt_token>",
    "user": {
      "id": "<user_object_id>",
      "email": "jane@example.com",
      "name": "Jane Doe",
      "role": "developer"
    }
  }
  ```

#### 4. Upload Scan & Run Prediction
- **Method:** `POST`
- **Endpoint:** `/api/scan/upload`
- **Purpose:** Protected route that stores the uploaded image (max 5 MB), forwards it to FastAPI `/predict`, saves the `Scan` record in MongoDB, and returns the prediction.
- **Headers:** `Authorization: Bearer <jwt_token>`
- **Request Body (`multipart/form-data`):**
  - `image` *(file, required)*: Lesion image file
  - `notes` *(string, optional)*: Scan notes
- **Response (`201 Created`):**
  ```json
  {
    "success": true,
    "message": "Prediction successful and saved to DB!",
    "scan": {
      "_id": "<scan_object_id>",
      "user": "<user_object_id>",
      "imageUrl": "/uploads/image-1783410161905.png",
      "prediction": "Melanocytic Nevi (Normal Mole/Til)",
      "confidence": 87.42,
      "notes": "User triggered epidermal scan.",
      "createdAt": "2026-12-07T15:00:00.000Z",
      "updatedAt": "2026-12-07T15:00:00.000Z"
    }
  }
  ```

---

### FastAPI ML Service (`http://127.0.0.1:8000`)

#### 1. ML Service Health Check
- **Method:** `GET`
- **Endpoint:** `/`
- **Purpose:** Confirms the FastAPI server is up.
- **Response (`200 OK`):**
  ```json
  {
    "message": "Skin Cancer Detection FastAPI Server is Running!"
  }
  ```

#### 2. Predict Skin Lesion Class
- **Method:** `POST`
- **Endpoint:** `/predict`
- **Purpose:** Runs CNN inference on an uploaded lesion image.
- **Request Body (`multipart/form-data`):**
  - `file` *(file, required)*: Image file to classify
- **Response (`200 OK`):**
  ```json
  {
    "class": "Basal Cell Carcinoma (Cancerous)",
    "confidence": 57.186925411224365
  }
  ```

---

## 📸 Screenshots

> _No application screenshots are currently stored in the repository. Add captured screenshots (e.g., Login, Dashboard Telemetry, and Scan Mole Result views) to a `docs/screenshots/` folder and embed them below._

```markdown
<!-- Example once screenshots are added:
| Login Portal | Oncology Dashboard | AI Scan Result |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) | ![Scan](docs/screenshots/scan.png) |
-->
```

---

## 🔮 Future Improvements

The following enhancements are **planned / recommended** and not yet implemented in the current codebase:

- **Persisted Scan History Endpoint:** Add a protected `GET /api/scan/history` endpoint in `server/routes/scan.js` and load user-specific scan records from MongoDB into `ScanContext` on login/page refresh.
- **Interactive Image Cropping Integration:** Wire the existing `ImageCropper.jsx` and `PredictionResult.jsx` components into the `ScanMole` workflow so users can crop lesions tightly before running CNN inference.
- **Cloud Object Storage:** Replace local `server/uploads/` disk storage with cloud storage (e.g., Cloudinary or AWS S3) for ephemeral cloud deployments.
- **Grad-CAM / Explainability Heatmaps:** Overlay model attention heatmaps on analyzed lesion images to highlight regions driving predictions.
- **Automated Test Suite:** Add unit and integration tests for Express routes, authentication middleware, and FastAPI inference endpoints.

---

## ⚠️ Medical Disclaimer

> **This project is developed for educational and research purposes. It is not a substitute for professional medical advice, diagnosis, or treatment. AI predictions may be inaccurate, and users should consult qualified healthcare professionals for medical evaluation.**

---

## 👤 Author

**Asmit Prajapati**  
- GitHub: [@asmitprajapati52](https://github.com/asmitprajapati52)
- Project Repository: [Cancer-Detection](https://github.com/asmitprajapati52/Cancer-Detection)
- Live Application: [https://cancer-detection-lime.vercel.app/](https://cancer-detection-lime.vercel.app/)
