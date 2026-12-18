const handlers = require('../lib/handlers');

module.exports = async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');

  if (url.searchParams.get('__fn') === 'notifications') {
    url.searchParams.delete('__fn');
    const qs = url.searchParams.toString();
    req.url = `/api/notifications${qs ? `?${qs}` : ''}`;
    try {
      if (req.query && '__fn' in req.query) delete req.query.__fn;
    } catch {}
    return handlers.notifications(req, res);
  }

  return handlers.dashboard(req, res);
};