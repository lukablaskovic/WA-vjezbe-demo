import express from "express";
import pizzeRouter from "./routes/pizze.js";
import narudzbeRouter from "./routes/narudzbe.js";

import { connectToDatabase } from "./db.js";

import cors from "cors";

const app = express();

let db = await connectToDatabase();

app.use(cors());
app.use(express.json());

app.use("/pizze", pizzeRouter);
app.use("/narudzbe", narudzbeRouter);

let PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server jušto dela na ${PORT}!`);
});
