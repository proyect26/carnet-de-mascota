import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import petsRoutes from "./routes/pets.routes";
import vaccinesRoutes from "./routes/vaccines.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/pets", petsRoutes);
app.use("/api/vaccines", vaccinesRoutes);

export default app;