import type { NextRequest } from "next/server";

function pickBase(chain: string): string {
  if (chain === "tron") return process.env.TRON_FULLNODE_URL || "";
  if (chain === "solidity") return process.env.TRON_SOLIDITY_URL || "";
  throw new Error("Unknown chain");
}

async function forward(req: NextRequest, base: string, path: string) {
  if (!base) {
    return new Response(JSON.stringify({ error: "Base URL not set for chain" }), {
      status: 500, headers: { "content-type": "application/json" }
    });
  }

  const url = new URL(req.url);
  const target = `${base.replace(/\/$/, "")}/${path}${url.search || ""}`;

  const incomingAuth = req.headers.get("authorization");
  const needBearer = (process.env.GATEWAY_BEARER_TOKEN || "").trim();
  if (needBearer && incomingAuth !== `Bearer ${needBearer}`) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401, headers: { "content-type": "application/json" },
    });
  }

  const body = req.method === "GET" ? undefined : await req.text();
  const res = await fetch(target, {
    method: req.method,
    headers: { "content-type": req.headers.get("content-type") || "application/json" },
    body: body as any,
  });

  const buf = Buffer.from(await res.arrayBuffer());
  const ct = res.headers.get("content-type") || "application/json";
  return new Response(buf, { status: res.status, headers: { "content-type": ct } });
}

export async function GET(
  req: NextRequest,
  ctx: { params: { chain: string; path?: string[] } }
) {
  const chain = ctx.params.chain;
  const path = (ctx.params.path || []).join("/");
  return forward(req, pickBase(chain), path);
}

export async function POST(
  req: NextRequest,
  ctx: { params: { chain: string; path?: string[] } }
) {
  const chain = ctx.params.chain;
  const path = (ctx.params.path || []).join("/");
  return forward(req, pickBase(chain), path);
}

export async function PUT(req: NextRequest, ctx: any) { return POST(req, ctx); }
export async function PATCH(req: NextRequest, ctx: any) { return POST(req, ctx); }
