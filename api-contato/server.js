const express = require('express');
const cors = require('cors');
const { Low, JSONFile } = require('lowdb');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

const db = new Low(new JSONFile('db.json'));
db.data = db.data || { contatos: [] };

app.post('/contato', async (req, res) => {
  const { name, email, carro, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'Campos obrigatórios' });

  db.data.contatos.push({ name, email, carro, message, data: new Date() });
  await db.write();

  // Envie o e-mail para você (configure seu e-mail real)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: 'SEU_EMAIL@gmail.com', pass: 'SENHA_DO_APP' }
  });
  await transporter.sendMail({
    from: email,
    to: 'SEU_EMAIL@gmail.com',
    subject: 'Novo contato do site',
    text: `Nome: ${name}\nEmail: ${email}\nCarro: ${carro}\nMensagem: ${message}`
  });

  res.json({ ok: true });
});

app.listen(3001, () => console.log('API rodando na porta 3001'));