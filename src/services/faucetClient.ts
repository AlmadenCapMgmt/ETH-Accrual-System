import axios from 'axios';
import { FaucetConfig } from '../types';

export class FaucetClient {
  private faucets: FaucetConfig[] = [
    {
      name: 'Chainstack',
      url: 'https://faucet.chainstack.com/sepolia-testnet-faucet',
      amount: 0.5,
      cooldownHours: 24
    },
    {
      name: 'QuickNode',
      url: 'https://faucet.quicknode.com/ethereum/sepolia',
      amount: 0.025,
      cooldownHours: 12
    },
    {
      name: 'Alchemy',
      url: 'https://www.alchemy.com/faucets/ethereum-sepolia',
      amount: 0.5,
      cooldownHours: 24
    }
  ];

  constructor() {
    this.loadFaucetHistory();
  }

  getAvailableFaucets(): FaucetConfig[] {
    const now = new Date();
    return this.faucets.filter(faucet => {
      if (!faucet.lastUsed) return true;
      
      const cooldownMs = faucet.cooldownHours * 60 * 60 * 1000;
      const timeSinceLastUse = now.getTime() - faucet.lastUsed.getTime();
      
      return timeSinceLastUse >= cooldownMs;
    });
  }

  async requestFaucetFunds(walletAddress: string): Promise<{ success: boolean; message: string; faucetUsed?: string }> {
    const availableFaucets = this.getAvailableFaucets();
    
    if (availableFaucets.length === 0) {
      return {
        success: false,
        message: 'No faucets available - all are in cooldown period'
      };
    }

    // Try each available faucet
    for (const faucet of availableFaucets) {
      try {
        console.log(`🚰 Attempting to request funds from ${faucet.name} faucet...`);
        
        const result = await this.requestFromFaucet(faucet, walletAddress);
        
        if (result.success) {
          // Mark faucet as used
          faucet.lastUsed = new Date();
          this.saveFaucetHistory();
          
          console.log(`✅ Successfully requested ${faucet.amount} SepoliaETH from ${faucet.name}`);
          return {
            success: true,
            message: `Requested ${faucet.amount} SepoliaETH from ${faucet.name}`,
            faucetUsed: faucet.name
          };
        }
      } catch (error) {
        console.log(`❌ Failed to request from ${faucet.name}:`, error);
        continue;
      }
    }

    return {
      success: false,
      message: 'All available faucets failed to provide funds'
    };
  }

  private async requestFromFaucet(faucet: FaucetConfig, walletAddress: string): Promise<{ success: boolean }> {
    // Note: Most faucets require manual interaction or CAPTCHA verification
    // This is a placeholder for the actual implementation
    
    switch (faucet.name) {
      case 'Chainstack':
        return this.requestChainstack(walletAddress);
      case 'QuickNode':
        return this.requestQuickNode(walletAddress);
      case 'Alchemy':
        return this.requestAlchemy(walletAddress);
      default:
        throw new Error(`Unknown faucet: ${faucet.name}`);
    }
  }

  private async requestChainstack(walletAddress: string): Promise<{ success: boolean }> {
    try {
      // Chainstack faucet API call (if they have one)
      // Most faucets require manual interaction, so this will likely need manual intervention
      console.log(`📝 Manual action required: Visit https://faucet.chainstack.com/sepolia-testnet-faucet`);
      console.log(`💳 Enter wallet address: ${walletAddress}`);
      
      // For now, return false to indicate manual action needed
      return { success: false };
    } catch (error) {
      throw error;
    }
  }

  private async requestQuickNode(walletAddress: string): Promise<{ success: boolean }> {
    try {
      console.log(`📝 Manual action required: Visit https://faucet.quicknode.com/ethereum/sepolia`);
      console.log(`💳 Enter wallet address: ${walletAddress}`);
      
      return { success: false };
    } catch (error) {
      throw error;
    }
  }

  private async requestAlchemy(walletAddress: string): Promise<{ success: boolean }> {
    try {
      console.log(`📝 Manual action required: Visit https://www.alchemy.com/faucets/ethereum-sepolia`);
      console.log(`💳 Enter wallet address: ${walletAddress}`);
      
      return { success: false };
    } catch (error) {
      throw error;
    }
  }

  private loadFaucetHistory(): void {
    try {
      // In a real implementation, load from persistent storage
      // For now, just initialize empty
    } catch (error) {
      console.log('No faucet history found, starting fresh');
    }
  }

  private saveFaucetHistory(): void {
    try {
      // In a real implementation, save to persistent storage
      // For now, just log the action
      console.log('💾 Faucet usage history updated');
    } catch (error) {
      console.error('Failed to save faucet history:', error);
    }
  }

  getFaucetStatus(): void {
    console.log('\n🚰 Faucet Status:');
    const now = new Date();
    
    this.faucets.forEach(faucet => {
      let status = '✅ Available';
      let nextAvailable = '';
      
      if (faucet.lastUsed) {
        const cooldownMs = faucet.cooldownHours * 60 * 60 * 1000;
        const timeSinceLastUse = now.getTime() - faucet.lastUsed.getTime();
        
        if (timeSinceLastUse < cooldownMs) {
          const remainingMs = cooldownMs - timeSinceLastUse;
          const remainingHours = Math.ceil(remainingMs / (60 * 60 * 1000));
          status = `⏳ Cooldown (${remainingHours}h remaining)`;
          nextAvailable = ` - Next available: ${new Date(now.getTime() + remainingMs).toLocaleString()}`;
        }
      }
      
      console.log(`  ${faucet.name}: ${status} (${faucet.amount} ETH)${nextAvailable}`);
    });
  }
}