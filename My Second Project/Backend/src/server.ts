import { LoadEnv } from "./env";
import express from "express";
import cors from "cors";
import { structureOutput } from "./structure-ouput";

const app = express()

LoadEnv();

app.use(cors({
  origin: ["http://localhost:3000"],
  methods: ["POST", "GET", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false
}));


app.use(express.json());

app.post("/ask", async (req, res) => {
  try {
    const { query } = req.body ?? {};

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      res.status(400).json({ error: "Invalid query" });
      return;
    }

    const result = await structureOutput(query);
    return res.status(200).json(result);

  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }

})


app.get("/", (req, res) => {
  res.send({ message: "Hello, World!" });
});


app.listen(5000, () => {
  console.log("Server is running on port 5000");
})
