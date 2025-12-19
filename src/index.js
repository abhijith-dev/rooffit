require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectToMongo = require('./config/mongo');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// cors configuration
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use('/api', require('./routes'));

app.listen(port, async () => {
  console.log(`Server is running at ${port}`);
  await connectToMongo();
});