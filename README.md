# Tripma — Flight Search Web Application

A flight search web application built with React, Redux Toolkit, RTK Query, Node.js, and Express. The project integrates with the Duffel API to retrieve flight offers and track price history.

## Live Demo

**[Open Tripma](https://tripma-brown.vercel.app/)**

## GitHub Repository

[OvverWorld/Tripma](https://github.com/OvverWorld/Tripma)

## Features

- Search for flights between destinations.
- Select departure and return dates.
- Choose the number of adult and child passengers.
- Retrieve flight offers using the Duffel API.
- View flight details and prices.
- Track historical flight prices.
- Display price changes between observations.
- Passenger information form.
- Responsive user interface.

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
- Express.js
- Duffel API

**Deployment**
- Vercel — frontend
- Render — backend

## Project Structure

```text
Tripma/
├── public/
├── server/
│   ├── data.json
│   ├── priceHistory.js
│   └── server.js
├── src/
│   ├── Components/
│   ├── redux/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└
