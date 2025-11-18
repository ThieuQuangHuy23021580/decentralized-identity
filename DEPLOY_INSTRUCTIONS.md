# 🚀 Hướng dẫn Deploy Smart Contract

## ⚠️ Vấn đề thường gặp

**Lỗi**: `No Hardhat config file found`

**Nguyên nhân**: Đang chạy lệnh từ sai thư mục!

## ✅ Cách sửa

### Bước 1: Chuyển sang thư mục đúng

```bash
# Từ thư mục gốc
cd blockchain

# Hoặc từ frontend
cd ..\blockchain
```

### Bước 2: Kiểm tra config

Đảm bảo file `hardhat.config.js` có network bạn muốn deploy.

### Bước 3: Deploy

```bash
# Deploy lên Sepolia testnet
npx hardhat run scripts/deploy.js --network sepolia

# Deploy lên Ganache local
npx hardhat run scripts/deploy.js --network ganache

# Deploy lên Mainnet (CẨN THẬN!)
npx hardhat run scripts/deploy.js --network mainnet
```

## 🔧 Cấu hình Networks

### Option 1: Sepolia Testnet (Khuyên dùng)

Trong `blockchain/hardhat.config.js`:

```javascript
sepolia: {
  url: "https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 11155111
}
```

**Deploy:**
```bash
cd blockchain
npx hardhat run scripts/deploy.js --network sepolia
```

### Option 2: Mainnet (CẢNH BÁO!)

⚠️ **CHỈ deploy lên mainnet khi đã test kỹ!** Tốn phí ETH thật!

Thêm vào `hardhat.config.js`:

```javascript
mainnet: {
  url: "https://mainnet.infura.io/v3/YOUR_INFURA_PROJECT_ID",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 1
}
```

**Deploy:**
```bash
cd blockchain
npx hardhat run scripts/deploy.js --network mainnet
```

### Option 3: Ganache Local

```javascript
ganache: {
  url: "http://127.0.0.1:7545",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 1337
}
```

**Deploy:**
```bash
# Đảm bảo Ganache đang chạy trước!
cd blockchain
npx hardhat run scripts/deploy.js --network ganache
```

## 📋 Checklist trước khi deploy

- [ ] Đã chuyển sang thư mục `blockchain`
- [ ] Đã cấu hình network trong `hardhat.config.js`
- [ ] Đã set đúng Infura URL (nếu dùng testnet/mainnet)
- [ ] Đã set private key
- [ ] Đã có ETH trong ví (cho gas fee)
- [ ] Đã kiểm tra network name trong lệnh deploy

## 🎯 Ví dụ đầy đủ

### 1. Cấu hình Sepolia

```javascript
// blockchain/hardhat.config.js
export default {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: "https://sepolia.infura.io/v3/abc123...",
      accounts: ["your_private_key_without_0x"],
      chainId: 11155111
    }
  }
};
```

### 2. Deploy

```bash
# Chuyển sang thư mục blockchain
cd D:\SUBJECT\BLOCKCHAIN\decentralized-identity\blockchain

# Deploy
npx hardhat run scripts/deploy.js --network sepolia
```

### 3. Output

Sẽ thấy:
```
🚀 Deploying IdentityManager contract...
✅ IdentityManager contract deployed successfully!
📍 Contract Address: 0x...
```

### 4. Lưu contract address

Copy address và cập nhật:
- Backend: `application-local.properties`
- Frontend: `.env`

## ⚠️ Lưu ý quan trọng

1. **Luôn deploy từ thư mục `blockchain`**
2. **Kiểm tra network name** trong config khớp với `--network`
3. **Sepolia cho testing, Mainnet cho production**
4. **Mainnet tốn phí thật - CẨN THẬN!**

## 🔍 Troubleshooting

### Lỗi: "No Hardhat config file found"
**Giải pháp**: Chuyển sang thư mục `blockchain`

### Lỗi: "Network mainnet doesn't exist"
**Giải pháp**: Thêm network "mainnet" vào `hardhat.config.js`

### Lỗi: "Insufficient funds"
**Giải pháp**: Nạp ETH vào ví (hoặc Sepolia ETH cho testnet)

### Lỗi: "Invalid chain ID"
**Giải pháp**: Kiểm tra `chainId` khớp với network


