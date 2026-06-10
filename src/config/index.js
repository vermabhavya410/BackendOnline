import dotenv from 'dotenv';

export function loadEnv() {
  return dotenv.config();
}

loadEnv();

export const serverConfig = {
  port: process.env.PORT || 3000,
  mongodbUri: process.env.MONGODB_URI,
  dbName: process.env.DB_NAME
}