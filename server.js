const express = require("express");
const path = require("path");
const dotenv = require("dotenv");

const connectDB = require("./config/database");

dotenv.config();

// Connect Database
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folders
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/admin", express.static(path.join(__dirname, "admin")));

// Routes
const toolRoutes = require("./routes/toolRoutes");
const blogRoutes = require("./routes/blogRoutes");

app.use("/api/tools", toolRoutes);
app.use("/api/blogs", blogRoutes);

// Homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// 404 Page
app.use((req,res)=>{
res.status(404).send("Page Not Found");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ToolNova Server running on port ${PORT}`);
});