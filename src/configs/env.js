import 'dotenv/config';

const env = {
  port: Number(process.env.PORT) || 3000,
  databaseurl: process.env.DATABASE_URL,
  jwtsecret: process.env.JWT_SECRET,
  jwtexpiresin: process.env.JWT_EXPIRES_IN,
};

export default env;
