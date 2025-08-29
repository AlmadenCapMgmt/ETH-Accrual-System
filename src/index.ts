import { loadConfig } from './utils/config';
import { PriceMonitor } from './services/priceMonitor';
import { FaucetClient } from './services/faucetClient';
import { EthPriceData } from './types';

async function main() {
  console.log('🚀 ETH Accrual System Starting...\n');

  try {
    // Load configuration
    const config = loadConfig();
    
    // Initialize services
    const priceMonitor = new PriceMonitor({
      priceDropThreshold: config.priceDropThreshold,
      checkIntervalHours: config.checkIntervalHours,
      coingeckoApiKey: config.coingeckoApiKey
    });
    
    const faucetClient = new FaucetClient();

    // Show initial faucet status
    faucetClient.getFaucetStatus();

    // Define what happens when price drop is detected
    const onPriceDropTrigger = async (priceData: EthPriceData) => {
      console.log('\n🎯 TRIGGER ACTIVATED - Attempting faucet requests...');
      
      const result = await faucetClient.requestFaucetFunds(config.walletAddress);
      
      if (result.success) {
        console.log(`✅ ${result.message}`);
        console.log(`💰 Funds should arrive at: ${config.walletAddress}`);
      } else {
        console.log(`❌ Faucet request failed: ${result.message}`);
        console.log('📝 Manual intervention may be required for faucet access');
      }
      
      // Show updated faucet status
      faucetClient.getFaucetStatus();
    };

    // Test mode: run a single check
    if (process.argv.includes('--test')) {
      console.log('\n🧪 Running in test mode - single price check\n');
      const result = await priceMonitor.checkPriceDropOnce();
      
      if (result.triggered) {
        await onPriceDropTrigger(result.data);
      }
      
      console.log('\n✅ Test completed');
      return;
    }

    // Production mode: continuous monitoring
    console.log('\n📊 Starting continuous price monitoring...\n');
    priceMonitor.start(onPriceDropTrigger);

    // Handle graceful shutdown
    process.on('SIGINT', () => {
      console.log('\n🛑 Shutting down gracefully...');
      priceMonitor.stop();
      process.exit(0);
    });

    process.on('SIGTERM', () => {
      console.log('\n🛑 Shutting down gracefully...');
      priceMonitor.stop();
      process.exit(0);
    });

    // Keep the process running
    console.log('💡 Press Ctrl+C to stop monitoring');
    console.log('💡 Run with --test flag for single check mode\n');

  } catch (error) {
    console.error('❌ Error starting ETH Accrual System:', error);
    process.exit(1);
  }
}

// Start the application
main();