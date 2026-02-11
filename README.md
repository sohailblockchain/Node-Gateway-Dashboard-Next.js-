# Node Gateway Dashboard (Next.js)

Production-grade multi-chain gateway dashboard and secure RPC proxy for blockchain node infrastructure.

This system provides a unified monitoring interface and controlled API gateway for Ethereum and TRON nodes, enabling secure access, observability, and infrastructure abstraction.

---

## 🎯 Overview

The Node Gateway Dashboard serves two primary roles:


### 1️⃣ Monitoring Interface
   - Visualizes node status and connectivity  
   - Displays RPC health and responsiveness  
   - Provides operational visibility into blockchain infrastructure  

### 2️⃣ Secure Proxy Layer
   - Abstracts direct node access  
   - Routes JSON-RPC and REST calls through controlled API endpoints  
   - Supports optional bearer token authentication  
   - Prevents exposure of raw node URLs  

Designed for environments where node access must be controlled, monitored, and centralized.

---

## 🔗 Supported Networks

### Ethereum

JSON-RPC proxy endpoint:

POST /api/eth

---

### TRON Full Node

REST proxy endpoint:

/api/node/tron/wallet/...

---

### TRON Solidity Node

REST proxy endpoint:

/api/node/solidity/walletsolidity/...

---

🧠 Architecture

Client (Browser)  
        ↓  
Next.js UI  
        ↓  
API Route Gateway (Proxy Layer)  
        ↓  
Ethereum / TRON Nodes  

### Gateway Layer

- Controlled abstraction over raw node endpoints  
- Optional bearer token enforcement  
- Centralized request validation  

### Proxy Layer

- Forwards JSON-RPC and REST requests  
- Handles request normalization  
- Centralized error handling  
- Environment-driven routing  

### UI Layer

- Built with Next.js  
- Displays node connectivity and status  
- Designed for infrastructure dashboards  

---

🏗️ Tech Stack

- Next.js  
- TypeScript  
- Node.js API Routes  
- JSON-RPC Proxying  
- REST Forwarding  

---

🚀 Quick Start

### 1. Install Dependencies
npm install

### 2. Configure Environment
cp .env.example .env.local

Set the following variables:

ETH_RPC_URL=https://your-ethereum-node

TRON_FULLNODE_URL=https://your-tron-fullnode

TRON_SOLIDITY_URL=https://your-tron-solidity-node

GATEWAY_BEARER_TOKEN=optional_secure_token

### 3. Run Development Server
npm run dev

Open:
http://localhost:3000

---

🚀 Production Deployment
npm run build
npm run start


Recommended production setup:

- Place Nginx in front for TLS termination  
- Enforce HTTPS-only access  
- Use bearer token authentication:  

Authorization: Bearer <token>

- Restrict internal node endpoints from public exposure  

---

🔒 Security Considerations

- Optional bearer token authentication  
- Prevents direct exposure of infrastructure RPC endpoints  
- Environment-based configuration  
- Centralized request validation  
- Suitable for internal infrastructure environments  

---

📈 Infrastructure Use Cases

- Multi-chain node gateway abstraction  
- Internal RPC proxy for dApps  
- Secure backend-to-node communication  
- Infrastructure observability layer  
- Centralized node management interface  

---

⚙️ Design Principles

- Minimal exposure of raw node infrastructure  
- Clear separation between UI and proxy logic  
- Environment-driven configuration  
- Production-ready build optimization via Next.js  
- Infrastructure-first design approach  

---

👨‍💻 Author

Sohail Ahmed  
Senior Blockchain Engineer | Infrastructure | DeFi Systems










