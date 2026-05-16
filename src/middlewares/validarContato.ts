import { Request, Response, NextFunction } from 'express';

export function validarContato(req: Request, res: Response, next: NextFunction) {
  const { nome } = req.body;

  if (!nome || typeof nome !== 'string') {
    return res.status(400).json({ erro: "O nome é obrigatório e deve ser um texto" });
  }

  const palavras = nome.trim().split(/\s+/);

  if (palavras.length < 2) {
    return res.status(400).json({ erro: "O nome deve ter pelo menos duas palavras" });
  }

  const temPalavraCurta = palavras.some(palavra => palavra.length < 3);
  if (temPalavraCurta) {
    return res.status(400).json({ erro: "Cada palavra do nome deve ter no mínimo 3 letras" });
  }

  next();
}