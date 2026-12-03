// Cloudflare Worker entry: runs the Express API through Workers' Node HTTP server support.
// Static files (the Vite build in dist/) are served by the assets layer.
import { httpServerHandler } from 'cloudflare:node';
import app from '../server.js';

const PORT = 8080;
app.listen(PORT);
export default httpServerHandler({ port: PORT });
