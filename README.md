# Post App

A simple Node.js + Express backend with EJS views for user authentication, post creation, liking, editing, and profile picture upload.

## Features

- User registration and login with hashed passwords using `bcrypt`
- JWT cookie authentication
- Create, edit, and like posts
- Upload a profile picture using `multer`
- User profile page with post list and like buttons
- Simple EJS-based frontend with Tailwind CSS

## Tech Stack

- Node.js
- Express
- EJS
- MongoDB / Mongoose
- bcrypt
- JSON Web Tokens
- Multer

## Setup

### Prerequisites

- Node.js installed
- MongoDB running locally on `mongodb://127.0.0.1:27017`

### Install dependencies

```bash
npm install
```

### Run the app

```bash
node app.js
```

Then open `http://localhost:3000` in your browser.

## Project Structure

- `app.js` - main Express server and route definitions
- `models/user.js` - Mongoose schema for users
- `models/post.js` - Mongoose schema for posts
- `config/multerconfig.js` - file upload configuration using Multer
- `views/` - EJS templates for the interface
- `public/` - static assets, including image uploads, stylesheets, and scripts

## Routes

- `GET /` - landing page
- `GET /register` - registration page
- `POST /register` - create a new user
- `GET /login` - login page
- `POST /login` - authenticate user
- `GET /logout` - clear token and redirect to login
- `GET /profile` - show user profile and posts
- `POST /post` - create a new post
- `GET /edit/:id` - load edit post page
- `POST /edit/:id` - save post updates
- `GET /like/:id` - toggle like for a post
- `GET /profile/upload` - profile image upload page
- `POST /upload` - save uploaded profile image

## Notes

- The app uses a hard-coded JWT secret (`secretkey`). For production, replace it with a secure environment variable.
- Profile images are stored in `public/images/uploads`.
- The default MongoDB database is `miniProject`.

## License

This project is provided as-is for learning and development.
