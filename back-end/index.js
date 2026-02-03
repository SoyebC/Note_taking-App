import dotenv from "dotenv";
import app from "./app.js";
import ConnectDb from "./src/db/ConnectDb.js";
dotenv.config();

const PORT = process.env.PORT || 5002;

app.use("/", (req, res) => {
  res.send("Server is Running...");
});

ConnectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server is on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to Connect Db");
    process.exit(1);
  });
