const express = require('express');
const bodyParser = require('body-parser');
const logger = require('./middleware/logger');
const auth = require('./middleware/auth');
const userRoutes = require('./routes/users');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(logger);

// Protect routes with authentication middleware
app.use('/users', auth, userRoutes);

app.get('/', (req, res) => {
  res.send('User Management API is running. Try /users');
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
