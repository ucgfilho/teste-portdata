import express from 'express';
import contatoRoutes from './routes/contatoRoutes'; // Certifique-se de que o caminho está correto

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use('/contatos', contatoRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});