const express = require('express');
const _ = require('lodash');

const app = express();

app.get('/', (req, res) => {
  const data = { message: 'Hello from CI/CD demo' };
  res.json(_.assign({}, data));
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
  });
}

module.exports = app;
