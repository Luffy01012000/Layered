import app from './app.js';
import config from './config/index.js';
import DatabaseConfig from './config/database.js';

const startServer = async () => {
  try {
    await DatabaseConfig.connect();
    const server = app.listen(config.PORT, () => {
      console.log(`Server is running on port ${config.PORT}`);
    });
  } catch (error) {
    console.error('Server startup error', error);
    process.exit(1);
  }
};

startServer();

// const server = app.listen(config.PORT, () => {
//     console.log(`Server is running on port ${config.PORT}`);
// });

// export default server;
