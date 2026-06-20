# Sentinel Wallet AI

> **"Give your AI money to work with—without giving away control."**

Sentinel Wallet AI is a futuristic, production-grade autonomous finance platform designed for the **Sui Overflow 2026 Hackathon**. The application integrates daily personal money management, business bookkeeping, bill splits, and a blockchain-enforced policy builder for AI agent spending limits on the Sui Blockchain.

---

## 🎨 Design Theme & Aesthetics

Inspired by Stripe, Apple, and high-end crypto applications:
- **Base Palette**: Matte Black (`#0B0B0B`), Neon Green (`#00FF88`), and Secondary Dark Grey (`#181818`).
- **Styling**: Glassmorphism controls, soft glowing shadows, custom webkit scrollbars, and micro-animations.
- **Responsiveness**: Complete mobile drawer view alongside desktop layout navigation panels.

---

## 🚀 Core Features & Modules

### 1. Unified Landing Page
- Glowing particle nodes grid backdrop.
- Interactive **Product Preview Section** providing inline micro-simulations for all modules before login.
- Collapsible detailed FAQs and contact mail links.

### 2. Real Authentication System
- Integrated with **Firebase Authentication v10+ SDK**.
- Supports **Google Google Sign-In** and **Phone OTP verification** (via invisible ReCAPTCHA verifiers).
- **Graceful Sandbox Fallback**: If Firebase configuration environment variables are absent, the application alerts the user and runs an interactive sandbox auth session allowing access via any inputs or OTP `123456`.

### 3. Module 1: Personal Wallet
- Track expenses, budgets, savings goals, and visual category metrics.
- Multi-chart breakdown utilizing **Recharts** (Pie charts, Monthly spends line charts).

### 4. Module 2: Bank Synchronization
- Simulated linking handshake overlays.
- Add and monitor balances for SBI, HDFC, ICICI, Canara, and Axis bank cards in **Demo Bank Sync Mode**.

### 5. Module 3: Business Board
- Cash flow metrics: Revenue, Expenses, Net Profit margins, and cash reserves.
- Invoice tracking dashboard with creator forms.
- Functional data export buttons: **Download CSV** sheet data and **Print PDF Report**.

### 6. Module 4: ShareCost splits
- Create groups (e.g. Travel, Roommates, Teams).
- Peer debt solver matrix showing who owes whom with one-click **Settle Debt** payment simulators.

### 7. Module 5: AI Agent Wallet (Hackathon Core)
- **Policy Wizard**: Granular sliders to configure USDC spending limits, protocol limits (DeepBook, Cetus, Turbos), and risk profile indices.
- **PTB Visualizer flowchart**: Animates verification runs (Policy Check ➔ Scan Market ➔ Calculate Risk ➔ Sign PTB transaction blocks ➔ Sync Ledger logs).
- **Self-Enforced Ceiling**: Simulations test normal success purchases vs. budget violations (automatic trade rejections).
- **Owner Revocation**: Instant pause/revoke toggles that block subsequent operations.
- **Live sui ticker**: Mock updates simulating live liquidity spreads, volume, and volatility metrics.

---

## ⚙️ Environment Configuration

To link your real **Firebase Authentication** project, create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

*Note: If these variables are not set, the platform runs in high-fidelity sandbox mode automatically.*

---

## 🛠️ Getting Started

First, install dependencies:

```bash
npm install
```

Next, boot up the local next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser to explore the dashboard.

---

## 📦 Tech Stack

- **Frontend Framework**: Next.js 16 (App Router)
- **Programming Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS Keyframes
- **Charts**: Recharts
- **Confetti**: Canvas Confetti
- **Authentication**: Firebase Auth (Real Google Sign-In & OTP verification)
