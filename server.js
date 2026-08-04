const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files with 1-year Cache-Control headers
const ONE_YEAR = 31536000000; // milliseconds
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: ONE_YEAR,
  immutable: true
}));

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Cheguide - Rafting & Outing Bogor',
    currentYear: new Date().getFullYear()
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
