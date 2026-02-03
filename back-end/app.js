import express from "express";
import cors from "cors";

const app = express();

// middleware config
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// import routes
import noteRoute from "./src/routes/Note.route.js";
import authRoute from "./src/routes/Auth.route.js";

// middleware
app.use("/api/v2/notes", noteRoute);
app.use("/api/v2/auth", authRoute);

app.use("/", (req, res) => {
  res.send("Welcome to the Note-App");
});

export default app;
