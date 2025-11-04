const express = require("express"); //express → helps us create routes (like /signup, /login).
const router = express.Router(); //router → small version of Express app used to handle routes.
const User = require("../models/User"); //User → Mongoose model (our MongoDB user table).
const bcrypt = require("bcryptjs"); //bcrypt → helps encrypt (hash) passwords so we don’t save plain text passwords.
const jwt = require("jsonwebtoken"); //jwt → helps create secure tokens for login authentication.

//  SIGNUP route
router.post("/signup", async (req, res) => {
  //This creates a POST route called /signup.
  try {
    const { name, email, password } = req.body; //We take user’s name, email, and password from frontend.

    // Validate
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    //Check if user already exists
    const existingUser = await User.findOne({ email }); //User.findOne({ email })-Go to the User collection and find one user whose email = the email user entered
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    //  Hash the password
    const hashedPassword = await bcrypt.hash(password, 10); //changes the user’s password into a safe, secret form before saving to the database.

    //  Create new user
    const newUser = new User({
      name: name,
      email: email,
      password: hashedPassword,
    });

    await newUser.save();

    // Create JWT token
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    //  Send token as cookie
    res.cookie("token", token, {
      //saves the user’s login token in the browser as a cookie.
      httpOnly: true,
      sameSite: "lax",
      secure: false, // change to true in production (https)
    });

    // 7️⃣ Send response
    res.status(201).json({
      message: "User registered successfully",
      user: {
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//  Login route
router.post("/login", async (req, res) => {
  //This creates a POST route+ called /login.
  try {
    const { email, password } = req.body; //req.body means the data sent from the frontend (email & password).

    const user = await User.findOne({ email }); //find a user with that email.
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password); //bcrypt.compare() safely checks if both passwords match.
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    // Create JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      //jwt.sign()-to create a token (a small digital “ID card” for the user).
      expiresIn: "1d",
    });

    // Send JWT as cookie
    res.cookie("token", token, {
      //sends the token to the browser as a cookie named "token"
      httpOnly: true, //The cookie can’t be accessed by frontend JavaScript (for security).
      sameSite: "lax", //Helps prevent some cross-site attacks.
      secure: false, // true only in production (https)
    });

    res.json({
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//  Get user data (for navbar)
const jwtVerify = (req, res, next) => {
  //This is a middleware function to check if the user is logged in or not.
  const token = req.cookies.token; //Take the cookie named token from the user’s browser.
  if (!token) return res.status(401).json({ message: "Not authenticated" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); //jwt.verify() checks if the token is valid using the secret key.
    req.userId = decoded.id; //If valid → it extracts the user ID (decoded.id) and stores it in req.userId.
    next(); //Then calls next() to move to the next route.
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

router.get("/me", jwtVerify, async (req, res) => {
  //Before it runs, it goes through jwtVerify middleware to check if token is valid.
  try {
    const user = await User.findById(req.userId).select("name email"); //If valid → finds the user in the database using req.userId.
    res.json({ user }); //Sends user details as response.
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

//  Logout route
router.post("/logout", (req, res) => {
  //creates a POST route named /logout.
  res.clearCookie("token"); //removes (clears) the cookie named "token" from the browser.
  res.json({ message: "Logged out successfully" });
});

module.exports = router;
