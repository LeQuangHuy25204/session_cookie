// app.js
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");
const MongoStore = require("connect-mongo");

const app = express();

// Middleware parse JSON
app.use(bodyParser.json());
app.use(cookieParser()); // bật cookie-parser để đọc cookie từ client

// Cấu hình session
app.use(
  session({
    secret: "mySecretKey", // ⚠️ Nên lưu trong biến môi trường ENV
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: "mongodb://127.0.0.1:27017/login_demo" }),
    cookie: { 
      httpOnly: true,
      secure: false, // true nếu deploy HTTPS
      maxAge: 1000 * 60 * 60 // 1h
    }
  })
);

// Kết nối MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/login_demo", {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Sử dụng routes
app.use("/auth", authRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to Login API with Session & Cookie!");
});

// Chạy server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
