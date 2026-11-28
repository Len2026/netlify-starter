process.env._HANDLER = 'comment.handler';
const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({
  env: 'netlify',
  async postSave(comment) {
    // do what ever you want after save comment
  },
});

console.log('DEBUG think.env =', globalThis.think && globalThis.think.env);

const handler = serverless(http.createServer(app));

module.exports.handler = async (event, context) => {
  console.log('DEBUG event.path =', event.path);
  return handler(event, context);
};
