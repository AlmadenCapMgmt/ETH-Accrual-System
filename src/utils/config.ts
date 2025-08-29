import dotenv from 'dotenv';
import { AppConfig } from '../types';

dotenv.config();

export function loadConfig(): AppConfig {
  const config: AppConfig = {
    priceDropThreshold: Number(process.env.PRICE_DROP_THRESHOLD) || 5,
    checkIntervalHours: Number(process.env.CHECK_INTERVAL_HOURS) || 24,
    walletAddress: process.env.WALLET_ADDRESS || '',
    walletPrivateKey: process.env.WALLET_PRIVATE_KEY,
    coingeckoApiKey: process.env.COINGECKO_API_KEY
  };

  validateConfig(config);
  return config;
}

function validateConfig(config: AppConfig): void {
  if (!config.walletAddress) {
    throw new Error('WALLET_ADDRESS is required in environment variables');
  }

  if (config.priceDropThreshold <= 0 || config.priceDropThreshold > 50) {
    throw new Error('PRICE_DROP_THRESHOLD must be between 1 and 50 percent');
  }

  if (config.checkIntervalHours < 1) {
    throw new Error('CHECK_INTERVAL_HOURS must be at least 1 hour');
  }

  // Validate wallet address format (basic Ethereum address check)
  if (!/^0x[a-fA-F0-9]{40}$/.test(config.walletAddress)) {
    throw new Error('WALLET_ADDRESS must be a valid Ethereum address (0x followed by 40 hex characters)');
  }

  console.log('✅ Configuration loaded successfully');
  console.log(`   Price drop threshold: ${config.priceDropThreshold}%`);
  console.log(`   Check interval: ${config.checkIntervalHours} hours`);
  console.log(`   Wallet address: ${config.walletAddress}`);
  console.log(`   CoinGecko API key: ${config.coingeckoApiKey ? '✅ Provided' : '❌ Not provided (using free tier)'}`);
}