import axios from 'axios';
import { EthPriceData } from '../types';

export class CoinGeckoService {
  private baseUrl = 'https://api.coingecko.com/api/v3';
  private apiKey?: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey;
  }

  async getCurrentEthPrice(): Promise<number> {
    try {
      const response = await axios.get(`${this.baseUrl}/simple/price`, {
        params: {
          ids: 'ethereum',
          vs_currencies: 'usd'
        },
        headers: this.apiKey ? { 'x-cg-demo-api-key': this.apiKey } : {}
      });

      return response.data.ethereum.usd;
    } catch (error) {
      console.error('Error fetching current ETH price:', error);
      throw error;
    }
  }

  async getEthPrice24hAgo(): Promise<number> {
    try {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const dateString = yesterday.toISOString().split('T')[0]; // YYYY-MM-DD format

      const response = await axios.get(`${this.baseUrl}/coins/ethereum/history`, {
        params: {
          date: dateString
        },
        headers: this.apiKey ? { 'x-cg-demo-api-key': this.apiKey } : {}
      });

      return response.data.market_data.current_price.usd;
    } catch (error) {
      console.error('Error fetching 24h ago ETH price:', error);
      throw error;
    }
  }

  async getEthPriceData(): Promise<EthPriceData> {
    try {
      const [currentPrice, previous24hPrice] = await Promise.all([
        this.getCurrentEthPrice(),
        this.getEthPrice24hAgo()
      ]);

      const percentageChange = ((currentPrice - previous24hPrice) / previous24hPrice) * 100;

      return {
        current: currentPrice,
        previous24h: previous24hPrice,
        percentageChange,
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Error fetching ETH price data:', error);
      throw error;
    }
  }

  async checkForPriceDrop(thresholdPercentage: number): Promise<{ isDrop: boolean; data: EthPriceData }> {
    const priceData = await this.getEthPriceData();
    const isDrop = priceData.percentageChange <= -Math.abs(thresholdPercentage);

    return {
      isDrop,
      data: priceData
    };
  }
}