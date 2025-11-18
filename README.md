# Blockchain Identity Management System

Hệ thống xác minh danh tính và phân quyền dựa trên blockchain Ethereum.

## 🎯 Mục tiêu

Xây dựng hệ thống quản lý danh tính phi tập trung, nơi:
- Mỗi người dùng có một định danh (ID) lưu trữ trên blockchain
- Khi đăng nhập, hệ thống xác minh qua smart contract thay vì database truyền thống
- Admin có thể xác minh danh tính và cấp quyền truy cập

## 🏗️ Kiến trúc

### 1. Smart Contract (Solidity)
- **File**: `blockchain/contracts/IdentityManager.sol`
- **Nền tảng**: Ganache local (Ethereum dev chain). Có thể mở rộng sang testnet/mainnet sau.
- **Chức năng**:
  - Chuẩn **ERC721 Soulbound NFT**: mỗi người dùng tương ứng một token danh tính không chuyển nhượng
  - Đăng ký danh tính người dùng
  - Xác minh danh tính (Admin)
  - Quản lý quyền truy cập
  - Kiểm tra đăng nhập

### 2. Backend (Java Spring Boot)
- **Thư mục**: `blockchain/demo/`
- **Thư viện**: web3j để kết nối blockchain
- **API Endpoints**:
  - `POST /api/login` - Đăng nhập
  - `GET /api/user/{address}` - Lấy thông tin user
  - `GET /api/user/{address}/permission/{permission}` - Kiểm tra quyền
  - `POST /api/contract/address` - Set contract address

### 3. Frontend (ReactJS + MetaMask)
- **Thư mục**: `frontend/`
- **Chức năng**:
  - Kết nối MetaMask
  - Đăng ký danh tính
  - Đăng nhập
  - Admin panel (verify user, grant permission)

## 🚀 Hướng dẫn Setup

### Prerequisites

- Node.js (v16+)
- Java JDK 17+
- Maven 3.6+
- MetaMask extension
- **Ganache** (CLI hoặc UI) để chạy local blockchain

### 1. Deploy Smart Contract

```bash
cd blockchain

# Install dependencies
npm install

# Start Ganache (CLI hoặc UI) ở http://127.0.0.1:7545
# Lấy private key từ Ganache và cập nhật hardhat.config.js

# Deploy contract lên Ganache local
npx hardhat run scripts/deploy.js --network ganache
```

Sau khi deploy, lưu lại contract address.

### 2. Setup Backend

```bash
cd blockchain/demo

# Tạo file application-local.properties
cp src/main/resources/application-local.properties.example \
   src/main/resources/application-local.properties
```

Chỉnh sửa `application-local.properties`:
```properties
blockchain.infura.url=http://127.0.0.1:7545
blockchain.private.key=GANACHE_PRIVATE_KEY
blockchain.contract.address=YOUR_DEPLOYED_CONTRACT_ADDRESS
```

Chạy backend:
```bash
mvn spring-boot:run
```

Backend sẽ chạy tại http://localhost:8080

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Tạo file .env
cp .env.example .env
```

Chỉnh sửa `.env`:
```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
```

Chạy frontend:
```bash
npm start
```

Frontend sẽ chạy tại http://localhost:3000

## 📖 Sử dụng

### 1. User Flow

1. **Connect MetaMask**: Click "Connect MetaMask" và chấp nhận kết nối
2. **Set Contract Address**: Nhập địa chỉ contract đã deploy
3. **Register**: Điền thông tin và đăng ký trên blockchain
4. **Wait for Verification**: Admin cần verify tài khoản
5. **Login**: Sau khi được verify, có thể đăng nhập

### 2. Admin Flow

1. Connect với địa chỉ admin
2. Access Admin Panel
3. Verify users: Nhập địa chỉ user và verify
4. Grant permissions: Cấp quyền cho users

## 🔐 Smart Contract Functions

### User Functions
- `register(string name, string email)` - Đăng ký danh tính
- `getUser(address)` - Lấy thông tin user
- `canLogin(address)` - Kiểm tra có thể đăng nhập

### Admin Functions
- `verifyUser(address)` - Xác minh user
- `grantPermission(address, string)` - Cấp quyền
- `revokePermission(address, string)` - Thu hồi quyền
- `addAdmin(address)` - Thêm admin

## 📝 API Documentation

### POST /api/login
```json
{
  "address": "0x..."
}
```

### GET /api/user/{address}
Trả về thông tin user

### GET /api/user/{address}/permission/{permission}
Kiểm tra quyền của user

## 🛠️ Tech Stack

- **Smart Contract**: Solidity 0.8.20
- **Deployment**: Hardhat
- **Backend**: Java 17, Spring Boot 3.5.7, web3j 4.9.4
- **Frontend**: React 18, TypeScript, ethers.js 6.7.1
- **Blockchain**: Ethereum (Ganache local dev chain)

## ⚠️ Lưu ý

1. **Private Key**: Không bao giờ commit private key vào git
2. **Network**: Sử dụng Ganache local cho development (có thể mở rộng sang Sepolia/Mainnet nếu cần)
3. **Gas Fees**: Các transaction trên blockchain cần trả phí gas
4. **MetaMask**: Cần cài đặt MetaMask extension để sử dụng

## 📚 Tài liệu tham khảo

- [Hardhat Documentation](https://hardhat.org/docs)
- [web3j Documentation](https://docs.web3j.io/)
- [ethers.js Documentation](https://docs.ethers.org/)
- [Ganache](https://trufflesuite.com/ganache/)

## 📄 License

MIT


