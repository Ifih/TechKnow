# TechKnow - Mini E-Learning Platform

TechKnow is a lightweight, full-stack e-learning web application built with vanilla JavaScript, Node.js, and Express. It provides a clean, responsive interface for users to browse courses, manage their accounts, and track their learning journey.

## Features

-   **User Authentication**: Secure sign-up and sign-in system for a personalized experience.
-   **Dynamic Course Catalog**: Browse a rich catalog of courses fetched from the server.
-   **Search and Filter**: Instantly search for courses by title and filter them by instructor.
-   **Course Enrollment**: Users can enroll in courses to save them to their personal dashboard and track progress.
-   **Personalized "My Courses" Page**: A dedicated dashboard for logged-in users to view their enrolled courses and see their progress at a glance.
-   **Detailed Course View**: Click on any course to see its description, instructor, lessons, and your progress.
-   **Progress Tracking**: Mark individual lessons as complete and visually track your progress with a dynamic progress bar.
-   **Light/Dark Mode**: Toggle between light and dark themes for a comfortable viewing experience, with the preference saved locally.
-   **Responsive Design**: A seamless experience across desktop and mobile devices.
-   **Modern UI/UX**: A clean interface featuring a custom logo, intuitive icons, and helpful toast notifications.

## Tech Stack

-   **Front-end**: HTML5, CSS3, Vanilla JavaScript (ES6+)
-   **Back-end**: Node.js, Express.js
-   **Database**: Mock data (in-memory JavaScript objects) to simulate a real database without requiring a database setup.

## Deployment

A live demo of the application is available at:

[**https://tech-know.vercel.app**]
### Deployment Guide (Vercel)

To easily deploy this application using [Vercel](https://vercel.com/).

1.  **Fork this repository and sign up on Vercel:**
    Use your GitHub, GitLab, or Bitbucket account to sign up and import the forked repository.

2.  **Configure the project:**
    Vercel is smart and will likely detect that this is a Node.js application. However, you may need to override the default settings to ensure it runs correctly.

    -   **Framework Preset**: Select `Other`.
    -   **Build & Development Settings** (Override):
        -   **Build Command**: Leave this empty as there is no front-end build step.
        -   **Output Directory**: Leave this empty. The server handles static files.
        -   **Install Command**: `npm install`
    -   **Root Directory**: Keep this as the project root.

3.  **Set the Start Command:**
    The most important step is to tell Vercel how to run your Express server. In the project settings, find the **Start Command** field and enter:
    ```sh
    node server/server.js
    ```

4.  **Deploy:**
    Click the "Deploy" button. Vercel will install the dependencies, run your server, and provide you with a live URL.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You need to have Node.js and npm (Node Package Manager) installed on your system.
-   [Node.js](https://nodejs.org/) (v16 or higher recommended)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/Ifih/techknow.git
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
|   ├── images/          # All application images
│   └── js/
│       ├── app.js       # Main front-end logic
│       └── api.js       # Functions for API calls
└── server/
    ├── server.js        # Node.js/Express server setup
    └── mockDB.js        # Mock database
└── package.json         # Project dependencies and scripts
```

## Screenshots

### Home Page
![Home Page](public/images/home.png)

### Course Catalog
![Course Catalog](public/images/course-catalog.png)

### Course Details
![Course Details](public/images/course-view.png)

### My Courses Dashboard
![My Courses Dashboard](public/images/my-courses.png)

### Light/Dark Mode Toggle
![Light/Dark Mode](public/images/dark-mode.png)