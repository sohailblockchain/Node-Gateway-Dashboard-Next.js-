// "use client";

// import { useEffect, useMemo, useState } from "react";

// type TronNowBlock = {
//   blockID: string;
//   block_header: { raw_data: { number: number; timestamp: number } };
// };

// async function fetchJSON<T>(url: string, opts: RequestInit = {}): Promise<T> {
//   const headers: Record<string, string> = { ...(opts.headers as any || {}) };
//   // If you set GATEWAY_BEARER_TOKEN, uncomment and put same token for local testing:
//   // headers["Authorization"] = "Bearer change-me-if-you-want-auth";
//   const res = await fetch(url, { ...opts, headers });
//   if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
//   return res.json();
// }

// export default function Home() {
//   const [ethBlock, setEthBlock] = useState<string>("-");
//   const [tronFull, setTronFull] = useState<number | null>(null);
//   const [tronSol, setTronSol] = useState<number | null>(null);
//   const [tip, setTip] = useState<number | null>(null);
//   const [ethAddress, setEthAddress] = useState("");
//   const [ethBalance, setEthBalance] = useState<string>("-");
//   const [ethRawTx, setEthRawTx] = useState("");
//   const [tronHex, setTronHex] = useState("");

//   const progress = useMemo(() => {
//     if (!tip || !tronFull) return "-";
//     const pct = Math.max(0, Math.min(100, (tronFull / tip) * 100));
//     return `${pct.toFixed(2)}%`;
//   }, [tip, tronFull]);

//   useEffect(() => {
//     const poll = async () => {
//       try {
//         const eth = await fetchJSON<{ result: string }>("/api/eth", {
//           method: "POST",
//           body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_blockNumber", params: [] }),
//         });
//         setEthBlock(parseInt(eth.result, 16).toString());
//       } catch (e) {
//         setEthBlock("error");
//       }

//       try {
//         const f = await fetchJSON<TronNowBlock>("/api/node/tron/wallet/getnowblock");
//         setTronFull(f.block_header.raw_data.number);
//       } catch {
//         setTronFull(null);
//       }

//       try {
//         const s = await fetchJSON<TronNowBlock>("/api/node/solidity/walletsolidity/getnowblock");
//         setTronSol(s.block_header.raw_data.number);
//       } catch {
//         setTronSol(null);
//       }

//       try {
//         const t = await fetchJSON<TronNowBlock>("https://api.trongrid.io/wallet/getnowblock");
//         setTip(t.block_header.raw_data.number);
//       } catch {
//         setTip(null);
//       }
//     };

//     poll();
//     const id = setInterval(poll, 10_000);
//     return () => clearInterval(id);
//   }, []);

//   const queryEthBalance = async () => {
//     setEthBalance("…");
//     try {
//       const out = await fetchJSON<{ result: string }>("/api/eth", {
//         method: "POST",
//         body: JSON.stringify({
//           jsonrpc: "2.0", id: 1, method: "eth_getBalance", params: [ethAddress, "latest"],
//         }),
//       });
//       const wei = BigInt(out.result);
//       setEthBalance(`${wei} wei`);
//     } catch (e: any) {
//       setEthBalance(`error: ${e.message || e}`);
//     }
//   };

//   const sendEthRaw = async () => {
//     try {
//       const out = await fetchJSON<{ result: string }>("/api/eth", {
//         method: "POST",
//         body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_sendRawTransaction", params: [ethRawTx] }),
//       });
//       alert(`ETH tx sent: ${out.result}`);
//     } catch (e: any) {
//       alert(`ETH send error: ${e.message || e}`);
//     }
//   };

//   const sendTronHex = async () => {
//     try {
//       const out = await fetchJSON<{ result?: boolean; code?: string; txid?: string }>(
//         "/api/node/tron/wallet/broadcasthex",
//         { method: "POST", body: JSON.stringify({ transaction: tronHex }) }
//       );
//       alert(`TRON broadcast: ${JSON.stringify(out)}`);
//     } catch (e: any) {
//       alert(`TRON send error: ${e.message || e}`);
//     }
//   };

