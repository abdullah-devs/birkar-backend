import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
  cors({
    exposedHeaders: ["Authorization", "X-Auth-Token"],
  })
);

app.get("/", (req, res) => {
  res.send("birkar!");
});

export default app;
