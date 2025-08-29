import { CoinGeckoService } from './coingecko';
import { EthPriceData } from '../types';

export class PriceMonitor {
  private coinGecko: CoinGeckoService;
  private priceDropThreshold: number;
  private checkIntervalHours: number;
  private isRunning = false;
  private intervalId?: NodeJS.Timeout;

  constructor(config: { 
    priceDropThreshold: number; 
    checkIntervalHours: number; 
    coingeckoApiKey?: string 
  }) {
    this.coinGecko = new CoinGeckoService(config.coingeckoApiKey);
    this.priceDropThreshold = config.priceDropThreshold;
    this.checkIntervalHours = config.checkIntervalHours;
  }

  async checkPriceDropOnce(): Promise<{ triggered: boolean; data: EthPriceData }> {
    console.log(`🔍 Checking for ${this.priceDropThreshold}% price drop...`);
    
    try {
      const result = await this.coinGecko.checkForPriceDrop(this.priceDropThreshold);
      
      console.log(`📊 ETH Price Data:`);
      console.log(`   Current: $${result.data.current.toFixed(2)}`);
      console.log(`   24h ago: $${result.data.previous24h.toFixed(2)}`);
      console.log(`   Change: ${result.data.percentageChange.toFixed(2)}%`);
      
      if (result.isDrop) {
        console.log(`🚨 TRIGGER: ${Math.abs(result.data.percentageChange).toFixed(2)}% drop detected!`);
        return { triggered: true, data: result.data };
      } else {
        console.log(`✅ No significant drop (threshold: ${this.priceDropThreshold}%)`);
        return { triggered: false, data: result.data };
      }
    } catch (error) {
      console.error('❌ Error checking price drop:', error);
      throw error;
    }
  }

  start(onTrigger?: (data: EthPriceData) => Promise<void>): void {
    if (this.isRunning) {
      console.log('⚠️  Price monitor is already running');
      return;
    }

    console.log(`🚀 Starting price monitor with ${this.priceDropThreshold}% threshold`);
    console.log(`⏰ Checking every ${this.checkIntervalHours} hours`);
    
    this.isRunning = true;

    // Run initial check
    this.runCheck(onTrigger);

    // Schedule recurring checks
    const intervalMs = this.checkIntervalHours * 60 * 60 * 1000;
    this.intervalId = setInterval(() => {
      this.runCheck(onTrigger);
    }, intervalMs);
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
    this.isRunning = false;
    console.log('🛑 Price monitor stopped');
  }

  private async runCheck(onTrigger?: (data: EthPriceData) => Promise<void>): Promise<void> {
    try {
      const result = await this.checkPriceDropOnce();
      
      if (result.triggered && onTrigger) {
        await onTrigger(result.data);
      }
    } catch (error) {
      console.error('❌ Error in price check cycle:', error);
    }
  }

  isMonitorRunning(): boolean {
    return this.isRunning;
  }
}