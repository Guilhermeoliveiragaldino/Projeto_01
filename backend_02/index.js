import express from "express";
import conn from "./src/database/db.js";

const app = express();
const PORT = 3500;

app.use(express.json());

// {} tudo que estiver entre chaves é dicionario ou objeto
// [] tudo que esiver entre colchetes é array ou lista

// req => request / requisição
// res => response / resposta
app.get("/", async (req, res) => {
  const [ getUsers ] = await conn.query("SELECT * FROM users;");

  if (getUsers.length === 0) {
    return res.json ({message: "Nenhum usuário foi encontrado!"});
  };

  return res.json(getUsers);
});

app.get("/users/:id", async (req, res) => {
  const { id } = req.params;
  const [ getUserById ] = await conn.query ("SELECT * FROM users WHERE user_id = ?", [id]);
  
  if (getUserById.length === 0) {
    return res.json ({message: "Usuário não encontrado!"});
  };

  return res.json(getUserById);
});

app.post("/", async (req, res) => {
  const { name, email, password } = req.body;
  const insertUser = await conn.query (`INSERT INTO users (user_name, user_email, user_password)
    VALUES (?, ?, ?);`,
    [name, email, password],
    );

  return res.json ({message: "Cadastro efeituado com sucesso!"});
});

app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, password } = req.body;
  const getUser = users.find((user) => user.id == id);

  getUser.name = name;
  getUser.email = email;
  getUser.password = password;

  return res.json(users);
});

app.delete("/users/:id", (req, res) => {
    const { id } = req.params;
    const deleteUser = users.filter((user) => user.id != id)
    return res.json (deleteUser);
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});