const express = require('express');
const app = express();

const port = process.env.PORT || 3000;

app.get('/healthz', (req, res) => {
  res.status(200).send('OK\n');
});

app.listen(port, () => {
  console.log(`Node.js service listening on port ${port}`);
});

