# Tripma — Flight Search Web Application

A full-stack flight search application built with React and Node.js. Tripma integrates with the Duffel API to retrieve flight offers and provides price-history tracking.

## Live Demo

[Open Tripma](https://tripma-brown.vercel.app/)

## Features

- Search for flights between destinations.
- Select departure and return dates.
- Choose the number of adult and child passengers.
- Retrieve flight offers through the Duffel API.
- View flight details and prices.
- Track recorded flight prices and compare observations.
- Enter passenger information.

## Tech Stack

**Frontend**
- React
- JavaScript
- Redux Toolkit
- RTK Query
- React Router
- SCSS
- Vite

**Backend**
- Node.js
- Express
- Duffel API

**Deployment**
- Vercel (frontend)
- Render (backend)

## Project Structure

```text
Tripma/
├── server/
│   ├── data.json
│   ├── priceHistory.js
│   └── server.js
├── src/
│   ├── Components/
│   ├── redux/
│   ├── styles/
│   └── App.jsx
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- A Duffel API access token

### Installation

Clone the repository:

```bash
git clone https://github.com/OvverWorld/Tripma.git
cd Tripma
npm install
```

### Environment Variables

Configure the Duffel API token for the backend using an environment variable:

```env
DUFFEL_API_TOKEN=your_duffel_api_token
```

Keep your token private. Do not commit your `.env` file or expose the token in frontend code.

### Run Locally

Start the backend from the project root:

```bash
npm run start
```

In a separate terminal, start the Vite development server:

```bash
npm run dev
```

## Project Status

The deployed project currently covers flight search, flight-offer retrieval, price-history functionality, and the passenger information stage. Further booking-flow steps are not included in the current version.

## Author

**Yehor Hamar**

[GitHub — @OvverWorld](https://github.com/OvverWorld)
