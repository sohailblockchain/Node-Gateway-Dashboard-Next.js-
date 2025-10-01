# Node Gateway Dashboard (Next.js)

A small, production-friendly UI + proxy for your nodes:

- Ethereum JSON-RPC (POST `/api/eth`)
- TRON Full node (REST proxy `/api/node/tron/wallet/...`)
- TRON Solidity node (REST proxy `/api/node/solidity/walletsolidity/...`)

## Quick start

```bash
# 1) install deps
npm install

# 2) copy env and edit
cp .env.example .env.local
# set ETH_RPC_URL, TRON_FULLNODE_URL, TRON_SOLIDITY_URL
# optionally set GATEWAY_BEARER_TOKEN

# 3) run
npm run dev
# open http://localhost:3000
```

## Production

```bash
npm run build
npm run start
```

Put Nginx in front for TLS and set `Authorization: Bearer <token>` from your platform if you enable gateway auth.
