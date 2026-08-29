import dotenv from 'dotenv';
// Load environment variables from .env file into process.env
dotenv.config();

export const PORT = Number(process.env.PORT || 3001);