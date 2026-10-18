# shortly.

> A minimal, fast, and modern URL shortener with real-time click analytics. Built with Node.js, Express, MongoDB, and a sleek React & Tailwind CSS dashboard.

---

## ✦ Overview

**shortly.** transforms long, complex URLs into clean, lightning-fast short links. It features an integrated developer-friendly SaaS dashboard that tracks total clicks and individual visit timestamps without requiring heavyweight third-party analytics libraries.

---

## ⚡ Features

- **Fast URL Shortening**: Instant short link generation using collision-resistant unique identifiers.
- **Real-Time Click Analytics**: Tracks total visits and exact timestamp logs for every shortened link.
- **Modern Productivity SaaS UI**: Minimal, distraction-free interface built with React and Tailwind CSS.
- **1-Click Copy & Quick Test**: Copy shortened links to the clipboard with visual confirmation and open redirects in a new tab.
- **Search & Filter**: Search through your saved links by short code or destination URL.
- **RESTful API**: Clean Express backend with decoupled routes, controllers, and models.
- **Database Persistence**: Persistent storage powered by MongoDB and Mongoose.

---

## 🛠️ Tech Stack

- **Backend**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/) (ES Modules)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/)
- **Frontend**: [React 18](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), [Inter Font](https://fonts.google.com/specimen/Inter)
- **Tooling**: [nodemon](https://nodemon.io/), [shortid](https://www.npmjs.com/package/shortid)

---

## 📁 Project Structure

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
