import { Request, Response } from "express";
import pool from "../config/database";

export class ContatoController {
  static async criar(req: Request, res: Response) {
    const { nome, telefone } = req.body;

    const [resultado]: any = await pool.query(
      "INSERT INTO contatos (nome, telefone) VALUES (?, ?)",
      [nome, telefone],
    );

    return res.status(201).json({
      id: resultado.insertId,
      nome,
      telefone,
    });
  }

  static async listar(req: Request, res: Response) {
    const [contatos] = await pool.query('SELECT * FROM contatos');
    return res.status(200).json(contatos);
  }

  static async atualizar(req: Request, res: Response) {
    const { id } = req.params;
    const { nome, telefone } = req.body;

    const [resultado]: any = await pool.query(
      'UPDATE contatos SET nome = ?, telefone = ? WHERE id = ?',
      [nome, telefone, id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Contato não encontrado" });
    }

    return res.status(200).json({ id: Number(id), nome, telefone });
  }

  static async deletar(req: Request, res: Response) {
    const { id } = req.params;

    const [resultado]: any = await pool.query(
      'DELETE FROM contatos WHERE id = ?',
      [id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Contato não encontrado" });
    }

    return res.status(200).json({ mensagem: `Contato com a ID ${id} excluído com sucesso!` });
  }
}
