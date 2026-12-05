const mongo = require('mongoose');

const mongoUrl = process.env.MONGO_URL;

const connectToMongo = async () => {
  try {
    if (!mongoUrl) {
      throw new Error('MONGO_URL is not configured');
    }

    const authority = mongoUrl.match(/^mongodb(?:\+srv)?:\/\/([^/?#]+)/i)?.[1];
    if (authority && authority.split('@').length > 2) {
      throw new Error(
        'MONGO_URL contains an unescaped @ in its credentials; encode it as %40'
      );
    }

    await mongo.connect(mongoUrl, {
      dbName: 'rooffit',
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
    throw error;
  }
};

module.exports = connectToMongo;
