require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const deviceRoutes = require('./routes/deviceRoutes');
const smsRoutes = require('./routes/smsRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use('/', deviceRoutes);
app.use('/', smsRoutes);
app.use('/', adminRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
