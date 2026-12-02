import serverless from 'serverless-http';

process.env.EDUSYNC_FUNCTION = '1';
process.env.EDUSYNC_DATA_DIR ||= '/tmp/edusync-data';
process.env.EDUSYNC_UPLOAD_DIR ||= '/tmp/edusync-uploads';
let expressHandler;

export async function handler(event, context) {
  if (!expressHandler) {
    const { app } = await import('../../server/index.js');
    expressHandler = serverless(app);
  }
  const prefix = '/.netlify/functions/api';
  const suffix = event.path.startsWith(prefix) ? event.path.slice(prefix.length) : event.path;
  event.path = suffix.startsWith('/uploads/') || suffix === '/api' || suffix.startsWith('/api/')
    ? suffix
    : `/api${suffix || '/'}`;
  return expressHandler(event, context);
}
