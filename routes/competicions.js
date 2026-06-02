var express = require('express');
var db = require('../db');

var router = express.Router();

router.get('/', function (req, res) {
  db('COMPETICIO')
    .select('*')
    .then(function (competiciones) {
      res.json(competiciones);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.get('/:id', function (req, res) {
  db('COMPETICIO')
    .where('ID', req.params.id)
    .first()
    .then(function (competicion) {
      if (!competicion) {
        return res.status(404).json({ error: 'Competición no encontrada' });
      }

      res.json(competicion);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

module.exports = router;
