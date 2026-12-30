# ✈️ Tripma — Flight Booking Web Application

**Tripma** is a flight booking web application built with React and Node.js. It allows users to search for flights, compare available offers, explore price trends, and enter passenger information.

🌐 **Live Demo:** https://tripma-brown.vercel.app/

💻 **GitHub Repository:** https://github.com/OvverWorld/Tripma

---

## 📸 Overview

Tripma is a full-stack web application developed as a personal portfolio project to practice modern frontend and backend development.

The application connects a React frontend with an Express backend and uses the Duffel API to retrieve flight offers.

---

## ✨ Features

- Flight search by origin and destination.
- One-way and round-trip flight search.
- Passenger count selection.
- Flight offers retrieved through the Duffel API.
- Flight price grid with nearby travel dates.
- Price history tracking.
- Backend caching to reduce repeated API requests.
- Passenger information form.
- Form validation.
- Responsive application layout.

---

## 🛠️ Tech Stack

### Frontend
- React
- JavaScript (ES6+)
- React Router
- Redux Toolkit
- RTK Query
- SCSS
- Vite
- Lucide React

### Backend
- Node.js
- Express.js
- Duffel API
- REST API
- CORS
- dotenv

### Deployment
- Vercel — Frontend
- Render — Backend
- GitHub — Version Control

---

## 📂 Project Structure

```text
Tripma/
├── public/
├── server/
│   ├── server.js
│   ├── priceHistory.js
│   └── data.json
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── redux/
│   └── styles/
├── package.json
├── index.html
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/OvverWorld/Tripma.git
```

### 2. Navigate to the project directory

```bash
cd Tripma
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and add your Duffel API token:

```env
DUFFEL_API_TOKEN=your_duffel_api_token
```

Never commit your `.env` file or expose your API token publicly.

### 5. Start the backend

```bash
npm start
```

The backend runs on:

`http://localhost:3000`

### 6. Start the frontend

Open another terminal and run:

```bash
npm run dev
```

The frontend runs on the local Vite development address shown in your terminal.

---

## 🌍 Live Deployment

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Flight Data | Duffel API |

**Live Application:** https://tripma-brown.vercel.app/

---

## 🎯 Project Goals

This project was created to develop practical skills in:

- Building reusable React components.
- Managing application state with Redux Toolkit.
- Working with external REST APIs.
- Building backend services with Express.
- Handling asynchronous requests.
- Implementing caching and data processing.
- Working with Git and GitHub.
- Deploying full-stack applications.

---

## 👨‍💻 Author

**Yehor Hamar**

Junior Frontend Developer

- GitHub: https://github.com/OvverWorld

---

=======================================
LINK = https://tripma-brown.vercel.app/
=======================================
