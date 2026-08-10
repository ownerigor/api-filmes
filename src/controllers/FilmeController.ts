import { Request, Response } from "express";
import { FilmeService } from "../services/FilmeService";

export class FilmeController {
  constructor(private readonly filmeService = new FilmeService()) {}

  criar = async (request: Request, response: Response): Promise<void> => {
    const filme = await this.filmeService.criar(request.body);
    response.status(201).json(filme);
  };

  listar = async (_request: Request, response: Response): Promise<void> => {
    const filmes = await this.filmeService.listar();
    response.status(200).json(filmes);
  };
}
