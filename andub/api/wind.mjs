// Vento atual em Paraty (RJ) via Open-Meteo. Resposta em cache por 10 min no host.
const LAT = -23.2178, LON = -44.7131;
const DIRS = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];

export default {
  async fetch() {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
        `&current=wind_speed_10m,wind_direction_10m&wind_speed_unit=kmh`;
      const r = await fetch(url);
      if (!r.ok) throw new Error("upstream");
      const c = (await r.json()).current;
      const body = {
        speed: Math.round(c.wind_speed_10m),
        dir: DIRS[Math.round(c.wind_direction_10m / 22.5) % 16],
        time: c.time,
      };
      return new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json", "cache-control": "public, s-maxage=600, stale-while-revalidate=1200" },
      });
    } catch {
      return new Response(JSON.stringify({ error: "upstream" }), { status: 502, headers: { "content-type": "application/json" } });
    }
  },
};
