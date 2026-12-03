export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/market') {
      const targetApiUrl = 'https://market.csgo.com/api/v2/prices/USD.json';
      try {
        const apiResponse = await fetch(targetApiUrl);
        const newResponse = new Response(apiResponse.body, apiResponse);
        newResponse.headers.set('Access-Control-Allow-Origin', '*');
        return newResponse;
      } catch (error) {
        return new Response(`Ошибка прокси: ${error.message}`, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};