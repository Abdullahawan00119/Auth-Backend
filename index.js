// import cookieParser from "cookie-parser";
// import express from "express";
// import bcrypt from "bcrypt"
// import jwt from "jsonwebtoken";
// const app = express();
// app.use(cookieParser())

// const PORT = process.env.PORT || 3000
// app.get("/", (req, res) => {   
//     //  With expiry maxAge
//     // res.cookie("name", "Abdullah", { maxAge: 360000 })
//     res.cookie("name", "Abdullah")
//     res.send("hello")
// })
// app.get("/read", (req, res) => {
//     console.log(req.cookies);
//     res.send("Read")
// })
// // mannual to remove cookies
// app.get("/remove-cookie", (req, res) => {
//     res.clearCookie("name");
//     res.send("Read")
// })

// password Encryption

// app.get("/", (req, res) => {
//     bcrypt.genSalt(10, function (err, salt) {
//         bcrypt.hash("Abdullah@123", salt, function (err, hash) {
//             console.log(hash);
//         });
//     });
//     res.send("Hello hash")
// })

// Password Check means Compare
// app.get("/check-pass", (req, res) => {
//     bcrypt.compare("Abdullah@123", "$2b$10$u1f0BXl.d4kG55rh7pOMvubeNAxe41Fghs1zewNgs9k.JTTBUcKD6", function (err, result) {
//         console.log(result);
//         //   result return True or False
//     });

//     res.send("result")
// })

// app.get("/", (req, res) => {
//     const token = jwt.sign({ email: "abdullahawan@gmail.com" }, "Screte")
//     res.cookie("token", token);
//     console.log(token);
//     res.send(token);
// })

// app.get("/read-data", (req, res) => {
//     const data = jwt.verify(req.cookies.token, "Screte");
//     console.log(data);
//     res.send(data);
// })



// app.listen(PORT, () => {
//     console.log(`Server is running at ${PORT}`);
// })


// Password  iss   5l4y0AnupzXqdfge

// ## 📌 PART 8: Complete Production Checklist
// thsi is the logout info about message in this me are about some we are nothing 
// in this like we are doing nothing as we are forestering and doing some phasing.
// 
// | Feature | Status |
// |---------|--------|
// | ✅ Short-lived access tokens (15min) | Must have |
// | ✅ Refresh tokens in HTTP-only cookies | Must have |
// | ✅ Password hashing with bcrypt | Must have |
// | ✅ Strong JWT secret (64+ chars) | Must have |
// | ✅ HTTPS only | Must have |
// | ✅ Input validation | Must have |
// | ✅ Rate limiting on auth routes | Must have |
// | ✅ Token blacklisting on logout | Recommended |
// | ✅ Role-based access control | Recommended |
// | ✅ Logging & monitoring | Recommended |


// ## 📌 Summary — Learning Path
// ```
// Beginner   → Understand JWT structure + basic login/register
// Intermediate → Refresh tokens + role-based access
// Advanced   → HTTP-only cookies + Redis blacklist + rate limiting
// Production → HTTPS + validation + monitoring + strong secrets




import express from "express"
import cookieParser from "cookie-parser";
import { connectDB } from "./Config/db.js";
import router from "./Routes/route.js";
const app = express();
const PORT = process.env.PORT || 3000
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static("public"));
app.use(cookieParser());
app.set("view engine", "ejs");

await connectDB();

app.use("/" , router)

app.listen(PORT, () => {
    console.log(`server is running at ${PORT}`);

})
