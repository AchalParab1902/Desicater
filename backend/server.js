require('dotenv').config(); //This loads your .env file.
const express = require('express');  //Imports the Express framework, which helps us: Create a server easily,Handle routes (like /login, /signup),Send responses to frontend
const mongoose = require('mongoose'); //Imports Mongoose, which connects our app to MongoDB database.Mongoose helps us:Store data in MongoDB,Define structure for data using models (e.g., User model)
const cors = require('cors'); //Imports CORS (Cross-Origin Resource Sharing).It allows your frontend (React) to talk to your backend (Node) even though they run on different ports:
                              // React → http://localhost:5173
                              // Node → http://localhost:5000
const cookieParser = require('cookie-parser');
const app = express(); //This loads your .env file.

// ✅ Middleware ........A middleware that allows Express to read JSON data from requests.
app.use(express.json());
app.use(cookieParser()); // 👈 enables cookie reading
app.use(
  cors({
    origin: 'http://localhost:5173', // your React app
    credentials: true, // 👈 allows sending cookies to/from frontend
  })
);

// ✅ Routes
const authRoutes = require('./routes/auth'); //require() is a built-in Node.js function used to import files or packages into your code..Here, we are importing the file auth.js that is inside the routes folder.
app.use('/api/auth', authRoutes);//Whenever a request starts with /api/auth, use the routes inside authRoutes.

// ✅ Connect to MongoDB
async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI); //mongoose.connect() tries to connect your app to MongoDB Atlas (your online database).
    console.log('✅ Connected to MongoDB Atlas');

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  }
}



start();