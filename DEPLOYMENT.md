# ETH Accrual System - Deployment Guide

## 🚀 Deployment Options

### 1. Local Development/Testing
**Best for**: Testing, development, short-term monitoring

```bash
# Run locally
npm install
cp .env.example .env
# Configure .env
npm start
```

**Pros**: Full control, easy debugging
**Cons**: Requires computer to stay running

---

### 2. Cloud VPS Deployment
**Best for**: 24/7 monitoring, production use

#### DigitalOcean/Linode/Vultr Setup

```bash
# 1. Create VPS (Ubuntu 20.04+, $5-10/month)
# 2. Connect via SSH
ssh root@your-server-ip

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Clone and setup project
git clone <your-repo> eth-accrual
cd eth-accrual
npm install

# 5. Configure environment
cp .env.example .env
nano .env  # Edit configuration

# 6. Install PM2 for process management
npm install -g pm2

# 7. Start application
pm2 start src/index.ts --name eth-accrual --interpreter ts-node
pm2 startup  # Auto-start on reboot
pm2 save
```

**Cost**: ~$5-10/month
**Uptime**: 99.9%+

---

### 3. AWS EC2 Deployment
**Best for**: Enterprise use, scalable infrastructure

#### EC2 Setup (t2.micro - Free Tier Eligible)

```bash
# 1. Launch EC2 instance (Ubuntu 20.04)
# 2. Configure Security Group (SSH access)
# 3. Connect via SSH

# 4. Install dependencies
sudo apt update
sudo apt install -y nodejs npm git

# 5. Clone and configure
git clone <repo> eth-accrual
cd eth-accrual
npm install
cp .env.example .env
sudo nano .env

# 6. Setup as systemd service
sudo nano /etc/systemd/system/eth-accrual.service
```

**systemd service file**:
```ini
[Unit]
Description=ETH Accrual System
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/home/ubuntu/eth-accrual
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=10
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

```bash
# Enable and start service
sudo systemctl enable eth-accrual
sudo systemctl start eth-accrual
sudo systemctl status eth-accrual
```

**Cost**: Free tier eligible, ~$3-8/month after
**Uptime**: 99.99%+

---

### 4. Heroku Deployment
**Best for**: Quick deployment, automatic scaling

```bash
# 1. Install Heroku CLI
# 2. Login and create app
heroku login
heroku create eth-accrual-system

# 3. Configure environment variables
heroku config:set WALLET_ADDRESS=0x...
heroku config:set PRICE_DROP_THRESHOLD=5
heroku config:set CHECK_INTERVAL_HOURS=24

# 4. Deploy
git add .
git commit -m "Initial deployment"
git push heroku main

# 5. Scale dynos
heroku ps:scale worker=1
```

**Procfile**:
```
worker: npm start
```

**Cost**: Free tier available, ~$7/month for hobby tier
**Uptime**: 99.9%+

---

### 5. Railway Deployment
**Best for**: Modern, simple deployment

```bash
# 1. Connect GitHub repo to Railway
# 2. Configure environment variables in Railway dashboard
# 3. Deploy automatically on git push
```

**Cost**: ~$5/month
**Uptime**: 99.9%+

---

### 6. Docker Deployment

#### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

USER node

CMD ["npm", "start"]
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  eth-accrual:
    build: .
    restart: unless-stopped
    env_file: .env
    volumes:
      - ./logs:/app/logs
```

```bash
# Deploy with Docker
docker-compose up -d
```

---

## 🔐 Security Best Practices

### Environment Variables
```bash
# Never commit .env files
echo ".env" >> .gitignore

# Use secure values
WALLET_ADDRESS=0x...  # Use dedicated wallet for testnet
COINGECKO_API_KEY=... # Keep API keys secure
```

### Server Security
```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Configure firewall
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 22

# Disable root login
sudo nano /etc/ssh/sshd_config
# Set: PermitRootLogin no
sudo systemctl restart ssh
```

### Monitoring & Logging
```bash
# PM2 monitoring
pm2 monit

# View logs
pm2 logs eth-accrual

# System logs
journalctl -u eth-accrual -f
```

---

## 📊 Monitoring & Maintenance

### Health Checks
```bash
# Check service status
systemctl status eth-accrual
pm2 status

# Monitor resources
htop
df -h
```

### Log Management
```bash
# Rotate logs to prevent disk space issues
sudo logrotate -f /etc/logrotate.conf

# Monitor disk usage
du -sh /home/ubuntu/eth-accrual/logs/
```

### Updates
```bash
# Update application
cd eth-accrual
git pull origin main
npm install
npm run build

# Restart service
pm2 restart eth-accrual
# OR
sudo systemctl restart eth-accrual
```

---

## 💰 Cost Comparison

| Platform | Monthly Cost | Setup Difficulty | Best For |
|----------|--------------|------------------|----------|
| Local | $0 | Easy | Testing |
| VPS (DigitalOcean) | $5-10 | Medium | Production |
| AWS EC2 | $3-8 | Medium | Enterprise |
| Heroku | $0-7 | Easy | Quick Deploy |
| Railway | $5 | Easy | Modern Stack |

---

## 🚨 Important Notes

- **Testnet Only**: System uses Sepolia testnet faucets
- **Manual Verification**: Most faucets require CAPTCHA completion
- **Rate Limits**: Respect 24-hour cooldown periods
- **Backup Strategy**: Keep wallet private keys secure and backed up
- **Monitoring**: Set up alerts for system downtime

---

## 📞 Support

For deployment issues:
1. Check system logs first
2. Verify environment configuration
3. Test with `npm run dev -- --test`
4. Check faucet availability manually