import { prisma } from "../lib/prisma";

export interface CriarFilmeInput {
  nome: string;
  ano: number;
  genero: string;
  duracao: number;
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export class FilmeService {
  async criar(dados: unknown) {
    const filme = this.validarDados(dados);

    return prisma.filme.create({
      data: filme,
    });
  }

  async listar() {
    return prisma.filme.findMany({
      orderBy: { id: "asc" },
    });
  }

  private validarDados(dados: unknown): CriarFilmeInput {
    if (typeof dados !== "object" || dados === null || Array.isArray(dados)) {
      throw new ValidationError("O corpo da requisição deve ser um objeto JSON.");
    }

    const corpo = dados as Record<string, unknown>;
    const { nome, ano, genero, duracao } = corpo;

    if (typeof nome !== "string" || nome.trim().length === 0) {
      throw new ValidationError("O campo nome deve ser uma string não vazia.");
    }

    if (nome.trim().length > 255) {
      throw new ValidationError("O campo nome deve ter no máximo 255 caracteres.");
    }

    if (!Number.isInteger(ano)) {
      throw new ValidationError("O campo ano deve ser um número inteiro válido.");
    }

    if (typeof genero !== "string" || genero.trim().length === 0) {
      throw new ValidationError("O campo genero deve ser uma string não vazia.");
    }

    if (genero.trim().length > 100) {
      throw new ValidationError("O campo genero deve ter no máximo 100 caracteres.");
    }

    if (!Number.isInteger(duracao) || (duracao as number) <= 0) {
      throw new ValidationError("O campo duracao deve ser um número inteiro maior que zero.");
    }

    return {
      nome: nome.trim(),
      ano: ano as number,
      genero: genero.trim(),
      duracao: duracao as number,
    };
  }
}
