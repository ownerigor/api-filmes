import cors from "cors";
import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import { filmeRoutes } from "./routes/filme.routes";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_request, response) => {
  response.status(200).json({ mensagem: "API de Cadastro de Filmes" });
});

app.use(filmeRoutes);
app.use(errorHandler);
