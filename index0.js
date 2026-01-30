import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World! This is my first Express App.');
});

app.get('/about', (req, res) => {
  res.send('This is the about page of my first Express App.');
});

app.get('/contact', (req, res) => {
  res.send('This is the contact page of my first Express App.');
});

app.post('/login', (req, res) => {
  res.send('This is the login page of my first Express App.');
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
