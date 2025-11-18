# Identity Manager Frontend

Frontend React application for blockchain-based identity management system.

## Features

- Connect MetaMask wallet
- Register identity on blockchain
- Login with blockchain verification
- Admin panel for user verification and permission management

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
- `REACT_APP_API_URL`: Backend API URL (default: http://localhost:8080/api)
- `REACT_APP_CONTRACT_ADDRESS`: Deployed smart contract address

4. Start the application:
```bash
npm start
```

The app will open at http://localhost:3000

## Requirements

- MetaMask browser extension installed
- Backend API running on port 8080
- Smart contract deployed and address configured


