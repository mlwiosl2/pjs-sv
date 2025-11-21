// server.js
const { PeerServer } = require('peer');

const port = process.env.PORT || 3000;

const server = PeerServer({
  port: port,
  path: '/',
  debug: true,
  allow_discovery: true // allows peers to discover each other
});

console.log(`PeerJS server running on port ${port}`);

