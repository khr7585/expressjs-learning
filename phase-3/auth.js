//1.BRCYPT-bcrypt is a Node.js library used to hash passwords before storing them in the database
//EXAMPLE
// const bcrypt=require("bcrypt");
// const hashedpassword=await bcrypt.hash("mypassword",10);

//to compare during login
// const ismatch=await bcrypt.compare("mypassword",hashpassword);

//2.JWT(JSON WEB TOKEN)-JWT is a secure token used to identify authenticated users after login.
// const jwt = require("jsonwebtoken");
// const token=jwt.sign({id:user._id},
//     "secretkey",
//     {expiresIn:"1h"}
// );

//verify
// jwt.verify(token,"secretkey");

//3.SIGNUP-signup means creating a new user account
// steps=>
// -User enters name, email, and password.
// -Check if email already exists.
// -Hash the password using bcrypt.
// -Save the user in MongoDB.
// -Return success message.
//EXAMPLE
// POST /signup
// Input:
// {
//     "name":"Hemanth",
//     "email":"abc@gmail.com",
//     "password":"123456"
// }

//4.LOGIN-Login means verifying an existing user's credentials.
// steps=>
// -User enters email and password.
// -Find user by email.
// -Compare password using bcrypt.
// -Generate JWT token.
// -Send token to user.
//EXAMPLE
// POST /login
// Input:
// {
//     "email":"abc@gmail.com",
//     "password":"123456"
// }
//RESPONSE
// {
//     "token":"eyJhbGciOiJIUzI1NiIs..."
// }

//5.PASSWORD HASHING-Password hashing converts a password into an unreadable string.
//EXAMPLE
// Original Password:
// mypassword123

// Hashed Password:
// $2b$10$Pzj6Q3....

//6.AUTHENTICATION FLOW
// User
//    │
//    ▼
// Signup
//    │
// Hash Password (bcrypt)
//    │
// Store in MongoDB
//    │
//    ▼
// Login
//    │
// Compare Password (bcrypt)
//    │
// Generate JWT
//    │
// Send Token
//    │
//    ▼
// Protected Routes
//    │
// Verify JWT
//    │
// Access Granted
