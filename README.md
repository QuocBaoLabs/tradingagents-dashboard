<div align="center">

# 🦁 BẢO LION TRADER
### AI-Powered Multi-Agent Crypto Trading Dashboard

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)](https://python.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![LangGraph](https://img.shields.io/badge/LangGraph-0.4+-1C3C3C?logo=langchain&logoColor=white)](https://langchain-ai.github.io/langgraph/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **A real-time crypto trading dashboard powered by 11 specialized AI agents** — analysts debate live, signals fire automatically, and every decision is explained.

[🚀 Quick Start](#-quick-start) · [🖥️ Dashboard Features](#️-dashboard-features) · [🤖 Agent Roster](#-agent-roster) · [⚙️ Configuration](#️-configuration) · [🙏 Credits](#-credits)

</div>

---

## 🔍 Overview

**BẢO LION TRADER** is a full-stack crypto trading intelligence platform that combines a **multi-agent LLM backend** (built on [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)) with a **real-time React dashboard** that visualizes every step of the decision-making process.

Unlike black-box trading bots, this system shows you *exactly* which agents are thinking, debating, and deciding — in real time.

```
┌─────────────────────────────────────────────────────┐
│                 BẢO LION TRADER                      │
│                                                     │
│  📊 Analyst Team      🔬 Research Team               │
│  ├─ Fundamentals      ├─ Bull Researcher             │
│  ├─ Sentiment         └─ Bear Researcher             │
│  ├─ Technical                                        │
│  └─ News              ⚠️  Risk Management            │
│                       ├─ Aggressive Debater          │
│  🧠 LLM Engine        ├─ Conservative Debater        │
│  (10+ providers)      └─ Neutral Debater             │
│                                                     │
│              👔 Portfolio Manager                    │
│               └─► FINAL DECISION                    │
└─────────────────────────────────────────────────────┘
```

---

## ✨ Dashboard Features

| Feature | Description |
|---|---|
| 📈 **Live Price Chart** | Real-time candlestick/line chart for BTC, ETH, BNB, SOL, TON |
| 🤖 **Agent Roster** | 11 live AI agents with confidence scores and current thoughts |
| 💬 **Agent Debate Feed** | Watch bull vs bear researchers argue in real time |
| ⚡ **Decision Engine** | Final BUY / SELL / HOLD signal with full reasoning |
| 📉 **Technical Indicators** | RSI, MACD, Bollinger Bands (upper/mid/lower), EMA 20/50, ATR |
| 📊 **Volume Chart** | Rolling 30-bar volume histogram with live updates |
| 🏃 **Office Scene** | Animated agents walking across an office floor (Framer Motion) |
| 🔔 **Market Ticker** | Top crypto prices scrolling across the header |
| 🕐 **Live Clock** | Real-time clock + market open/close status |

---

## 🖥️ Screenshots

> _11 agents active — live debate, real-time BTC/USDT chart, animated office scene_

![BẢO LION TRADER Dashboard](dashboard/screenshots/dashboard-vi-crypto.png)

### What you're looking at (left → right)

| Panel | Contents |
|---|---|
| **Left** | Agent roster grouped by team — each card shows signal (BUY/SELL/HOLD), confidence %, and live status |
| **Center top** | BTC/USDT price chart with timeframe selector (1m · 5m · 15m · 1H · 1D) |
| **Center mid** | Volume histogram + Technical Indicators (RSI, MACD, Bollinger Bands) |
| **Center bottom** | Animated office scene — agents walk across the floor and display their live thoughts |
| **Right top** | Agent Debate Feed — Bull vs Bear researchers arguing in real time |
| **Right bottom** | Decision Engine — final signal breakdown by analyst with confidence bars |

### Stats Row
```
11 Agents Active │ 1,858 Analyses │ 73.3% Win Rate │ +34.9% PnL │ Sharpe 1.9 │ 8 Orders Today │ 67.9% Avg Confidence
```

---

## 🤖 Agent Roster

The dashboard runs **11 specialized AI agents** simultaneously:

### 📊 Analyst Team
| Agent | Icon | Focus |
|---|---|---|
| Fundamentals Analyst | 📊 | Market cap, on-chain data, hash rate, supply on exchanges |
| Sentiment Analyst | 💬 | Crypto Twitter, Fear & Greed Index, funding rate, open interest |
| Technical Analyst | 📈 | RSI, MACD, support/resistance, breakout confirmation |
| News Analyst | 📰 | Fed policy, SEC regulation, ETF flows, macro events |
| Social Media Analyst | 🌐 | Reddit sentiment, StockTwits, community chatter |

### 🔬 Research Team
| Agent | Icon | Stance |
|---|---|---|
| Bull Researcher | 🐂 | Argues the bullish case — presents upside thesis |
| Bear Researcher | 🐻 | Argues the bearish case — challenges assumptions |

### ⚠️ Risk Management
| Agent | Icon | Style |
|---|---|---|
| Aggressive Debater | 🔥 | Pushes for higher risk/reward positions |
| Conservative Debater | 🛡️ | Advocates caution and capital preservation |
| Neutral Debater | ⚖️ | Balances both sides for an objective view |

### 👔 Management
| Agent | Icon | Role |
|---|---|---|
| Portfolio Manager | 🎯 | Synthesizes all inputs → final EXECUTE / REJECT decision |

---

## 🛠️ Tech Stack

### Frontend (Dashboard)
| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | UI framework |
| **TypeScript** | 6.x | Type safety |
| **Vite** | 8.x | Build tool & dev server |
| **Tailwind CSS** | 4.x | Styling |
| **Recharts** | 3.8 | Price & volume charts |
| **Framer Motion** | 12.x | Agent animations |
| **Lucide React** | 1.x | Icon library |

### Backend (Trading Engine)
| Technology | Version | Purpose |
|---|---|---|
| **Python** | 3.10+ | Runtime |
| **LangGraph** | 0.4+ | Multi-agent orchestration |
| **LangChain** | 0.3+ | LLM abstractions |
| **yfinance** | 1.4+ | Market data |
| **stockstats** | 0.6+ | Technical indicators |
| **backtrader** | 1.9+ | Backtesting |
| **SQLite** | — | Checkpoint persistence |

### Supported LLM Providers
`OpenAI` · `Google Gemini` · `Anthropic Claude` · `xAI Grok` · `DeepSeek` · `Qwen` · `GLM` · `MiniMax` · `OpenRouter` · `Ollama (local)`

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (for dashboard)
- Python 3.10+ (for trading engine)
- At least one LLM API key

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/QuocBaoLabs/tradingagents-dashboard.git
cd tradingagents-dashboard
```

### 2️⃣ Start the Dashboard (Frontend)

```bash
cd dashboard
npm install
npm run dev
```

The dashboard opens at **http://localhost:5173**

### 3️⃣ Set Up the Trading Engine (Backend)

```bash
# Create virtual environment
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS/Linux

# Install dependencies
pip install .
```

### 4️⃣ Configure API Keys

```bash
cp .env.example .env
```

Edit `.env` and add your keys:

```env
# Choose at least one LLM provider
OPENAI_API_KEY=sk-...
GOOGLE_API_KEY=AIza...
ANTHROPIC_API_KEY=sk-ant-...
XAI_API_KEY=...
DEEPSEEK_API_KEY=...

# Market data (optional but recommended)
ALPHA_VANTAGE_API_KEY=...
```

### 5️⃣ Run an Analysis

```bash
# Interactive CLI
tradingagents

# Or programmatically
python main.py
```

### 🐳 Docker (Alternative)

```bash
cp .env.example .env   # fill in your API keys
docker compose up
```

For local models (Ollama):
```bash
docker compose --profile ollama run --rm tradingagents-ollama
```

---

## ⚙️ Configuration

### Supported Markets & Tickers

| Market | Example Ticker |
|---|---|
| 🇺🇸 US | `AAPL`, `NVDA`, `SPY` |
| 🇭🇰 Hong Kong | `0700.HK` (Tencent) |
| 🇯🇵 Tokyo | `7203.T` (Toyota) |
| 🇬🇧 London | `AZN.L` (AstraZeneca) |
| 🇮🇳 India | `RELIANCE.NS` |
| 🇨🇳 China A-shares | `600519.SS` (Kweichow Moutai) |
| ₿ Crypto | `BTC-USD`, `ETH-USD` |

### Python Configuration

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"         # or: google, anthropic, xai, deepseek, ollama
config["deep_think_llm"] = "gpt-5.5"     # complex reasoning tasks
config["quick_think_llm"] = "gpt-5.4-mini"  # fast lightweight tasks
config["max_debate_rounds"] = 2
config["temperature"] = 0.7

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("BTC-USD", "2026-01-15")
print(decision)
```

### Environment Variable Overrides

```env
TRADINGAGENTS_LLM_PROVIDER=openai
TRADINGAGENTS_DEEP_THINK_LLM=gpt-5.5
TRADINGAGENTS_QUICK_THINK_LLM=gpt-5.4-mini
TRADINGAGENTS_TEMPERATURE=0.7
TRADINGAGENTS_MAX_DEBATE_ROUNDS=2
TRADINGAGENTS_MEMORY_LOG_PATH=~/.tradingagents/memory/trading_memory.md
```

---

## 💾 Persistence & Memory

### Decision Log
Every completed analysis is saved to `~/.tradingagents/memory/trading_memory.md`. On the next run for the same ticker, the system fetches the realized return, generates a reflection paragraph, and injects past lessons into the Portfolio Manager prompt — so the AI actually learns from its mistakes.

### Checkpoint Resume
Enable fault-tolerant runs with `--checkpoint`. If a run crashes mid-way, it resumes from the last successful step:

```bash
tradingagents analyze --checkpoint        # enable checkpointing
tradingagents analyze --clear-checkpoints # reset before new run
```

---

## 📁 Project Structure

```
tradingagents-dashboard/
├── dashboard/                  # ← React frontend (this repo's addition)
│   ├── src/
│   │   ├── components/
│   │   │   ├── AgentPanel.tsx      # 11-agent live roster
│   │   │   ├── ChatFeed.tsx        # Bull vs Bear debate feed
│   │   │   ├── DecisionPanel.tsx   # Final signal display
│   │   │   ├── MarketTicker.tsx    # Scrolling price ticker
│   │   │   ├── PriceChart.tsx      # Recharts candlestick
│   │   │   ├── OfficeScene.tsx     # Animated agents (Framer Motion)
│   │   │   ├── StatsRow.tsx        # KPI row (PnL, win rate…)
│   │   │   └── WalkingAgent.tsx    # Individual agent animation
│   │   ├── context/
│   │   │   └── SpeedContext.tsx    # Animation speed control
│   │   └── data/
│   │       └── mockData.ts         # Demo agent data
│   └── package.json
├── tradingagents/              # Python trading engine
│   ├── agents/                 # All 11 agent implementations
│   ├── graph/                  # LangGraph orchestration
│   ├── dataflows/              # Market data fetchers
│   └── llm_clients/            # Multi-provider LLM abstraction
├── cli/                        # Interactive CLI (Rich + Typer)
├── tests/                      # 25+ test files
├── Dockerfile
├── docker-compose.yml
└── .env.example
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or pull requests for:

- 🐛 Bug fixes
- 📊 New chart types or indicators
- 🤖 Additional agent roles
- 🌐 New LLM provider integrations
- 📱 Mobile-responsive dashboard layout

---

## 🙏 Credits

This project is built on top of the excellent open-source work by:

> **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** — Multi-Agents LLM Financial Trading Framework  
> Paper: [arXiv:2412.20138](https://arxiv.org/abs/2412.20138) — Yijia Xiao, Edward Sun, Di Luo, Wei Wang

The React dashboard, agent visualization, animated office scene, and Vietnamese-language UI were built by **[QuocBaoLabs](https://github.com/QuocBaoLabs)**.

---

## 📄 Citation

If you use TradingAgents in your research, please cite the original paper:

```bibtex
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
  title   = {TradingAgents: Multi-Agents LLM Financial Trading Framework},
  author  = {Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
  year    = {2025},
  eprint  = {2412.20138},
  archivePrefix = {arXiv},
  primaryClass  = {q-fin.TR},
  url     = {https://arxiv.org/abs/2412.20138},
}
```

---

## ⚠️ Disclaimer

This project is for **research and educational purposes only**. It is not intended as financial, investment, or trading advice. Always do your own research before making any financial decisions.

---

<div align="center">

Made with ❤️ by **[QuocBaoLabs](https://github.com/QuocBaoLabs)**

⭐ Star this repo if you find it useful!

</div>
