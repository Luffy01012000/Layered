import mongoose from 'mongoose';
import config from './index.js';

class DatabaseConfig {
  static async connect() {
    try {
      const mongoURI = config.DATABASE_URL;
      // console.log(mongoURI);
      if (!mongoURI) {
        throw new Error('Please provide a valid MongoDB URI in the configuration');
      }

      const options = {
        maxPoolSize: 10, // Maintain up to 10 socket connections
        serverSelectionTimeoutMS: 5000, // Wait up to 5 seconds for server selection
        socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
        // useNewUrlParser: true,
        // useUnifiedTopology: true,
      };
      await mongoose.connect(mongoURI, options);
      console.log('Database connected successfully');
    } catch (error) {
      console.error('Database connection error', error);
      process.exit(1);
    }
  }

  static async disconnect() {
    try {
      await mongoose.disconnect();
      console.log('Database disconnected successfully');
    } catch (error) {
      console.error('Database disconnection error', error);
      process.exit(1);
    }
  }
}

export default DatabaseConfig;

// class DatabaseConfig {
//     constructor() {
//         this.connect();
//     }

//     connect() {
//         mongoose.connect(config.DATABASE_URL, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//     }
// }

// export default new DatabaseConfig();
// const connectDB = async () => {
//     try {
//         await mongoose.connect(config.DATABASE_URL, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log("Database connected successfully");
//     } catch (error) {
//         console.error("Database connection error", error);
//         process.exit(1);
//     }
// };

// export default connectDB;
