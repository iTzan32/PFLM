var express = require('express');
var path = require('path');

var indexRouter = require('./routes/index');
var competicionesRouter = require('./routes/competicions');
var equiposRouter = require('./routes/equips');
var estadiosRouter = require('./routes/estadis');

var app = express();
var port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/api/competicions', competicionesRouter);
app.use('/api/equips', equiposRouter);
app.use('/api/estadis', estadiosRouter);

app.listen(port, function () {
  console.log('Servidor funcionando en http://localhost:' + port);
});
