export interface EthPriceData {
  current: number;
  previous24h: number;
  percentageChange: number;
  timestamp: Date;
}

export interface FaucetConfig {
  name: string;
  url: string;
  amount: number;
  cooldownHours: number;
  lastUsed?: Date;
}

export interface AppConfig {
  priceDropThreshold: number;
  checkIntervalHours: number;
  walletAddress: string;
  walletPrivateKey?: string;
  coingeckoApiKey?: string;
}