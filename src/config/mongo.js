const mongo = require('mongoose');

const mongoUrl = process.env.MONGO_URL;

const connectToMongo = async () => {
  try {
    await mongo.connect(mongoUrl, {
       dbName : "rooffit",
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
    throw error;
  }
};

module.exports = connectToMongo;

