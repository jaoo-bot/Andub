// Recebe o feedback do questionario. Por padrao so registra nos logs do host.
// Para guardar de verdade, troque o console.log por gravacao em banco/planilha/e-mail.

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });

export default {
  async fetch(request) {
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    let b;
    try { b = await request.json(); } catch { return json({ error: "bad_json" }, 400); }
    const rating = Number(b.r);
    if (!(rating >= 1 && rating <= 5)) return json({ error: "bad_rating" }, 400);
    const entry = {
      type: "feedback",
      rating,
      comment: String(b.c || "").slice(0, 1000),
      lang: Number(b.l) || 0,
      kind: ["f", "s", "b"].includes(b.k) ? b.k : "f",
      pick: String(b.f || "").slice(0, 200),
      at: new Date().toISOString(),
    };
    console.log(JSON.stringify(entry));
    return json({ ok: true });
  },
};
