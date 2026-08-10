import { Router } from "express";
import { FilmeController } from "../controllers/FilmeController";

const filmeRoutes = Router();
const filmeController = new FilmeController();

filmeRoutes.post("/filme", filmeController.criar);
filmeRoutes.get("/filmes", filmeController.listar);

export { filmeRoutes };
