/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unsafe-call */
const { spawn } = require('child_process');
// Spawn the NestJS application
const nestApp = spawn('node', ['dist/app.js']); // Adjust the path to your main.js file
nestApp.stdout.on('data', async (data) => {
  const message = data.toString();
  console.log(`${message}`);
  if (message.includes('Nest application successfully started')) {
    console.log('This is custom Nest application successfully started');
  }
});
nestApp.stderr.on('data', (data) => {
  console.error(`stderr: ${data}`);
});
nestApp.on('close', (code) => {
  console.log(`NestJS application exited with code ${code}`);
});
