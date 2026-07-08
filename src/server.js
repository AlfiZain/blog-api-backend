import app from './app.js';
import env from './config/env.js';

app.listen(env.port, (error) => {
  if (error) {
    console.error(error);
  }

  console.log(`Server running on port: ${env.port}`);
});
