import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const target = process.env.ETH_RPC_URL;
  if (!target) {
    return new Response(JSON.stringify({ error: "ETH_RPC_URL not set" }), {
      status: 500,
      headers: { "content-type": "application/json" }
    });
  }

  const incomingAuth = req.headers.get("authorization");
  const needBearer = (process.env.GATEWAY_BEARER_TOKEN || "").trim();
  if (needBearer && incomingAuth !== `Bearer ${needBearer}`) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }

  const body = await req.text();
  const res = await fetch(target, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  });

  const buf = Buffer.from(await res.arrayBuffer());
  const ct = res.headers.get("content-type") || "application/json";
  return new Response(buf, { status: res.status, headers: { "content-type": ct } });
}
