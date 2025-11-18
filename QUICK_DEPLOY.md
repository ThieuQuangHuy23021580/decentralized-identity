# ⚡ Quick Deploy Guide

## ❌ Lỗi bạn gặp

```
Error HHE3: No Hardhat config file found.
```

**Nguyên nhân**: Bạn đang ở thư mục `frontend`, nhưng Hardhat config ở thư mục `blockchain`!

## ✅ Cách sửa

### Bước 1: Chuyển sang thư mục đúng

```bash
# Từ frontend, chuyển về blockchain
cd ..\blockchain

# Hoặc từ thư mục gốc
cd blockchain
```

### Bước 2: Deploy

```bash
# Deploy lên Sepolia testnet (khuyên dùng)
npx hardhat run scripts/deploy.js --network sepolia

# Deploy lên Mainnet (⚠️ CẨN THẬN - tốn phí thật!)
npx hardhat run scripts/deploy.js --network mainnet
```

## 📋 Checklist nhanh

Trước khi deploy, đảm bảo:

- [x] Đã chuyển sang thư mục `blockchain`
- [ ] Đã cấu hình network trong `hardhat.config.js`
- [ ] Đã set Infura URL và private key
- [ ] Đã có ETH trong ví (cho gas fee)
- [ ] Network name trong lệnh khớp với config

## ⚠️ Cảnh báo Mainnet

Nếu deploy lên **mainnet**:
- ⚠️ Tốn phí ETH **THẬT** (không phải testnet)
- ⚠️ Transaction không thể hoàn tác
- ⚠️ Nên test trên Sepolia trước!

**Khuyên dùng**: Deploy lên Sepolia testnet trước để test!

## 🎯 Ví dụ đầy đủ

```bash
# 1. Chuyển sang thư mục blockchain
cd D:\SUBJECT\BLOCKCHAIN\decentralized-identity\blockchain

# 2. Deploy lên Sepolia (testnet - miễn phí)
npx hardhat run scripts/deploy.js --network sepolia

# 3. Copy contract address từ output
# 4. Cập nhật vào backend và frontend config
```

## 📝 Lưu ý về config hiện tại

Config hiện tại có network `mainnet`, nhưng cần:
1. Thay `YOUR_INFURA_PROJECT_ID` bằng Project ID thật
2. Thay `YOUR_PRIVATE_KEY_HERE` bằng private key thật

Sau đó mới có thể deploy thành công!


