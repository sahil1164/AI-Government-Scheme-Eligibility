import express from "express";
import cors from "cors";

import eligibilityRoutes from "./routes/eligibilityRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/check-eligibility", eligibilityRoutes);

app.listen(5001, () =>
  console.log("Server running on port 5001")
);
