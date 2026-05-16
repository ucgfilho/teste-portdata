## Instalação

### 1. Instalar dependências

```bash
npm install
```

### 2. Copiar `.env.example` para `.env`

```bash
cp .env.example .env
```

### 3. Configurar `.env`

Preencha as credenciais do seu banco de dados:

```env
DB_HOST=localhost
DB_USER=seu-usuario
DB_PASS=sua-senha
DB_NAME=gerenciador_contatos
```

### 4. Estrutura do banco de dados

Execute o SQL abaixo para criar a tabela:

```sql
CREATE TABLE contatos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  telefone VARCHAR(20) NOT NULL
);
```

## Execução do projeto

```bash
npm run dev
```