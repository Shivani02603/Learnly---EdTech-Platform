// Create instance of express/server
const express = require("express");
const app = express();
require("mongoose");

// Routes import
const userRoutes = require("./routes/User");
const profileRoutes = require("./routes/Profile");
const paymentRoutes = require("./routes/Payments");
const courseRoutes = require("./routes/Course");

// Connection
const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { cloudinaryConnect } = require("./config/cloudinary");
const fileUpload = require("express-fileupload");
const dotenv = require("dotenv");

// Load env variables
dotenv.config();

// PORT NO
const PORT = process.env.PORT || 4000;

// Connect to DB
database.connect();

// Connect to Cloudinary
cloudinaryConnect();

// Middleware

// To parse JSON
app.use(express.json());

// To parse cookies
app.use(cookieParser());

// Allow backend to entertain requests from frontend
app.use(
  cors({
    origin: ["http://localhost:3000", "https://study-notion-seven-nu.vercel.app"],
    credentials: true,
  })
);

// For handling file uploads
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp",
  })
);

// Mount routes
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment", paymentRoutes);

// Default route
app.get("/", (req, res) => {
  return res.json({
    success: true,
    message: "Your server is up and running",
  });
});

// Activate server
app.listen(PORT, () => {
  console.log(`App is running at ${PORT}`);
});