//   return (
//     <main className="min-h-screen p-6">
//       <h1 className="text-2xl font-semibold mb-6">Node Gateway Dashboard</h1>

//       <div className="grid gap-6 lg:grid-cols-3">
//         <section className="rounded-2xl border border-gray-800 p-5 shadow">
//           <h2 className="text-lg font-medium mb-4">Ethereum</h2>
//           <div className="space-y-2 text-sm">
//             <div className="flex justify-between"><span>Block:</span><span>{ethBlock}</span></div>
//           </div>

//           <div className="mt-5 space-y-3">
//             <div>
//               <label className="block text-xs text-gray-400 mb-1">Address</label>
//               <input
//                 value={ethAddress}
//                 onChange={(e) => setEthAddress(e.target.value)}
//                 placeholder="0x..."
//                 className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-600"
//               />
//               <button
//                 onClick={queryEthBalance}
//                 className="mt-2 rounded-lg px-3 py-2 bg-white/10 hover:bg-white/20 transition text-sm"
//               >
//                 Get Balance
//               </button>
//               <div className="text-xs text-gray-400 mt-2">Balance: {ethBalance}</div>
//             </div>

//             <div>
//               <label className="block text-xs text-gray-400 mb-1">Raw Tx (hex)</label>
//               <textarea
//                 value={ethRawTx}
//                 onChange={(e) => setEthRawTx(e.target.value)}
//                 placeholder="0x02f8..."
//                 rows={3}
//                 className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-600"
//               />
//               <button
//                 onClick={sendEthRaw}
//                 className="mt-2 rounded-lg px-3 py-2 bg-white/10 hover:bg-white/20 transition text-sm"
//               >
//                 Send Raw Tx
//               </button>
//             </div>
//           </div>
//         </section>

//         <section className="rounded-2xl border border-gray-800 p-5 shadow">
//           <h2 className="text-lg font-medium mb-2">TRON Full Node</h2>
//           <div className="space-y-2 text-sm">
//             <div className="flex justify-between"><span>Height:</span><span>{tronFull ?? "-"}</span></div>
//             <div className="flex justify-between"><span>Public Tip (TronGrid):</span><span>{tip ?? "-"}</span></div>
//             <div className="flex justify-between"><span>Progress:</span><span>{progress}</span></div>
//           </div>

//           <div className="mt-5">
//             <label className="block text-xs text-gray-400 mb-1">Broadcast Hex (signed tx)</label>
//             <textarea
//               value={tronHex}
//               onChange={(e) => setTronHex(e.target.value)}
//               placeholder="signed tx hex..."
//               rows={3}
//               className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-600"
//             />
//             <button
//               onClick={sendTronHex}
//               className="mt-2 rounded-lg px-3 py-2 bg-white/10 hover:bg-white/20 transition text-sm"
//             >
//               Broadcast
//             </button>
//           </div>
//         </section>

//         <section className="rounded-2xl border border-gray-800 p-5 shadow">
//           <h2 className="text-lg font-medium mb-2">TRON Solidity Node</h2>
//           <div className="space-y-2 text-sm">
//             <div className="flex justify-between"><span>Height:</span><span>{tronSol ?? "-"}</span></div>
//             <div className="text-xs text-gray-400">
//               Solidity node lags slightly behind; once full node nears tip, both should converge.
//             </div>
//           </div>

//           <div className="mt-5 text-xs text-gray-400">
//             <p>Proxy endpoints:</p>
//             <ul className="list-disc pl-5 mt-2 space-y-1">
//               <li><code>/api/node/tron/wallet/…</code> → full node</li>
//               <li><code>/api/node/solidity/walletsolidity/…</code> → solidity node</li>
//               <li><code>/api/eth</code> → Ethereum JSON-RPC</li>
//             </ul>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";

/** ---------- helpers ---------- **/
const $json = (x: any) => {
  try {
    return JSON.stringify(typeof x === "string" ? JSON.parse(x) : x, null, 2);
  } catch {
    return String(x);
  }
};
const now = () =>
  new Date().toISOString().replace("T", " ").replace("Z", " UTC");

type TronBlock = { block_header?: { raw_data?: { number?: number } } };

