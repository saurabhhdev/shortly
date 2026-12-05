# shortly.

A minimal URL shortener with click-timestamp analytics built with Node.js, Express, MongoDB, and a single-page React and Tailwind CSS dashboard.

## Overview

**shortly.** converts long URLs into short links and provides a single-page dashboard (`public/index.html`) to track total clicks and visit timestamps in MongoDB.

## Features

- **URL Shortening:** Generates short identifiers for submitted URLs.
- **Click Analytics:** Tracks total visits and timestamp logs per shortened link.
- **Single-Page Dashboard:** Built with React 18 and Tailwind CSS (loaded via CDN in `public/index.html`).
- **Copy & Quick Test:** One-click clipboard copy and direct redirect testing.
- **Search & Filter:** Filter saved links by short code or destination URL.
- **REST API:** Express backend with separated routes, controllers, and Mongoose models.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Frontend:** React 18, Tailwind CSS (via CDN in `public/index.html`)
- **Tooling:** `nodemon`, `nanoid`, `shortid`

## Project Structure

```text
shortly/
├── connect.js                  # MongoDB connection setup
├── controllers/
│   └── urlController.js        # Handlers for URL generation and analytics
├── models/
│   └── url.js                  # Mongoose schema and model definition
├── routes/
│   └── urlRoutes.js            # Express API route endpoints
├── public/
│   └── index.html              # React 18 + Tailwind CSS frontend dashboard
├── index.js                    # Express app entry point & redirect handler
├── package.json                # Project dependencies and npm scripts
└── README.md                   # Documentation
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://localhost:27017` (or a remote MongoDB Atlas URI)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/saurabhhdev/shortly.git
   cd shortly
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   Open [http://localhost:8000](http://localhost:8000) in your web browser.

---

## 📡 API Reference

### 1. Shorten a URL
- **Endpoint**: `POST /url`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "url": "https://example.com/very/long/destination/url"
  }
  ```
- **Response**:
  ```json
  {
    "id": "aB3x9Z"
  }
  ```

### 2. Redirect to Original URL
- **Endpoint**: `GET /:shortId`
- **Description**: Redirects visitor to the original URL while recording visit timestamp in database.

### 3. Fetch All Links
- **Endpoint**: `GET /url`
- **Response**: List of all shortened links sorted by creation date.

### 4. Fetch Link Analytics
- **Endpoint**: `GET /url/analytics/:shortId`
- **Response**:
  ```json
  {
    "totalClicks": 12,
    "analytics": [
      { "timeStamp": 1771234567890 }
    ]
  }
  ```

---

## 📄 License

This project is open source and available under the [ISC License](LICENSE).
