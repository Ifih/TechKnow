# TechKnow - Mini E-Learning Platform

TechKnow is a lightweight, full-stack e-learning web application built with vanilla JavaScript, Node.js, and Express. It provides a clean, responsive interface for users to browse courses, manage their accounts, and track learning progress.

## Features

-   **User Authentication**: Secure sign-up and login system for a personalized experience.
-   **Dynamic Course Catalog**: Browse a rich catalog of courses fetched from the server.
-   **Live Search**: Instantly filter courses by title using the dedicated search bar.
-   **Detailed Course View**: Click on any course to see its description, instructor, and a full list of lessons.
-   **Progress Tracking**: Mark individual lessons as complete and visually track your progress with a dynamic progress bar.
-   **Responsive Design**: A seamless experience across desktop and mobile devices.

## Tech Stack

-   **Front-end**: HTML5, CSS3, Vanilla JavaScript (ES6+)
-   **Back-end**: Node.js, Express.js
-   **Database**: Mock data (in-memory JavaScript objects) to simulate a real database without requiring a database setup.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You need to have Node.js and npm (Node Package Manager) installed on your system.
-   [Node.js](https://nodejs.org/) (v16 or higher recommended)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/techknow.git
    cd techknow
    ```

2.  **Install server dependencies:**
    From the root directory, run:
    ```sh
    npm install
    ```

3.  **Start the server:**
    ```sh
    npm start
    ```

4.  **Open the application:**
    Navigate to `http://localhost:3000` in your web browser.

## Project Structure

The project uses a standard full-stack structure to separate client-side and server-side concerns.

```
TechKnow/
├── public/
│   ├── index.html       # Main application shell
│   ├── styles/
│   │   └── main.css     # All application styles
│   └── js/
│       ├── app.js       # Main front-end logic
│       └── api.js       # Functions for API calls
└── server/
    ├── server.js        # Node.js/Express server setup
    └── mockDB.js        # Mock database
└── package.json         # Project dependencies and scripts
```