export default function Page() {
  /** ENV + bases saved in localStorage (like your HTML) */
  const [env, setEnv] = useState<"staging" | "prod" | "local">("staging");
  const [ethBase, setEthBase] = useState<string>("(proxy) /api/eth");
  const [tronBase, setTronBase] = useState<string>("/api/node/tron");
  const [solBase, setSolBase] = useState<string>("/api/node/solidity");
  const [appStatus, setAppStatus] = useState("Ready");

  /** tabs, method/params, outputs */
  const [tab, setTab] = useState<"eth" | "tron" | "sol">("eth");
  const [method, setMethod] = useState<string>("eth_blockNumber");
  const [custom, setCustom] = useState(false);
  const [params, setParams] = useState<string>(
    '["0x0000000000000000000000000000000000000000","latest"]'
  );
  const [response, setResponse] = useState("–");
  const [lastReq, setLastReq] = useState("–");
  const [curl, setCurl] = useState("–");

  /** left panel health */
  const [tronHeight, setTronHeight] = useState<string>("(syncing)");
  const [tronLag, setTronLag] = useState<string>("—");
  const [solHeight, setSolHeight] = useState<string>("(syncing)");
  const [solLag, setSolLag] = useState<string>("—");
  const syncBar = useRef<HTMLDivElement>(null);

  /** auth header (optional) */
  const [ethAuth, setEthAuth] = useState<string>("");

  /** load/save localStorage like your static version */
  useEffect(() => {
    const saved = localStorage.getItem("nodeEnvCfg");
    if (saved) {
      try {
        const j = JSON.parse(saved);
        setEnv(j.env || "staging");
        setEthBase(j.base?.[j.env]?.eth || "(proxy) /api/eth");
        setTronBase(j.base?.[j.env]?.tron || "/api/node/tron");
        setSolBase(j.base?.[j.env]?.sol || "/api/node/solidity");
      } catch {}
    } else {
      // seed defaults
      localStorage.setItem(
        "nodeEnvCfg",
        JSON.stringify({
          env: "staging",
          base: {
            staging: { eth: "(proxy) /api/eth", tron: "/api/node/tron", sol: "/api/node/solidity" },
            prod: { eth: "", tron: "", sol: "" },
            local: { eth: "(proxy) /api/eth", tron: "/api/node/tron", sol: "/api/node/solidity" },
          },
        })
      );
    }
  }, []);

  const saveEnv = () => {
    const obj = {
      env,
      base: {
        staging: { eth: ethBase, tron: tronBase, sol: solBase },
        prod: { eth: ethBase, tron: tronBase, sol: solBase },
        local: { eth: ethBase, tron: tronBase, sol: solBase },
      },
    };
    localStorage.setItem("nodeEnvCfg", JSON.stringify(obj));
    setAppStatus("Saved");
    setTimeout(() => setAppStatus("Ready"), 900);
  };

  /** poll TRON heights + lag like your HTML */
  useEffect(() => {
    let t: any;

    const poll = async () => {
      try {
        // local heights (through our proxy bases by default)
        const f = await fetch(
          tronBase.replace(/\/$/, "") + "/wallet/getnowblock"
        )
          .then((r) => r.json())
          .catch(() => ({} as TronBlock));
        const s = await fetch(
          solBase.replace(/\/$/, "") + "/walletsolidity/getnowblock"
        )
          .then((r) => r.json())
          .catch(() => ({} as TronBlock));

        const lf = f?.block_header?.raw_data?.number ?? null;
        const ls = s?.block_header?.raw_data?.number ?? null;

        if (lf) setTronHeight(lf.toLocaleString());
        if (ls) setSolHeight(ls.toLocaleString());

        // public tip
        const tip = await fetch(
          "https://api.trongrid.io/wallet/getnowblock"
        ).then((r) => r.json());
        const tipNum = tip?.block_header?.raw_data?.number ?? null;

        if (tipNum && lf) {
          setTronLag((tipNum - lf).toLocaleString());
          const pct = Math.max(0, Math.min(100, (lf / tipNum) * 100));
          if (syncBar.current) syncBar.current.style.width = pct.toFixed(2) + "%";
        }
        if (tipNum && ls) setSolLag((tipNum - ls).toLocaleString());
      } catch {
        /* ignore */
      }
    };

    poll();
    t = setInterval(poll, 8000);
    return () => clearInterval(t);
  }, [tronBase, solBase]);

  /** send button logic */
  const send = async () => {
    setResponse("…");
    const headers: Record<string, string> = {};
    if (ethAuth.trim()) {
      const [k, ...rest] = ethAuth.split(":");
      if (k && rest.length) headers[k.trim()] = rest.join(":").trim();
    }

    let url = "";
    let init: RequestInit = { method: "POST", headers: { "Content-Type": "application/json", ...headers } };

    // params
    let parsed: any[] = [];
    try {
      parsed = JSON.parse(params || "[]");
      if (!Array.isArray(parsed)) throw new Error("Params must be an array");
    } catch {
      setResponse("Params must be a valid JSON array.");
      return;
    }

    // Build request per tab
    if (tab === "eth") {
      url = "/api/eth"; // fixed proxy
      init.body = JSON.stringify({ jsonrpc: "2.0", id: 1, method, params: parsed });
    } else {
      const base = tab === "tron" ? tronBase : solBase;
      // If method contains a slash, treat as REST path (/wallet/… or /walletsolidity/…)
      if (method.includes("/")) {
        url = base.replace(/\/$/, "") + "/" + method.replace(/^\//, "");
        if (parsed.length) {
          init.body = JSON.stringify(parsed[0] || {});
        } else {
          init = { method: "GET", headers }; // GET when no body
        }
      } else {
        url = base.replace(/\/$/, "");
        init.body = JSON.stringify({ method, params: parsed });
      }
    }

    // cURL preview
    const parts = ["curl -sS", JSON.stringify(url)];
    if (init.method && init.method !== "GET") parts.push("-X " + init.method);
    const h = (init.headers || {}) as Record<string, string>;
    Object.entries(h).forEach(([k, v]) => parts.push("-H " + JSON.stringify(`${k}: ${v}`)));
    if (init.body) parts.push("--data " + JSON.stringify(init.body));
    setLastReq(`${now()}\nURL: ${url}\n${init.body ? "Body: " + init.body : "(no body)"}`);
    setCurl(parts.join(" "));

    try {
      const res = await fetch(url, init);
      const txt = await res.text();
      setResponse($json(txt));
    } catch (e: any) {
      setResponse(`Fetch error: ${e?.message || e}`);
    }
  };

  /** UI (ported from your HTML + CSS) */
  return (
    <div className="container">
      <style jsx global>{`
        :root {
          --bg: #0b0f14;
          --panel: #0f151c;
          --panel-2: #0c1117;
          --muted: #8ea0b3;
          --text: #e6eef6;
          --brand: #1fb6ff;
          --brand-2: #22d3ee;
          --ok: #22c55e;
          --warn: #f59e0b;
          --danger: #ef4444;
          --card: #0e141b;
          --stroke: #1a2633;
          --shadow: 0 10px 30px rgba(3, 10, 18, 0.5);
          --radius: 14px;
        }
        * { box-sizing: border-box; }
        html, body { height: 100%; }
        body { margin: 0; background: linear-gradient(180deg,#0a0f14 0%,#070b10 100%); color: var(--text); font-family: Inter,system-ui,Segoe UI,Roboto,Helvetica,Arial,sans-serif;}
        .container { max-width: 1400px; margin: 24px auto; padding: 0 20px; }
        header { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; }
        .brand { display: flex; align-items: center; gap: 14px; }
        .logo { width: 42px; height: 42px; border-radius: 10px; background: linear-gradient(135deg,#22d3ee 0%,#1fb6ff 40%,#6366f1 100%); box-shadow: 0 8px 20px rgba(34,211,238,.35); }
        h1 { font-weight: 800; letter-spacing: .2px; font-size: 20px; margin: 0; }
        .subtitle { font-size: 12.5px; color: var(--muted); }
        .badge { padding: 6px 10px; border-radius: 999px; background: rgba(34,211,238,.08); border: 1px solid rgba(34,211,238,.25); color: #a6effa; font-weight: 600; font-size: 12px; }
        .toolbar { margin-left: auto; display: flex; gap: 10px; }
        select, input, textarea { background: #0c1219; color: var(--text); border: 1px solid var(--stroke); border-radius: 10px; padding: 10px 12px; font: inherit; }
        select:hover, input:hover, textarea:hover { border-color: #294357; }
        .btn { border: 1px solid var(--stroke); background: linear-gradient(180deg,#101823,#0a0f14); padding: 10px 14px; border-radius: 12px; color: var(--text); font-weight: 600; cursor: pointer; box-shadow: var(--shadow); transition: .15s; }
        .btn:hover { transform: translateY(-1px); border-color: #2d4257; }
        .btn.primary { background: linear-gradient(180deg,#19a8ff,#0ea5e9); border-color: #0ea5e9; }
        .btn.ghost { background: transparent; }
        .grid { display: grid; grid-template-columns: 330px 1fr 360px; gap: 18px; }
        @media (max-width:1180px){ .grid { grid-template-columns: 1fr; } .right,.left { order: 2; } .center { order: 1; } }
        .panel { background: var(--panel); border: 1px solid var(--stroke); border-radius: var(--radius); box-shadow: var(--shadow); }
        .panel h3 { margin:0; padding:14px 16px; border-bottom:1px solid var(--stroke); font-size:13px; color:var(--muted); letter-spacing:.5px; text-transform: uppercase; }
        .panel .content { padding: 16px; }
        .node { background: var(--card); border: 1px solid var(--stroke); padding: 12px; border-radius: 12px; margin-bottom: 12px; }
        .node .row { display:flex; justify-content: space-between; gap: 10px; }
        .node .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 10px 0 8px; }
        .status { display: inline-flex; align-items: center; gap: 8px; font-weight: 600; }
        .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--ok); box-shadow: 0 0 0 3px rgba(34,197,94,.2); }
        .dot.sync { background: var(--warn); box-shadow: 0 0 0 3px rgba(245,158,11,.2); }
        .dot.down { background: var(--danger); box-shadow: 0 0 0 3px rgba(239,68,68,.2); }
        .muted { color: var(--muted); }
        .tiny { font-size: 12px; }
        .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }
        .bar { height: 8px; background:#0b1117; border: 1px solid var(--stroke); border-radius: 999px; overflow: hidden; }
        .bar > i { display: block; height: 100%; width: 0; background: linear-gradient(90deg,#22d3ee,#1fb6ff,#60a5fa); transition: width .6s; }
        .tabs { display: flex; gap: 8px; margin: 6px 0 14px; }
        .tab { padding: 8px 12px; border-radius: 999px; border: 1px solid var(--stroke); background: linear-gradient(180deg,#0f151c,#0c1219); cursor: pointer; color: var(--muted); font-weight: 600; }
        .tab.active { color: #c5f8ff; border-color: #1f3750; background: linear-gradient(180deg,#0f1f2c,#0c1219); }
        .row { display: flex; gap: 10px; align-items: center; }
        .row.wrap { flex-wrap: wrap; }
        .w-100 { width: 100%; }
        .pill { padding: 6px 8px; border: 1px dashed var(--stroke); border-radius: 8px; color: var(--muted); font-size: 12px; }
        .kbd { font-weight: 700; background:#0b1117; border:1px solid var(--stroke); padding:2px 6px; border-radius: 6px; }
        .code { background:#0a1016; border:1px solid var(--stroke); border-radius: 12px; padding: 12px; white-space: pre-wrap; max-height: 260px; overflow: auto; }
        footer { margin-top: 18px; color: var(--muted); font-size: 12.5px; display: flex; justify-content: space-between; align-items: center; }
        a { color: #7dd3fc; text-decoration: none; }
        .tag { padding: 6px 8px; border-radius: 8px; background:#0b1219; border: 1px solid var(--stroke); color: #a6b8cc; font-size: 12px; }
      `}</style>

      <header>
        <div className="brand">
          <div className="logo" aria-hidden="true" />
          <div>
            <h1>Arpatech • Node Control Panel</h1>
            <div className="subtitle">
              Sr. Full-Stack Blockchain Developer & Consultant — <strong>Sohail Ahmed</strong> ·{" "}
              <a href="https://www.arpatech.com/" target="_blank" rel="noopener">
                arpatech.com
              </a>
            </div>
          </div>
        </div>
        <div className="toolbar">
          <span className="badge">{appStatus}</span>
          <select value={env} onChange={(e) => setEnv(e.target.value as any)}>
            <option value="staging">staging</option>
            <option value="prod">production</option>
            <option value="local">local</option>
          </select>
          <button className="btn ghost" onClick={saveEnv}>
            Save
          </button>
        </div>
      </header>

      <div className="grid">
        {/* LEFT: NODES */}
        <aside className="left panel">
          <h3>Nodes</h3>
          <div className="content">
            <div className="node" data-node="eth">
              <div className="row">
                <div className="status">
                  <span className="dot down" />
                  Ethereum
                </div>
                <div className="tiny muted">
                  Lag: <span>—</span>
                </div>
              </div>
              <div className="meta">
                <div className="pill">
                  Height<br />
                  <strong>—</strong>
                </div>
                <div className="pill">
                  Peers<br />
                  <strong>—</strong>
                </div>
              </div>
              <label className="tiny muted">Base URL</label>
              <input
                className="w-100 mono"
                value={ethBase}
                onChange={(e) => setEthBase(e.target.value)}
                placeholder="(proxy) /api/eth"
              />
              <label className="tiny muted" style={{ marginTop: 8, display: "block" }}>
                Auth header (optional)
              </label>
              <input
                className="w-100 mono"
                value={ethAuth}
                onChange={(e) => setEthAuth(e.target.value)}
                placeholder="Authorization: Bearer <token>"
              />
            </div>

            <div className="node" data-node="tron">
              <div className="row">
                <div className="status">
                  <span className="dot sync" />
                  TRON • Full
                </div>
                <div className="tiny muted">
                  Lag: <span>{tronLag}</span>
                </div>
              </div>
              <div className="meta">
                <div className="pill">
                  Height<br />
                  <strong>{tronHeight}</strong>
                </div>
                <div className="pill">
                  Peers<br />
                  <strong>—</strong>
                </div>
              </div>
              <label className="tiny muted">Base URL</label>
              <input
                className="w-100 mono"
                value={tronBase}
                onChange={(e) => setTronBase(e.target.value)}
                placeholder="/api/node/tron"
              />
            </div>

            <div className="node" data-node="solidity">
              <div className="row">
                <div className="status">
                  <span className="dot sync" />
                  TRON • Solidity
                </div>
                <div className="tiny muted">
                  Lag: <span>{solLag}</span>
                </div>
              </div>
              <div className="meta">
                <div className="pill">
                  Height<br />
                  <strong>{solHeight}</strong>
                </div>
                <div className="pill">
                  Peers<br />
                  <strong>—</strong>
                </div>
              </div>
              <label className="tiny muted">Base URL</label>
              <input
                className="w-100 mono"
                value={solBase}
                onChange={(e) => setSolBase(e.target.value)}
                placeholder="/api/node/solidity"
              />
            </div>

            <div className="tiny muted" style={{ marginTop: 14 }}>
              Sync Progress
            </div>
            <div className="bar" title="TRON sync progress">
              <i ref={syncBar} style={{ width: "0%" }} />
            </div>
          </div>
        </aside>

        {/* CENTER: WORKBENCH */}
        <main className="center panel">
          <h3>API Workbench</h3>
          <div className="content">
            <div className="tabs">
              <button
                className={`tab ${tab === "eth" ? "active" : ""}`}
                onClick={() => {
                  setTab("eth");
                  setMethod("eth_blockNumber");
                  setCustom(false);
                }}
              >
                Ethereum JSON-RPC
              </button>
              <button
                className={`tab ${tab === "tron" ? "active" : ""}`}
                onClick={() => {
                  setTab("tron");
                  setMethod("wallet/getnowblock");
                  setCustom(false);
                }}
              >
                TRON Full API
              </button>
              <button
                className={`tab ${tab === "sol" ? "active" : ""}`}
                onClick={() => {
                  setTab("sol");
                  setMethod("walletsolidity/getnowblock");
                  setCustom(false);
                }}
              >
                TRON Solidity API
              </button>
            </div>

            <div className="row wrap" style={{ marginBottom: 10 }}>
              <div className="tag">Method</div>
              {!custom ? (
                <select
                  className="mono"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                >
                  <option value="eth_blockNumber">eth_blockNumber</option>
                  <option value="eth_getBalance">eth_getBalance</option>
                  <option value="wallet/getnowblock">TRON: wallet/getnowblock</option>
                  <option value="walletsolidity/getnowblock">
                    TRON Solidity: walletsolidity/getnowblock
                  </option>
                  <option value="__custom">Custom…</option>
                </select>
              ) : (
                <input
                  className="mono"
                  placeholder="Enter method or path (e.g., walletsolidity/gettransactionbyid)"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                />
              )}
              {!custom && (
                <button
                  className="btn ghost tiny"
                  onClick={() => {
                    setCustom(true);
                    setMethod("");
                  }}
                >
                  Custom
                </button>
              )}
              <div className="tag">Params (JSON array)</div>
              <input
                className="w-100 mono"
                value={params}
                onChange={(e) => setParams(e.target.value)}
              />
            </div>

            <div className="row" style={{ gap: 12, marginBottom: 10 }}>
              <button className="btn primary" onClick={send}>
                Send Request
              </button>
              <button
                className="btn"
                onClick={() => {
                  if (tab === "eth") setMethod("eth_blockNumber");
                  else if (tab === "tron") setMethod("wallet/getnowblock");
                  else setMethod("walletsolidity/getnowblock");
                  setParams("[]");
                  setCustom(false);
                  send();
                }}
              >
                Quick: Block Number
              </button>
              <button
                className="btn ghost"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(curl);
                    setAppStatus("cURL copied");
                    setTimeout(() => setAppStatus("Ready"), 900);
                  } catch {}
                }}
              >
                Copy as cURL
              </button>
            </div>

            <div className="tag" style={{ margin: "6px 0" }}>
              Response
            </div>
            <div className="code mono" aria-live="polite">
              {response}
            </div>
          </div>
        </main>

        {/* RIGHT: EXAMPLES + HISTORY */}
        <aside className="right panel">
          <h3>Examples & History</h3>
          <div className="content">
            <div className="node" style={{ marginBottom: 14 }}>
              <div className="tiny muted" style={{ marginBottom: 8 }}>
                Examples
              </div>
              <div className="row wrap">
                <button className="btn ghost tiny" onClick={() => { setTab("eth"); setMethod("eth_blockNumber"); setParams("[]"); setCustom(false); }}>
                  ETH → eth_blockNumber
                </button>
                <button className="btn ghost tiny" onClick={() => { setTab("eth"); setMethod("eth_getBalance"); setParams('["0x0000000000000000000000000000000000000000","latest"]'); setCustom(false); }}>
                  ETH → eth_getBalance
                </button>
                <button className="btn ghost tiny" onClick={() => { setTab("tron"); setMethod("wallet/getnowblock"); setParams("[]"); setCustom(false); }}>
                  TRON Full → wallet/getnowblock
                </button>
                <button className="btn ghost tiny" onClick={() => { setTab("sol"); setMethod("walletsolidity/getnowblock"); setParams("[]"); setCustom(false); }}>
                  TRON Solidity → walletsolidity/getnowblock
                </button>
              </div>
            </div>

            <div className="node">
              <div className="tiny muted" style={{ marginBottom: 6 }}>
                Last request
              </div>
              <div className="code mono">{lastReq}</div>
              <div className="tiny muted" style={{ margin: "10px 0 6px" }}>
                cURL
              </div>
              <div className="code mono">{curl}</div>
            </div>
          </div>
        </aside>
      </div>

      <footer>
        <div>
          © {new Date().getFullYear()} Arpatech. Built by Sohail Ahmed — Sr. Full-Stack Blockchain Developer & Consultant.
        </div>
        <div className="muted">
          Tip: <span className="kbd">Ctrl</span>/<span className="kbd">Cmd</span> + <span className="kbd">Enter</span> to send
        </div>
      </footer>
    </div>
  );
}
