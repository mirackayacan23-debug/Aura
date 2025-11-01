const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

const MTA_SERVER = '31.58.250.46';
const MTA_PORT = 22003;

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/online', async (req, res) => {
  try {
    const response = await axios.get(`https://api.mta.gg/server/${MTA_SERVER}:${MTA_PORT}/players`);
    const data = response.data;
    const count = data.players ? data.players.length : 0;
    res.json({online: count});
  } catch(err) {
    console.error(err);
    res.json({online: 0});
  }
});

app.listen(PORT, () => {
  console.log(`Proxy çalışıyor: http://localhost:${PORT}/online`);
});
