# 🧬 ShelbyGenome - Decentralized Personal Bio-Vault

ShelbyGenome is a decentralized personal vault designed to store and manage massive genomic data files (Whole Genome Sequencing - WGS). By leveraging the **Shelby Protocol**'s high-performance blob storage and the **Aptos** blockchain's secure execution layer, ShelbyGenome empowers users to maintain **100% ownership** of their most sensitive biological data while allowing for secure, timed, and granular sharing with medical researchers and AI diagnostic tools.

---

### 🚨 The Problem
Genomic data is the ultimate personal identifier, yet it is currently trapped in centralized silos (e.g., 23andMe, Google Cloud, private clinic servers) that users have no control over.
*   **Massive Sizes**: Genome files exceed 100GB, making traditional decentralized storage too slow or expensive.
*   **Privacy Violations**: Centralized entities can share, sell, or leak genetic data, exposing a biological identity forever.
*   **No Granular Control**: You cannot grant a doctor partial/temporary access to fragments of your DNA without exposing the entire record.

### 💡 The Solution (ShelbyGenome)
ShelbyGenome distributes encrypted genomic data across Shelby's high-bandwidth decentralized network. Access privileges are strictly enforced on-chain via **Aptos Smart Contracts** using **Timed Access Control (TAC)**.

**How it works (The Tri-Layer Workflow):**
1.  **User**: Encrypts and encodes the massive genomic blob before upload.
2.  **Aptos Layer**: Records ownership, blob metadata, and governs access intervals (e.g., granting a 48h viewing window to a researcher).
3.  **Shelby Layer**: Distributes the data via high-speed Remote Procedure Call (RPC) nodes optimized for read-heavy scientific AI workloads at 10 Gbps+.

---

## 🛠 Features

*   **🔒 Privacy-Preserving Storage**: Client-side cryptography ensures only the owner holds the private keys.
*   **⏱️ Timed Access Control**: Self-expiring smart contract logic allows timed access to segmented chunks.
*   **🚀 High-Speed AI Inference**: Shelby’s low-latency, private-fiber-backed RPC nodes avoid traditional decentralized network delays.
*   **📜 Immutable Audit Trail**: The Aptos ledger securely timestamps every request and authorization payload.

---

## 🚀 Getting Started

To run the ShelbyGenome client dApp locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Configuration Variables
In `/src/lib/shelby.ts`, ensure that you supply your Aptos/Shelby configuration.
```typescript
const API_KEY = "YOUR_API_KEY_HERE";
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Smart Contract (Move) Deployment
The repository includes a scaffolding for the Smart Contract Access Control logic under `/move`.
```bash
cd move
aptos move compile
```

---

## 💻 Tech Stack
*   **Frontend**: React (Vite), TypeScript, Tailwind CSS, Framer Motion
*   **Blockchain Integration**: Aptos Wallet Selector, Aptos TS SDK (`@aptos-labs/ts-sdk`)
*   **Blob Storage SDK**: Shelby Protocol SDK (`@shelby-protocol/sdk`)

## ⚖️ License
Built on Shelby Protocol × Aptos.
