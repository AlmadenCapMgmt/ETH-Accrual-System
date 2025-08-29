# ETH Accrual System

An automated strategic investment tool that monitors Ethereum price movements and triggers Sepolia testnet faucet requests during favorable market conditions.

## 🎯 Overview

This system monitors ETH price movements using CoinGecko's API and automatically requests testnet funds when strategic buying opportunities arise (significant price drops). It serves as a proxy for strategic ETH accumulation strategies using Sepolia testnet infrastructure.

## 🚀 Features

- **Real-time Price Monitoring**: Uses CoinGecko API to track ETH prices
- **Strategic Triggers**: Detects significant price drops (default: 5% in 24h)
- **Multi-Faucet Support**: Rotates between multiple Sepolia faucets
- **Cooldown Management**: Respects faucet rate limits (24h cycles)
- **Configuration Driven**: Easy setup via environment variables
- **Test Mode**: Single-check mode for testing and development

## 📋 Prerequisites

- Node.js 16+ and npm
- Ethereum wallet address (for receiving testnet funds)
- Optional: CoinGecko API key for higher rate limits

## 🛠 Installation

1. **Clone and setup**:
   ```bash
   git clone <repository>
   cd ETHAccrual
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

3. **Required Environment Variables**:
   ```env
   WALLET_ADDRESS=0x742d35Cc56C4F0532c1Bcd9a8E4cA85F4FE88b95
   PRICE_DROP_THRESHOLD=5
   CHECK_INTERVAL_HOURS=24
   ```

## 📊 Usage

### Test Mode (Single Check)
```bash
npm run dev -- --test
```
Performs a single price check and shows current market data.

### Production Mode (Continuous Monitoring)
```bash
npm start
```
Runs continuous monitoring with 24-hour cycles.

### Development Mode
```bash
npm run dev
```
Runs with auto-restart on file changes.

## ⚙️ Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `WALLET_ADDRESS` | ✅ | - | Ethereum wallet address for testnet funds |
| `PRICE_DROP_THRESHOLD` | ❌ | 5 | Percentage drop to trigger faucets |
| `CHECK_INTERVAL_HOURS` | ❌ | 24 | Hours between price checks |
| `COINGECKO_API_KEY` | ❌ | - | CoinGecko API key (optional) |

### Supported Faucets

| Faucet | Amount | Cooldown | Requirements |
|--------|--------|----------|--------------|
| Chainstack | 0.5 ETH | 24h | Mainnet ETH balance |
| QuickNode | 0.025 ETH | 12h | Social verification |
| Alchemy | 0.5 ETH | 24h | Social verification |

## 🔄 How It Works

1. **Price Monitoring**: Fetches current ETH price and 24h historical data
2. **Trigger Detection**: Calculates percentage change and checks against threshold
3. **Faucet Selection**: Identifies available faucets (not in cooldown)
4. **Fund Request**: Attempts to request testnet funds from available faucets
5. **Cooldown Tracking**: Records usage to respect rate limits

## 📈 Strategic Use Cases

- **Accumulation Strategy**: Trigger on price drops to simulate buying dips
- **Market Analysis**: Track price movements and volatility patterns  
- **Testing Infrastructure**: Validate trading strategies on testnet
- **Educational Tool**: Learn about automated trading systems

## 🔍 Example Output

```bash
🚀 ETH Accrual System Starting...

✅ Configuration loaded successfully
   Price drop threshold: 5%
   Check interval: 24 hours
   Wallet address: 0x742d35Cc56C4F0532c1Bcd9a8E4cA85F4FE88b95

🔍 Checking for 5% price drop...
📊 ETH Price Data:
   Current: $4,332.97
   24h ago: $4,500.15
   Change: -3.71%
✅ No significant drop (threshold: 5%)

🚨 TRIGGER: 6.25% drop detected!
🎯 TRIGGER ACTIVATED - Attempting faucet requests...
✅ Requested 0.5 SepoliaETH from Chainstack
💰 Funds should arrive at: 0x742d35Cc56C4F0532c1Bcd9a8E4cA85F4FE88b95
```

## 📁 Project Structure

```
src/
├── services/
│   ├── coingecko.ts      # CoinGecko API client
│   ├── priceMonitor.ts   # Price monitoring & trigger logic
│   └── faucetClient.ts   # Faucet request management
├── types/index.ts        # TypeScript interfaces
├── utils/config.ts       # Configuration loading
└── index.ts             # Main application entry point
```

## 🚨 Important Notes

- **Testnet Only**: This system uses Sepolia testnet faucets
- **Manual Intervention**: Most faucets require CAPTCHA/social verification
- **Rate Limits**: Respect faucet cooldown periods (24h typical)
- **Market Data**: CoinGecko free tier has API limits (10k calls/month)

## 🔧 Development

### Building
```bash
npm run build
```

### Type Checking
```bash
npx tsc --noEmit
```

### Adding New Faucets
1. Add faucet configuration to `FaucetClient.faucets` array
2. Implement request method in `FaucetClient`
3. Update documentation

## 📝 License

This project is for educational and research purposes. Use responsibly and in accordance with faucet terms of service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🆘 Troubleshooting

**Common Issues:**

- **"WALLET_ADDRESS is required"**: Set valid Ethereum address in .env
- **API Rate Limits**: Add CoinGecko API key or reduce check frequency
- **Faucet Failures**: Most require manual verification - check faucet websites
- **Network Errors**: Check internet connection and API endpoints

**Getting Help:**
- Check the console logs for detailed error messages
- Verify environment configuration
- Test with `--test` flag for debugging