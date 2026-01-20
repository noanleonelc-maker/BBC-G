# DEPLOYMENT.md

## BBC&G - Deployment Guide

This guide covers deploying BBC&G to Render for a live online website.

## Pre-Deployment Checklist

- [ ] GitHub repository with all files committed and pushed
- [ ] `.env` file created locally (with ANTHROPIC_API_KEY)
- [ ] `.gitignore` includes `.env` (so secrets aren't pushed)
- [ ] `server/package.json` and `server/index.js` ready
- [ ] All HTML files in project root
- [ ] `.env.example` created as template

## Environment Setup

### Render Free Tier Deployment

This is the recommended option for BBC&G - it's free, stable, and perfect for academic projects.

**Why Render?**
- ✅ Free tier with no credit card required
- ✅ Easy GitHub integration
- ✅ Automatic HTTPS/SSL
- ✅ Cold start handling (30-60 sec first load)
- ✅ Widely accepted for school projects

### Quick Start: Deploy in 5 Minutes

1. **Ensure GitHub Repository**
   ```bash
   cd researchProject
   git add .
   git commit -m "BBC&G ready for deployment"
   git push origin main
   ```

2. **Go to Render**
   - Visit [render.com](https://render.com)
   - Sign up with GitHub
   - Click **New +** → **Web Service**
   - Select your BBC&G repository

3. **Configure Deployment**
   - Name: `bbc-and-g`
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`

4. **Add Environment Variable**
   - Key: `ANTHROPIC_API_KEY`
   - Value: Your Anthropic API key

5. **Deploy!**
   - Click **Deploy**
   - Wait 2-3 minutes
   - Your site is now LIVE at `https://bbc-and-g.onrender.com`

3. **Install dependencies**
   ```bash
   cd server
   npm install --production
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your production values
   nano .env
   ```

5. **Set up systemd service**
   Create `/etc/systemd/system/research-server.service`:
   ```ini
   [Unit]
   Description=Research Project Server
   After=network.target

   [Service]
   Type=simple
   User=www-data
   WorkingDirectory=/path/to/researchProject/server
   ExecStart=/usr/bin/node index.js
   Restart=on-failure
   RestartSec=10

   [Install]
   WantedBy=multi-user.target
   ```

6. **Start service**
   ```bash
   sudo systemctl start research-server
   sudo systemctl enable research-server
   ```

### Option 2: Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY server/package*.json ./
   RUN npm ci --only=production
   COPY server/ .
   COPY ../*.html ./
   EXPOSE 3000
   CMD ["node", "index.js"]
   ```

2. **Build image**
   ```bash
   docker build -t research-project:latest .
   ```

3. **Run container**
   ```bash
   docker run -d \
     --name research-server \
     -e ANTHROPIC_API_KEY=your_key \
     -p 3000:3000 \
     research-project:latest
   ```

### Option 3: Heroku Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

3. **Set environment variables**
   ```bash
   heroku config:set ANTHROPIC_API_KEY=your_key
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

## Reverse Proxy Configuration (Nginx)

```nginx
upstream research_app {
  server 127.0.0.1:3000;
}

server {
  listen 80;
  server_name your-domain.com;
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  server_name your-domain.com;

  ssl_certificate /path/to/certificate.crt;
  ssl_certificate_key /path/to/private.key;

  location / {
    proxy_pass http://research_app;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## Monitoring

### Health Check

```bash
curl http://localhost:3000/
```

### Log Monitoring

```bash
# View systemd logs
sudo journalctl -u research-server -f

# Or with Docker
docker logs -f research-server
```

### Performance Monitoring

- Use PM2 for process management: `npm install -g pm2`
- Monitor with: `pm2 monit`

## Database Backups

If using localStorage (default), data is stored in browser. For production, consider:
- Regular database snapshots
- Automated backup schedule
- Backup verification process

## Rollback Procedure

1. Stop current server
2. Deploy previous version
3. Verify service is running
4. Check logs for errors

## Troubleshooting Deployment

### Server won't start
- Check `.env` file exists and is readable
- Verify `ANTHROPIC_API_KEY` is set correctly
- Review server logs for errors

### API requests failing
- Verify API key is valid
- Check network connectivity
- Review firewall settings

### High memory usage
- Check for memory leaks in logs
- Restart service
- Monitor Node.js process

## Post-Deployment

1. **Verify functionality**
   - Test login/signup
   - Test paper search
   - Test file uploads
   - Check error handling

2. **Security check**
   - Verify HTTPS is enforced
   - Check security headers
   - Audit access logs

3. **Performance testing**
   - Load testing
   - API response times
   - Database query optimization

## Maintenance

### Regular Updates

```bash
cd server
npm update
npm audit fix
```

### Monitoring Dashboard

Consider implementing:
- Status page (uptime.com)
- Error tracking (Sentry)
- Performance monitoring (New Relic)

## Support

For deployment issues, check:
1. Application logs
2. System logs
3. Network connectivity
4. DNS configuration
