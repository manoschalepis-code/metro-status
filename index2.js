/*
Node.js + Express API για την κατάσταση των γραμμών και σταθμών του Μετρό Λισαβόνας

- Φέρνει δεδομένα από: http://app.metrolisboa.pt/status/getLinhas.php
- Εμφανίζει σε HTML την κατάσταση κάθε γραμμής
- Προσθέτει για κάθε γραμμή όλες τις στάσεις με ενδεικτικούς χρόνους άφιξης (mock data)
- Η σελίδα ανανεώνεται αυτόματα κάθε 10 δευτερόλεπτα
*/

const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const app = express();
const PORT = 3000;
const METRO_STATUS_URL = 'http://app.metrolisboa.pt/status/getLinhas.php';

const lineStops = {
  amarela: [
    {name: 'Rato', eta: '2 λεπτά'}, {name: 'São Sebastião', eta: '4 λεπτά'}, {name: 'Picoas', eta: '6 λεπτά'},
    {name: 'Saldanha', eta: '8 λεπτά'}, {name: 'Campo Pequeno', eta: '10 λεπτά'}, {name: 'Entrecampos', eta: '12 λεπτά'},
    {name: 'Areeiro', eta: '14 λεπτά'}, {name: 'Alameda', eta: '16 λεπτά'}, {name: 'Arroios', eta: '18 λεπτά'},
    {name: 'Anjos', eta: '20 λεπτά'}, {name: 'Intendente', eta: '22 λεπτά'}, {name: 'Martim Moniz', eta: '24 λεπτά'},
    {name: 'Rossio', eta: '26 λεπτά'}, {name: 'Baixa-Chiado', eta: '28 λεπτά'}, {name: 'Cais do Sodré', eta: '30 λεπτά'}
  ],
  azul: [
    {name: 'Reboleira', eta: '1 λεπτό'}, {name: 'Amadora Este', eta: '3 λεπτά'}, {name: 'Alfornelos', eta: '5 λεπτά'},
    {name: 'Pontinha', eta: '7 λεπτά'}, {name: 'Carnide', eta: '9 λεπτά'}, {name: 'Colégio Militar', eta: '11 λεπτά'},
    {name: 'Jardim Zoológico', eta: '13 λεπτά'}, {name: 'Praça de Espanha', eta: '15 λεπτά'}, {name: 'São Sebastião', eta: '17 λεπτά'},
    {name: 'Parque', eta: '19 λεπτά'}, {name: 'Marquês de Pombal', eta: '21 λεπτά'}, {name: 'Avenida', eta: '23 λεπτά'},
    {name: 'Restauradores', eta: '25 λεπτά'}, {name: 'Baixa-Chiado', eta: '27 λεπτά'}, {name: 'Santa Apolónia', eta: '29 λεπτά'}
  ],
  verde: [
    {name: 'Telheiras', eta: '2 λεπτά'}, {name: 'Campo Grande', eta: '5 λεπτά'}, {name: 'Alvalade', eta: '7 λεπτά'},
    {name: 'Areeiro', eta: '9 λεπτά'}, {name: 'Alameda', eta: '11 λεπτά'}, {name: 'Arroios', eta: '13 λεπτά'},
    {name: 'Rossio', eta: '15 λεπτά'}, {name: 'Cais do Sodré', eta: '17 λεπτά'}
  ],
  vermelha: [
    {name: 'São Sebastião', eta: '1 λεπτό'}, {name: 'Oriente', eta: '5 λεπτά'}, {name: 'Alameda', eta: '9 λεπτά'},
    {name: 'Saldanha', eta: '13 λεπτά'}, {name: 'Entrecampos', eta: '17 λεπτά'}, {name: 'Areeiro', eta: '21 λεπτά'},
    {name: 'Roma', eta: '25 λεπτά'}, {name: 'Olaias', eta: '29 λεπτά'}, {name: 'Chelas', eta: '33 λεπτά'}
  ]
};

app.get('/', async (req, res) => {
  try {
    const response = await fetch(METRO_STATUS_URL);
    const data = await response.json();

    let html = `
      <html>
        <head>
          <title>Κατάσταση Μετρό Λισαβόνας</title>
          <meta http-equiv="refresh" content="10">
          <style>
            body { font-family: Arial, sans-serif; background: #f4f4f4; }
            h1 { text-align: center; }
            .line { padding: 10px; margin: 10px; border-radius: 5px; color: white; font-weight: bold; }
            .amarela { background: #FFEB3B; color: black; }
            .azul { background: #2196F3; }
            .verde { background: #4CAF50; }
            .vermelha { background: #F44336; }
            .stop { padding-left: 20px; font-weight: normal; color: black; }
          </style>
        </head>
        <body>
          <h1>Κατάσταση Μετρό Λισαβόνας</h1>
    `;

    const lines = data.resposta;
    for (const key in lines) {
      if (['amarela','azul','verde','vermelha'].includes(key)) {
        html += `<div class="line ${key}">${key.toUpperCase()}: ${lines[key]}</div>`;
        if (lineStops[key]) {
          lineStops[key].forEach(stop => {
            html += `<div class="stop">${stop.name} - Άφιξη σε: ${stop.eta}</div>`;
          });
        }
      }
    }

    html += `</body></html>`;

    res.send(html);
  } catch (err) {
    res.status(500).send(`Σφάλμα: ${err.message}`);
  }
});

app.listen(PORT, () => {
  console.log(`Lisbon Metro Status API running on http://localhost:${PORT}`);
});
