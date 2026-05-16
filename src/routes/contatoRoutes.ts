import { Router } from 'express';
import { ContatoController } from '../controllers/ContatoController';
import { validarContato } from '../middlewares/validarContato';

const router = Router();

router.post('/', validarContato, ContatoController.criar);
router.get('/', ContatoController.listar);
router.patch('/:id', validarContato, ContatoController.atualizar);
router.delete('/:id', ContatoController.deletar);

export default router;