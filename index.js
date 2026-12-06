const express = require('express');

const app = express();
const PORT = 3000;

app.get('/api/favorito', (req, res) => {
  res.json({
    nombre: 'Marvin Geobani Pretzantzín Rosalío',
    cancionFavorita: 'Cuando sea grande - Cuarteto de Nos'
  });
});

app.listen(PORT, () => {
  console.log(`API disponible en http://localhost:${PORT}/api/favorito`);
});