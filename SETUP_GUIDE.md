# Hướng dẫn Setup Chi tiết

## 📋 Yêu cầu hệ thống

- Node.js v16+ và npm
- Java JDK 17+
- Maven 3.6+
- MetaMask browser extension
- **Ganache** (CLI hoặc UI) để chạy local blockchain

## 🔧 Bước 1: Cài đặt Dependencies

### Smart Contract
```bash
cd blockchain
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### Backend
Backend sử dụng Maven, dependencies sẽ được tự động tải khi build.

## 🔐 Bước 2: Cấu hình Ganache Local

1. Cài đặt Ganache: https://trufflesuite.com/ganache/
2. Khởi động blockchain local (mặc định RPC `http://127.0.0.1:7545`, chainId `1337`)
3. Lấy private key từ Ganache (Settings → Accounts → Export Private Key)
4. Cập nhật `blockchain/hardhat.config.js` với thông tin private key vừa lấy (đã preset sẵn cấu hình ganache)

## 🚀 Bước 3: Deploy Smart Contract

```bash
cd blockchain

# Deploy lên Sepolia testnet
npx hardhat run scripts/deploy.js --network ganache

# (Tùy chọn) Nếu muốn deploy testnet
# npx hardhat run scripts/deploy.js --network sepolia
```

**Lưu ý**: Lưu lại contract address từ output để dùng cho backend và frontend.

## 🔧 Bước 4: Cấu hình Backend

1. Tạo file cấu hình:
```bash
cd blockchain/demo
cp src/main/resources/application-local.properties.example \
   src/main/resources/application-local.properties
```

2. Chỉnh sửa `application-local.properties`:
```properties
blockchain.infura.url=http://127.0.0.1:7545
blockchain.private.key=GANACHE_PRIVATE_KEY
blockchain.contract.address=YOUR_DEPLOYED_CONTRACT_ADDRESS
```

3. Chạy backend:
```bash
mvn spring-boot:run
```

Backend sẽ chạy tại http://localhost:8080

Kiểm tra kết nối:
```bash
curl http://localhost:8080/api/hello
```

## 🎨 Bước 5: Cấu hình Frontend

1. Tạo file `.env`:
```bash
cd frontend
cp .env.example .env
```

2. Chỉnh sửa `.env`:
```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
```

3. Chạy frontend:
```bash
npm start
```

Frontend sẽ tự động mở tại http://localhost:3000

## ✅ Bước 6: Sử dụng hệ thống

### Cho User

1. Mở ứng dụng và click "Connect MetaMask"
2. Chọn account và chấp nhận kết nối
3. Set Contract Address (nếu chưa set trong .env)
4. Đăng ký danh tính:
   - Điền Name và Email
   - Click "Register on Blockchain"
   - Xác nhận transaction trên MetaMask
5. Đợi Admin verify
6. Sau khi được verify, click "Login"

### Cho Admin

1. Connect với account admin (account deploy contract)
2. Sẽ tự động hiển thị Admin Panel
3. Verify User:
   - Nhập địa chỉ ví của user cần verify
   - Click "Verify User"
   - Xác nhận transaction
4. Grant Permission:
   - Nhập địa chỉ user
   - Chọn permission (read, write, delete, admin)
   - Click "Grant Permission"

## 🐛 Troubleshooting

### MetaMask không kết nối được
- Đảm bảo MetaMask extension đã cài đặt
- Kiểm tra network đang kết nối (Ganache local)
- Refresh trang và thử lại

### Backend không kết nối blockchain
- Kiểm tra RPC URL (`http://127.0.0.1:7545`)
- Kiểm tra private key format (64 ký tự hex, có hoặc không có 0x đều được web3j xử lý)
- Kiểm tra contract address đã đúng chưa

### Transaction failed
- Đảm bảo Ganache vẫn đang chạy
- Kiểm tra số dư tài khoản trong Ganache
- Kiểm tra contract address đã đúng chưa

### Frontend không gọi được API
- Kiểm tra backend đang chạy tại port 8080
- Kiểm tra CORS settings
- Kiểm tra `.env` file có đúng API URL không

## 📝 Notes

- **Private Key**: Không bao giờ commit vào git. Sử dụng environment variables
- **Gas Fees**: Mỗi transaction cần trả phí gas (trên Ganache là token ảo)
- **Testnet**: Khi cần tích hợp mạng public (Sepolia/Mainnet) hãy tạo config riêng và đảm bảo có ETH/testnet ETH
- **Contract Address**: Sau khi deploy, địa chỉ contract không đổi (immutable)

## 🔄 Workflow Development

1. Test Smart Contract trên Ganache local
2. Sau khi ổn định mới cân nhắc deploy lên testnet/mainnet
3. Update contract address trong backend và frontend
4. Test toàn bộ flow (register -> verify -> login)
5. Deploy production khi sẵn sàng


