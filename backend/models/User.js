const mongoose = require('mongoose'); //This imports Mongoose, a library that helps you connect and interact with MongoDB easily.

const userSchema = new mongoose.Schema({ //Here, we’re creating a schema (a blueprint or structure) for how a User should look in the database.A schema tells MongoDB:
                                        //Each user must have these fields: name, email, password, etc.
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, // hashed password
}, { timestamps: true }); //This adds timestamps automatically:
                          //createdAt → the date/time when the user was created
                          //updatedAt → the date/time when the user’s data was last updated

module.exports = mongoose.model('User', userSchema);
// This exports the model so you can use it in other files (like auth.js).
// 'User' → is the name of the model.
// userSchema → is the structure you just defined.
