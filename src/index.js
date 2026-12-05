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

const startServer = async () => {
  try {
    await connectToMongo();
    app.listen(port, () => {
      console.log(`Server is running at ${port}`);
    });
  } catch {
    console.error('Server startup failed because MongoDB could not be connected.');
    process.exitCode = 1;
  }
};

startServer();