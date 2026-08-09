# SmartScheme AI 🇮🇳 - Government Scheme Eligibility Engine

An intelligent, AI-driven React application designed to help citizens effortlessly discover and apply for government schemes they are eligible for. The platform leverages demographic, geographic, and financial data to predict eligibility matches dynamically.

## 📸 Application Previews

*(Please save the uploaded screenshots to your `Frontend/src/assets` folder using the names below!)*

![Dashboard Screenshot](./Frontend/src/assets/dashboard.png)
*AI Eligibility Dashboard showing your personalized scheme matches and overall score*

![All Schemes Screenshot](./Frontend/src/assets/scheme.png)
*Browse all government schemes with live search filtering*

![Eligibility Form Screenshot](./Frontend/src/assets/image.png)
*Dynamic multi-step profile builder for precise matching*

## 🚀 Key Features

### 🧠 AI Eligibility Decision Engine
- **Multi-Step Assessment:** Collects vital criteria including Age, Gender, Occupation, Education, Income, BPL Status, and Location (State/Region).
- **Rule-Based Matching Matrix:** Analyzes user data against scheme requirements and segments results into **Highly Eligible**, **Partially Eligible**, and **Not Eligible**.
- **Visual Confidence Indicators:** Premium UI elements demonstrating the intelligence of the system to end-users with an overall compatibility score.

### 🔎 Advanced Scheme Discovery
- **Live Search Filtering:** Instantly filter available schemes by keyword or description.
- **Dynamic Categorization:** Sort schemes by target demographic (e.g., Students, Farmers, Women, Senior Citizens).
- **Empty State Fallbacks:** Polished UX handling when no specific schemes match complex criteria.

### 💎 Premium User Experience (UX)
- **Interactive UI:** Smooth hover animations, dynamic color-coding, and micro-interactions.
- **SaaS-Style Dashboard:** Presents results in a highly readable, data-driven profile summary alongside structured scheme cards.
- **Responsive Navigation:** React Router integration with active-route highlighting and seamless transitions.

## 🛠️ Technology Stack
- **Frontend Framework:** React 18 + Vite
- **Backend Environment:** Node.js + Express
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **Data Architecture:** Modular JSON Datasets and REST API

## 📂 Project Structure
```text
.
├── Backend/
│   ├── controllers/      # API Handlers (eligibilityController.js)
│   ├── dataset/          # Government Schemes JSON Database
│   ├── routes/           # Express API Routes
│   └── server.js         # Entry point for backend Express app
├── Frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI elements (Stepper, SchemeCards)
│   │   ├── pages/        # Route components (Home, Dashboard, etc.)
│   │   └── routes/       # AppRoutes configuration
```

## ⚙️ Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation & Running Locally

**1. Start the Backend API**
```bash
cd Backend
npm install
npm start # Starts node server.js
```
*(The backend will run on `http://localhost:5001`)*

**2. Start the Frontend App**
Open a new terminal window:
```bash
cd Frontend
npm install
npm run dev
```
*(Open your browser to `http://localhost:5173`)*

## 🗺️ Roadmap / Next Steps
- **Full ML Integration:** Upgrade the rule-based matrices to a trained Decision Tree Classifier.
- **Localization (i18n):** Add support for regional languages to increase accessibility.
