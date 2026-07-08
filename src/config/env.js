import 'dotenv/config';

const env = {
  port: Number(process.env.PORT) || 3000,
  databaseurl: process.env.DATABASE_URL,
};

export default env;
