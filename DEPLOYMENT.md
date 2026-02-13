# Deployment Guide - Task Manager Application

## Overview

This guide covers deploying the Task Manager application to production using various platforms. Choose the deployment strategy that best fits your needs.

## Table of Contents

1. [Docker Setup](#docker-setup)
2. [Heroku Deployment](#heroku-deployment)
3. [AWS Deployment](#aws-deployment)
4. [DigitalOcean Deployment](#digitalocean-deployment)
5. [Vercel (Frontend)](#vercel-frontend)
6. [Production Checklist](#production-checklist)

---

## Docker Setup

### Building Docker Images

```bash
# Build backend image
cd backend
docker build -t task-manager-backend:latest .

# Build frontend image
cd frontend
docker build -t task-manager-frontend:latest .

# Or use docker-compose to build both
docker-compose build
```

### Running with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes (⚠️ deletes data)
docker-compose down -v
```

---

## Heroku Deployment

### Prerequisites

- Heroku CLI installed
- MongoDB Atlas account (free tier available)
- GitHub account with repository

### Backend Deployment

#### Step 1: Create Heroku App

```bash
heroku login
heroku create task-manager-backend
```

#### Step 2: Set Environment Variables

```bash
heroku config:set PORT=5000 \
  MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/taskmanager \
  JWT_SECRET=your_production_secret \
  NODE_ENV=production
```

#### Step 3: Deploy Code

```bash
# Push to Heroku (from project root)
git push heroku main:main

# Or push specific folder
git subtree push --prefix backend heroku main:main
```

#### Step 4: View Logs

```bash
heroku logs --tail
```

### Frontend Deployment (React on Heroku)

```bash
# In frontend directory, configure for Heroku
cat > .env.production <<EOF
REACT_APP_API_URL=https://task-manager-backend.herokuapp.com/api
EOF

# Create Procfile in root
cat > Procfile <<EOF
web: npm start
EOF

# Deploy
git push heroku main:main
```

### MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster
3. Get connection string
4. Add IP address to whitelist (0.0.0.0/0 for development)
5. Use connection string in Heroku config

---

## AWS Deployment

### Option 1: Elastic Beanstalk (Recommended for beginners)

```bash
# Install AWS CLI and EB CLI
pip install awsebcli

# Initialize Elastic Beanstalk
eb init -p "Node.js 18" task-manager-backend

# Create environment
eb create task-manager-backend-env

# Deploy code
eb deploy

# View logs
eb logs
```

### Option 2: EC2 + RDS

#### Step 1: Launch EC2 Instance

```bash
# SSH into instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Install MongoDB (optional, use RDS instead)
# Install Git
sudo yum install -y git
```

#### Step 2: Deploy Application

```bash
# Clone repository
git clone your-repo-url
cd frontend-assign/backend
npm install
npm start
```

#### Step 3: Set Up RDS

1. Create RDS MongoDB instance
2. Add security group allowing EC2 access
3. Update connection string in .env

#### Step 4: Use PM2 for Process Management

```bash
npm install -g pm2

# Start application
pm2 start server.js --name "task-manager"

# Make it restart on reboot
pm2 startup
pm2 save

# Monitor
pm2 monit
```

---

## DigitalOcean Deployment

### Step 1: Create Droplet

1. Go to [DigitalOcean Console](https://cloud.digitalocean.com)
2. Click "Create" → "Droplets"
3. Choose Ubuntu 22.04 (Recommended)
4. Select $5/month plan (sufficient for small projects)
5. Choose region closest to users
6. Add SSH key

### Step 2: Connect and Setup

```bash
# SSH into droplet
ssh root@your-droplet-ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs

# Install MongoDB
apt-get install -y mongodb-org
systemctl start mongod
systemctl enable mongod

# Install Git
apt-get install -y git

# Clone repository
git clone your-repo-url
cd frontend-assign
```

### Step 3: Setup Backend

```bash
cd backend
npm install

# Create .env
cat > .env <<EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_production_secret
NODE_ENV=production
EOF

# Start with PM2
npm install -g pm2
pm2 start server.js --name "task-manager-backend"
pm2 save
pm2 startup
```

### Step 4: Setup Nginx Reverse Proxy

```bash
# Install Nginx
apt-get install -y nginx

# Create config
cat > /etc/nginx/sites-available/task-manager <<EOF
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
    }
}
EOF

# Enable config
ln -s /etc/nginx/sites-available/task-manager /etc/nginx/sites-enabled/

# Restart Nginx
systemctl restart nginx
```

### Step 5: SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
apt-get install -y certbot python3-certbot-nginx

# Get certificate
certbot certonly --nginx -d your-domain.com

# Auto-renewal
systemctl enable certbot.timer
```

---

## Vercel (Frontend)

### Step 1: Connect Repository

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Select "frontend" folder as root

### Step 2: Configure Build Settings

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### Step 3: Set Environment Variables

```
REACT_APP_API_URL=https://your-backend.com/api
```

### Step 4: Deploy

Click "Deploy" - Vercel handles the rest automatically!

---

## Production Checklist

### Security

- [ ] Change all default passwords
- [ ] Update JWT_SECRET to a strong value
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set NODE_ENV=production
- [ ] Remove debug logging
- [ ] Implement rate limiting
- [ ] Use environment variables for sensitive data
- [ ] Regular security updates

### Performance

- [ ] Enable gzip compression
- [ ] Implement caching headers
- [ ] Use CDN for static assets
- [ ] Optimize database queries
- [ ] Implement pagination
- [ ] Use Redis for caching

### Monitoring

- [ ] Set up error tracking (Sentry)
- [ ] Configure logging (CloudWatch, Datadog)
- [ ] Set up uptime monitoring
- [ ] Configure alerts for critical errors
- [ ] Regular backup strategy

### Database

- [ ] Enable MongoDB backup
- [ ] Configure replica sets for high availability
- [ ] Monitor database performance
- [ ] Regular maintenance scripts
- [ ] Document recovery procedures

### Infrastructure

- [ ] Configure load balancing
- [ ] Set up auto-scaling
- [ ] Use container orchestration (Kubernetes)
- [ ] Implement CI/CD pipeline
- [ ] Regular security audits

---

## Scaling in Production

### Horizontal Scaling

```bash
# Using Docker Swarm
docker swarm init
docker stack deploy -c docker-compose.yml app

# Using Kubernetes
kubectl create deployment task-manager --image=task-manager-backend:latest
kubectl scale deployment task-manager --replicas=3
kubectl autoscale deployment task-manager --min=3 --max=10
```

### Database Scaling

- Implement MongoDB sharding
- Use read replicas
- Implement caching layer (Redis)
- Use connection pooling

### API Optimization

- Implement pagination
- Add request compression
- Use CDN for static content
- Implement rate limiting

---

## Monitoring & Maintenance

### Health Checks

```javascript
// Add health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date(),
    uptime: process.uptime()
  });
});
```

### Logging

```javascript
const morgan = require('morgan');
app.use(morgan('combined'));
```

### Error Tracking

```javascript
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "YOUR_DSN" });
app.use(Sentry.Handlers.errorHandler());
```

---

## Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**MongoDB Connection Failed**
- Check MongoDB is running
- Verify connection string
- Check firewall rules
- Verify network access

**CORS Errors**
- Update CORS configuration with frontend domain
- Check API Gateway settings

---

## Cost Estimation (Monthly)

| Service | Cost |
|---------|------|
| Heroku (Standard) | $7 |
| MongoDB Atlas (free tier) | Free |
| DigitalOcean Droplet | $5 |
| Vercel (Pro) | $20 |
| **Total** | ~$32 |

---

## Next Steps

1. Choose your deployment platform
2. Follow the corresponding guide
3. Set up monitoring and logging
4. Configure automated backups
5. Plan for scaling as user base grows

For questions or issues, refer to platform-specific documentation or community forums.
