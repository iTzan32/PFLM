var express = require('express');
var path = require('path');

var router = express.Router();

router.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

router.get('/api', function (req, res) {
  res.send('OK');
});

router.get('/api/test', function (req, res) {
  res.json({
    missatge: 'API funcionando correctamente',
    any: 2026,
    centre: 'IES Benigasló'
  });
});

module.exports = router;
