import express from 'express';
import cookieParser from 'cookie-parser';
import https from 'https';
import { readFile } from 'fs/promises';

const app = express();

app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': 'http://productions.com:5500',
    'Access-Control-Allow-Credentials': true,
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  next();
});

app.use(cookieParser());
app.use(express.json());

app.use(express.urlencoded({ extended: false }));

const authMiddleware = (req, res, next) => {
  if (req.cookies.sid || req.url === '/login') {
    return next();
  }
  return res.status(401).json({ error: 'You are not logged in.' });
};

app.get('/user', authMiddleware, (req, res, next) => {
  res.json({
    name: 'Sanjay Singh Rawat',
    email: 'sanjayrawat@gmail.com',
  });
});

app.post('/login', (req, res) => {
  console.log(req.body);
  res.cookie('sid', crypto.randomUUID(), { sameSite: 'none', secure: true });
  res.json({ message: 'Logged in successfully', data: req.body });
});

const PORT = 443;
const IP = '127.0.0.2';

// Options for the HTTPS server
const startServer = async () => {
  const options = {
    key: await readFile('./private.key'),
    cert: await readFile('./cert.pem'),
  };

  https.createServer(options, app).listen(PORT, IP, () => {
    console.log(`HTTPS server listening on https://${IP}:${PORT}`);
  });
};

startServer();
