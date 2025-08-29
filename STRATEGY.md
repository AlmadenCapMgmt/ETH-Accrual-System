# ETH Accrual Strategy Guide

## 🎯 Investment Strategy Overview

This system serves as a **proxy for strategic ETH accumulation** using Sepolia testnet infrastructure to validate investment timing strategies without real capital risk.

## 📊 Current Strategy: 5% Drop Detection

### Logic
- **Trigger**: ETH price drops ≥5% in 24 hours
- **Action**: Request testnet funds (simulating buy orders)
- **Frequency**: Once per day maximum (aligned with faucet limits)

### Why 5%?
- **Significant Movement**: Filters out normal price noise
- **Strategic Entry**: Catches meaningful dips for accumulation
- **Risk Management**: Avoids over-trading on minor fluctuations

---

## 🚀 Advanced Strategies

### 1. Multi-Threshold Strategy
Implement different thresholds for different actions:

```typescript
// Example configuration
const strategies = {
  conservative: { threshold: 3%, action: 'small_buy' },
  moderate: { threshold: 5%, action: 'medium_buy' },
  aggressive: { threshold: 10%, action: 'large_buy' }
};
```

### 2. Volatility-Based Strategy
Adjust thresholds based on market volatility:

```typescript
// Higher volatility = higher thresholds needed
const volatilityAdjustedThreshold = baseThreshold * (1 + volatilityIndex);
```

### 3. Moving Average Strategy
Use technical indicators for better timing:

```typescript
// Buy when price drops below 20-day moving average
const isUnderMA20 = currentPrice < movingAverage20;
const shouldTrigger = priceDropPercent >= 5 && isUnderMA20;
```

### 4. RSI Integration
Combine with Relative Strength Index:

```typescript
// Only trigger when RSI < 30 (oversold)
const isOversold = rsi < 30;
const shouldTrigger = priceDropPercent >= 5 && isOversold;
```

---

## 🔄 Strategy Examples

### Conservative Accumulation
- **Threshold**: 3-5%
- **Frequency**: Daily checks
- **Goal**: Consistent, low-risk accumulation

### Aggressive Dip Buying
- **Threshold**: 8-10%
- **Frequency**: Multiple daily checks
- **Goal**: Maximize entry on major corrections

### Volatility Trading
- **Dynamic Thresholds**: 2-15% based on VIX
- **Frequency**: Hourly during high volatility
- **Goal**: Capitalize on market uncertainty

---

## 📈 Backtesting Strategy Performance

### Historical Data Analysis
Use the system to analyze past performance:

```bash
# Test strategy against historical data
npm run backtest -- --start-date 2023-01-01 --end-date 2024-01-01
```

### Key Metrics to Track
- **Entry Points**: Number of triggers hit
- **Price Recovery**: How often prices recovered post-trigger
- **Optimal Thresholds**: Best performing percentage levels
- **Market Conditions**: Bull vs bear market performance

---

## 🛠 Customizing Strategies

### Configuration Options

1. **Threshold Adjustment**:
   ```env
   PRICE_DROP_THRESHOLD=3  # More sensitive
   PRICE_DROP_THRESHOLD=8  # Less sensitive
   ```

2. **Time Frame Modification**:
   ```env
   CHECK_INTERVAL_HOURS=12  # More frequent
   CHECK_INTERVAL_HOURS=48  # Less frequent
   ```

3. **Multi-Asset Support** (Future):
   ```env
   ASSETS=ETH,BTC,SOL
   ETH_THRESHOLD=5
   BTC_THRESHOLD=7
   ```

### Strategy Implementation

```typescript
// src/strategies/customStrategy.ts
export class CustomStrategy {
  async shouldTrigger(priceData: EthPriceData): Promise<boolean> {
    // Implement your custom logic
    const condition1 = priceData.percentageChange <= -5;
    const condition2 = this.isMarketOversold();
    return condition1 && condition2;
  }
}
```

---

## 🎮 Game Theory Applications

### Market Psychology
- **Fear & Greed**: Buy when others are fearful (price drops)
- **Contrarian Approach**: Go against market sentiment
- **Dollar Cost Averaging**: Systematic accumulation strategy

### Risk Management
- **Position Sizing**: Vary amounts based on drop severity
- **Diversification**: Multiple assets and strategies
- **Stop Losses**: Maximum acceptable loss thresholds

---

## 🔮 Future Strategy Enhancements

### 1. Machine Learning Integration
- **Pattern Recognition**: AI-driven entry signals
- **Sentiment Analysis**: Social media sentiment scoring
- **Predictive Models**: Price movement forecasting

### 2. Multi-Exchange Data
- **Arbitrage Detection**: Price differences across exchanges
- **Liquidity Analysis**: Order book depth consideration
- **Flash Crash Protection**: Rapid price movement detection

### 3. DeFi Integration
- **Yield Farming**: Automatically stake accumulated assets
- **Liquidity Providing**: Add to AMM pools during optimal times
- **Governance Participation**: Vote with accumulated tokens

---

## 📋 Strategy Checklist

### Pre-Implementation
- [ ] Define clear entry/exit criteria
- [ ] Set risk management parameters
- [ ] Choose appropriate time frames
- [ ] Consider market conditions

### During Operation
- [ ] Monitor performance metrics
- [ ] Adjust parameters based on results
- [ ] Track market condition changes
- [ ] Log all strategy decisions

### Post-Analysis
- [ ] Calculate strategy returns
- [ ] Compare with buy-and-hold
- [ ] Identify improvement areas
- [ ] Document lessons learned

---

## 🎯 Strategic Use Cases by User Type

### Day Traders
- **High Frequency**: 1-2% thresholds, hourly checks
- **Technical Indicators**: RSI, MACD integration
- **Quick Exits**: Short holding periods

### Long-term Investors
- **Low Frequency**: 5-10% thresholds, daily checks
- **Accumulation Focus**: Build positions over time
- **Hold Strategy**: Years-long investment horizon

### Algorithm Developers
- **Testing Platform**: Validate strategies safely
- **Strategy Backtesting**: Historical performance analysis
- **Risk-Free Learning**: No real capital at risk

### Institutional Analysts
- **Market Research**: Pattern identification
- **Strategy Validation**: Proof of concept testing
- **Risk Assessment**: Strategy performance metrics

---

## 💡 Pro Tips

1. **Start Conservative**: Begin with 5% threshold, adjust based on results
2. **Track Everything**: Log all triggers and outcomes
3. **Market Context**: Consider broader market conditions
4. **Risk First**: Always define maximum acceptable losses
5. **Iterate**: Continuously refine strategy based on performance

---

## ⚠️ Important Disclaimers

- **Testnet Only**: This system uses test funds, not real ETH
- **Educational Purpose**: For learning and strategy development
- **No Financial Advice**: Not investment or trading advice
- **Past Performance**: Does not guarantee future results
- **Market Risk**: All trading strategies carry inherent risk