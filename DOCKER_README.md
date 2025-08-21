# Docker Setup for MERN Stack Application

This project includes Docker configuration for easy development and deployment of the MERN stack application.

## 🐳 Docker Architecture

- **Frontend**: React app served by Nginx (port 80)
- **Backend**: Express.js API server (port 4000)
- **MongoDB**: Database service (port 27017)
- **Redis**: Cache/rate limiting service (port 6379)
- **Nginx**: Reverse proxy (port 3000)

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Ports 80, 3000, 5000, 27017, 6379 available

### 1. Build and Start All Services
```bash
# From the project root
docker-compose up --build
```

### 2. Access Your Application
- **Frontend**: http://localhost:80
- **Backend API**: http://localhost:4000
- **Nginx Proxy**: http://localhost:3000
- **MongoDB**: localhost:27017
- **Redis**: localhost:6379

## 🛠️ Development Commands

### Start services in background
```bash
docker-compose up -d
```

### View logs
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs backend
docker-compose logs frontend
```

### Stop services
```bash
docker-compose down
```

### Rebuild specific service
```bash
docker-compose up --build backend
```

### Access container shell
```bash
docker-compose exec backend sh
docker-compose exec frontend sh
```

## 🔧 Service Configuration

### Frontend (React + Vite)
- **Port**: 80
- **Build**: Multi-stage Docker build with Nginx
- **Hot Reload**: Not available in production build

### Backend (Express.js)
- **Port**: 4000
- **Environment**: Production mode
- **Health Check**: `/health` endpoint
- **Dependencies**: MongoDB, Redis

### Database Services
- **MongoDB**: Persistent volume storage
- **Redis**: In-memory cache with persistence

## 🌍 Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=production
MONGODB_URI=mongodb://root:password123@mongodb:27017/notes_app?authSource=admin
REDIS_URL=redis://redis:6379
PORT=4000
FRONTEND_URL=http://localhost:80
```

## 📁 File Structure

```
MERN/
├── docker-compose.yml          # Main orchestration file
├── nginx.conf                  # Nginx reverse proxy config
├── frontend/
│   ├── Dockerfile             # Frontend container
│   └── .dockerignore          # Frontend build exclusions
├── backend/
│   ├── Dockerfile             # Backend container
│   └── .dockerignore          # Backend build exclusions
└── .gitignore                 # Git exclusions
```

## 🚀 Production Deployment

### 1. Build Production Images
```bash
docker-compose -f docker-compose.yml build
```

### 2. Start Production Services
```bash
docker-compose -f docker-compose.yml up -d
```

### 3. Scale Services (if needed)
```bash
docker-compose up -d --scale backend=3
```

## 🔍 Troubleshooting

### Common Issues

1. **Port Conflicts**: Ensure ports are not in use by other services
2. **Permission Issues**: Check Docker volume permissions
3. **Build Failures**: Verify all dependencies are in package.json

### Debug Commands

```bash
# Check service status
docker-compose ps

# View service logs
docker-compose logs [service_name]

# Check container health
docker-compose exec backend node -e "console.log('Backend is running')"

# Access MongoDB
docker-compose exec mongodb mongosh -u root -p password123
```

### Reset Everything
```bash
# Stop and remove all containers, networks, and volumes
docker-compose down -v

# Remove all images
docker-compose down --rmi all

# Start fresh
docker-compose up --build
```

## 📚 Additional Resources

- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Nginx Configuration](https://nginx.org/en/docs/)
- [MongoDB Docker Image](https://hub.docker.com/_/mongo)
- [Redis Docker Image](https://hub.docker.com/_/redis)
