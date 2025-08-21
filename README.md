# 📝 PaperPlane - MERN Stack Notes Application

A modern, responsive notes application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring real-time updates, dark/light theme switching, and a beautiful glassmorphism UI.

![PaperPlane Logo](https://img.shields.io/badge/PaperPlane-Notes%20App-orange?style=for-the-badge&logo=react)
![MERN Stack](https://img.shields.io/badge/MERN-Stack-blue?style=for-the-badge&logo=mongodb)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **🌓 Theme Switching** - Toggle between light and dark themes with smooth transitions
- **🔍 Real-time Search** - Search through notes by title or content
- **⚡ CRUD Operations** - Create, read, update, and delete notes
- **🎨 Glassmorphism UI** - Modern, elegant interface with glass-like effects
- **📊 MongoDB Integration** - Persistent data storage with Mongoose ODM
- **🛡️ Rate Limiting** - Built-in protection against abuse with Upstash Redis
- **🐳 Docker Ready** - Full containerization support for easy deployment
- **📡 RESTful API** - Clean, well-structured backend API
- **🔒 CORS Enabled** - Secure cross-origin resource sharing

## 🚀 Live Demo

- **Frontend**: [http://localhost:80](http://localhost:80)
- **Backend API**: [http://localhost:4000](http://localhost:4000)
- **Health Check**: [http://localhost:4000/health](http://localhost:4000/health)

## 🏗️ Architecture

```
PaperPlane/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React contexts (Theme)
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   └── App.jsx         # Main application component
│   ├── Dockerfile          # Frontend container
│   └── .dockerignore       # Docker build exclusions
├── backend/                 # Express.js + MongoDB backend
│   ├── src/
│   │   ├── config/         # Database and Redis configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Custom middleware (rate limiting)
│   │   ├── models/         # Mongoose data models
│ │   ├── routes/         # API route definitions
│   │   └── server.js       # Express server entry point
│   ├── Dockerfile          # Backend container
│   └── .dockerignore       # Docker build exclusions
├── docker-compose.yml       # Multi-service orchestration
├── nginx.conf              # Reverse proxy configuration
├── .gitignore              # Git exclusions
├── LICENSE                 # MIT License
└── README.md               # This file
```

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks and context
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind
- **Lucide React** - Beautiful, customizable icons
- **React Router** - Client-side routing
- **React Hot Toast** - Elegant notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js 5** - Fast, unopinionated web framework
- **MongoDB** - NoSQL document database
- **Mongoose** - MongoDB object modeling
- **Redis** - In-memory data structure store
- **Upstash** - Redis-as-a-Service integration
- **CORS** - Cross-origin resource sharing

### DevOps & Tools
- **Docker** - Containerization platform
- **Docker Compose** - Multi-container orchestration
- **Nginx** - High-performance web server
- **ESLint** - Code quality and consistency
- **PostCSS** - CSS transformation tool

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Docker and Docker Compose
- MongoDB (or use Docker)
- Redis (or use Docker)

### Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd PaperPlane
   ```

2. **Start all services**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:80
   - Backend: http://localhost:4000
   - Nginx Proxy: http://localhost:3000

### Option 2: Local Development

1. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # backend/.env
   NODE_ENV=development
   PORT=4000
   MONGODB_URI=mongodb://localhost:27017/notes_app
   REDIS_URL=redis://localhost:6379
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start backend server**
   ```bash
   cd backend
   npm run dev
   ```

5. **Start frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://localhost:27017/notes_app
REDIS_URL=redis://localhost:6379
FRONTEND_URL=http://localhost:5173
```

#### Docker Environment
```env
NODE_ENV=production
MONGODB_URI=mongodb://root:password123@mongodb:27017/notes_app?authSource=admin
REDIS_URL=redis://redis:6379
PORT=4000
FRONTEND_URL=http://localhost:80
```

### Port Configuration
- **Frontend**: 80 (Nginx)
- **Backend**: 4000 (Express.js)
- **MongoDB**: 27017
- **Redis**: 6379
- **Nginx Proxy**: 3000

## 📚 API Documentation

### Base URL
```
http://localhost:4000/api/notes
```

### Endpoints

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| `GET` | `/` | Get all notes | - | `Note[]` |
| `GET` | `/:id` | Get note by ID | - | `Note` |
| `POST` | `/` | Create new note | `{title, content}` | `Note` |
| `PUT` | `/:id` | Update note | `{title, content}` | `Note` |
| `DELETE` | `/:id` | Delete note | - | `{message}` |

### Note Schema
```json
{
  "title": "string (required)",
  "content": "string (required)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Health Check
```
GET /health
Response: {"status": "OK", "timestamp": "2024-01-01T00:00:00.000Z"}
```

## 🎨 UI Components

### Theme System
- **Light Theme**: Clean, minimal design with orange accents
- **Dark Theme**: Elegant dark mode with purple accents
- **Smooth Transitions**: 1000ms duration for theme switching
- **Persistent Storage**: Theme preference saved in localStorage

### Design Features
- **Glassmorphism**: Translucent, glass-like UI elements
- **Gradient Backgrounds**: Subtle animated gradients
- **Responsive Navigation**: Mobile-first design with hamburger menu
- **Floating Elements**: Animated background decorations
- **Hover Effects**: Interactive feedback on all clickable elements

## 🚀 Development

### Available Scripts

#### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

#### Backend
```bash
npm run dev          # Start with nodemon (development)
npm run start        # Start with nodemon
npm run prod         # Start production server
```

### Code Structure

#### Frontend Architecture
- **Component-based**: Reusable, modular components
- **Context API**: Global state management for theme
- **Custom Hooks**: Encapsulated logic for data fetching
- **Service Layer**: Centralized API communication

#### Backend Architecture
- **MVC Pattern**: Model-View-Controller separation
- **Middleware**: Rate limiting and CORS handling
- **Error Handling**: Comprehensive error responses
- **Validation**: Input validation and sanitization

## 🐳 Docker Deployment

### Production Build
```bash
# Build production images
docker-compose -f docker-compose.yml build

# Start production services
docker-compose -f docker-compose.yml up -d

# Scale backend if needed
docker-compose up -d --scale backend=3
```

### Service Management
```bash
# View service status
docker-compose ps

# View logs
docker-compose logs [service_name]

# Access container shell
docker-compose exec backend sh
docker-compose exec frontend sh

# Stop all services
docker-compose down
```

## 🔒 Security Features

- **Rate Limiting**: Prevents API abuse with Redis-based limiting
- **CORS Protection**: Configurable cross-origin resource sharing
- **Input Validation**: Sanitized user inputs
- **Error Handling**: Secure error messages without data leakage
- **Environment Variables**: Sensitive data stored in .env files

## 🧪 Testing

### Manual Testing
1. **Create Note**: Navigate to Create page and add a note
2. **Read Notes**: View all notes on Home page
3. **Update Note**: Click on a note to edit
4. **Delete Note**: Remove notes with confirmation
5. **Search**: Use search bar to filter notes
6. **Theme Switch**: Toggle between light/dark themes

### API Testing
```bash
# Test health endpoint
curl http://localhost:4000/health

# Create a note
curl -X POST http://localhost:4000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Note","content":"This is a test"}'

# Get all notes
curl http://localhost:4000/api/notes
```

## 🚨 Troubleshooting

### Common Issues

#### Backend Won't Start
- Check if port 4000 is available
- Verify MongoDB connection string
- Ensure all dependencies are installed
- Check environment variables

#### Frontend Build Fails
- Clear node_modules and reinstall
- Check Node.js version compatibility
- Verify Vite configuration

#### Docker Issues
- Ensure Docker daemon is running
- Check port conflicts
- Verify docker-compose version

### Debug Commands
```bash
# Check backend logs
docker-compose logs backend

# Test database connection
docker-compose exec mongodb mongosh

# Verify Redis connection
docker-compose exec redis redis-cli ping

# Check service health
curl http://localhost:4000/health
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow ESLint configuration
- Use meaningful commit messages
- Test changes locally before pushing
- Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing framework
- **Vite Team** - For the fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **MongoDB** - For the flexible database
- **Express.js** - For the minimal web framework

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/prabhuavula7/paperplane/issues)
- **Discussions**: [GitHub Discussions](https://github.com/prabhuavula7/paperplane/discussions)
- **Email**: prabhuavula7@gmail.com

---

<div align="center">
  <p>Made with ❤️ by Prabhu Kiran Avula</p>
  <p>Built with the MERN Stack</p>
</div>
