const express = require("express");
const app = express();
const PORT = 8000;

app.use(express.json());

const connectDB = require("./config/db.config");
connectDB();

const userRoutes = require("./routes/user.routes");
const auth = require("./middleware/auth");
const postRoutes = require("./routes/post.routes");

app.use("/api", userRoutes);
app.use("/api/posts", postRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

