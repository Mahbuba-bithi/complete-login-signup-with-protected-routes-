// import express from 'express'
// import {connectToDatabase} from '..lib/db.js'
// import bcrypt from 'bcrypt'

// const router = express.Router()

// router.post('/register', (req, res) => {
//    const { username, email, password } = req.body
//    console.log(username)
//    res.status(201).json({ message: 'User register endpoint reached' })

//    try{
//       const db = await connectToDatabase()
//   const[rows] =await db.quert('SELECT *FROM users WHERE email =?,[email]')
//   if(rows.length>0)
//    return res.json({message:user already exisetd})

//    } 
//    const hashPasword = await bcrypt.hash(password,10 )
//    await db.query ("  INSERT INTO users (username,email,password) VALUES (?,?,?), [uername,email,hashpassword] )


//       res.status(201).json ({message:user created successfully})
//    catch (err)
//    res.status(500).json(err)
//    )
// })

// export default router




import express from "express";
import { connectToDatabase } from "../lib/db.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const db = await connectToDatabase();

    // Check if user already exists
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (rows.length > 0) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // Insert user
    await db.query(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashPassword]
    );

    res.status(201).json({
      message: "User created successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      error: err.message,
    });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const db = await connectToDatabase();

    // Find user
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    // Check password
    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      error: err.message,
    });
  }
});

export default router;