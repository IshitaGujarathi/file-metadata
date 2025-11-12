var express = require('express');
var cors = require('cors');
require('dotenv').config();
var multer = require('multer'); // For handling file uploads

var app = express();

// Middleware
app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

// Serve HTML
app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Multer setup for single file upload
// 'upfile' is the name of the input field in the form
var upload = multer().single('upfile');

// POST endpoint to handle file upload and return metadata
app.post('/api/fileanalyse', upload, function (req, res) {
  if (!req.file) {
    return res.json({ error: 'No file uploaded' });
  }

  const { originalname: name, mimetype: type, size } = req.file;

  res.json({
    name,
    type,
    size
  });
});

// Listen on port
const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port);
});
