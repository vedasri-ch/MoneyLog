# MoneyLog - Setup Guide

Simple step-by-step guide to get MoneyLog running on your computer.

## Installation Steps

### Step 1: Get the Code
```bash
# If using Git
git clone <repository-url>
cd moneylog
```

### Step 2: Install Backend
```bash
cd backend
npm install
```

### Step 3: Install Frontend
```bash
cd ../frontend
npm install
```

### Step 4: Setup Environment
```bash
cd ../backend
cp .env.example .env
```

Edit the `.env` file if needed (optional for basic setup).

### Step 5: Start the Application

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

### Step 6: Open in Browser
Go to: http://localhost:3000

## First Time Setup

1. **Create Account**: Click register and create your first user
2. **Choose Currency**: Select your preferred currency
3. **Add Sample Data**: Go to Settings → Generate Sample Data (optional)
4. **Start Tracking**: Add your first transaction!

## Common Commands

### Backend Commands (from backend/ folder)
```bash
npm run dev    # Start development server
npm start      # Start production server
npm test       # Run tests
```

### Frontend Commands (from frontend/ folder)
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```

## Configuration

### Environment Variables (backend/.env)
```env
PORT=5000                    # Backend port
NODE_ENV=development         # Environment mode
JWT_SECRET=your_secret_here  # Change this!
DB_PATH=./src/database/moneylog.db
CORS_ORIGIN=http://localhost:3000
```

### Important Settings
- **JWT_SECRET**: Change this to a random string for security
- **PORT**: Change if port 5000 is already used
- **CORS_ORIGIN**: Update if frontend runs on different port

## Troubleshooting

### Problem: "Port already in use"
**Solution**: Change PORT in backend/.env file

### Problem: "Cannot find module"
**Solution**: Run `npm install` in the correct folder

### Problem: "Database error"
**Solution**: Delete the database file, it will be recreated:
```bash
rm backend/src/database/moneylog.db
```

### Problem: Frontend can't connect to backend
**Solution**: 
1. Make sure backend is running on port 5000
2. Check CORS_ORIGIN in backend/.env matches frontend URL

### Problem: Login doesn't work
**Solution**: 
1. Clear browser data (localStorage)
2. Check JWT_SECRET is set in backend/.env

## Production Deployment

### Build Frontend
```bash
cd frontend
npm run build
```

### Start Backend in Production
```bash
cd backend
NODE_ENV=production npm start
```

### Using Docker (Optional)
```bash
docker-compose up --build
```

## File Structure

```
moneylog/
├── backend/           # Server code
│   ├── src/          # Source files
│   ├── .env          # Configuration
│   └── server.js     # Main server file
├── frontend/         # React app
│   ├── src/          # React components
│   └── public/       # Static files
└── docs/            # Documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login

### Transactions
- `GET /api/transactions` - Get transactions
- `POST /api/transactions` - Add transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Categories & Reports
- `GET /api/categories` - Get categories
- `POST /api/categories` - Add category
- `GET /api/reports/*` - Various reports

## Database

- **Type**: SQLite (file-based)
- **Location**: `backend/src/database/moneylog.db`
- **Backup**: Just copy the .db file
- **Reset**: Delete the .db file and restart backend
