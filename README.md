

## Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or Atlas URI)
- Redis (Running locally or Cloud URI)

## Setup Instructions

### 1. Backend Server
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job_importer
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
MAX_CONCURRENCY=5
BATCH_SIZE=50
```

Start the server and worker:
```bash
# Terminal 1: API Server
npm run dev

# Terminal 2: Background Worker
npm run worker
```

### 2. Frontend Client
```bash
cd client
npm install
```

Create a `.env.local` file in the `client` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm run dev
```

Visit `http://localhost:3000` to access the dashboard.

## Documentation
See [docs/architecture.md](docs/architecture.md) for detailed system design and architectural decisions.

## Proejct Structure

Here is how the folders are setup:

/client
 - /app
 - /componets
 - /lib

/server
  /src
     /config
     /controlers
     /models
     /rotues
     /services
     /utils
     /wokrers

