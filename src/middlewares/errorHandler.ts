import { ErrorRequestHandler } from "express";
import { ValidationError } from "../services/FilmeService";

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof ValidationError) {
    response.status(400).json({ erro: error.message });
    return;
  }

  console.error(error);
  response.status(500).json({ erro: "Erro interno do servidor." });
};
