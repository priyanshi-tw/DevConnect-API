import app from './app.js';
import { connectDB } from './config/database.js';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    await connectDB();
    console.log('Database connected successfully');

    app.listen(PORT, () => {
      console.log(`Server is successfully running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
}

startServer();
