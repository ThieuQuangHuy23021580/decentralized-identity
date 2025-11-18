# 🔧 Hướng dẫn sửa nhanh

## ✅ Đã sửa xong

1. **Dependency conflict**: Đã giảm Hardhat về version 2.22.0 để tương thích
2. **Bảo mật**: Đã xóa private key khỏi application.properties

## 📝 Bước tiếp theo

### 1. Chạy lại npm install

```bash
cd blockchain
npm install
```

Bây giờ sẽ không còn lỗi dependency conflict.

### 2. Tạo file cấu hình local

Tạo file `blockchain/demo/src/main/resources/application-local.properties`:

```properties
# Blockchain Configuration
blockchain.infura.url=https://mainnet.infura.io/v3/2d45de05852c4218b90a370aab3ece13
blockchain.private.key=0x0ed47146df675c03ee948caa85e606cbc308175166089b6bd46d6751ee574268
blockchain.contract.address=0xc1c6EE523c99751A55B95D8Cd6a23d7C1731CdCC
```

**Lưu ý**: File này đã được thêm vào `.gitignore`, sẽ không bị commit.

### 3. Chạy backend

```bash
cd blockchain/demo
mvn spring-boot:run
```

## ⚠️ Lưu ý quan trọng

1. **Đã rotate key chưa?** Nếu bạn đã commit private key lên Git, hãy tạo ví mới và rotate key ngay!

2. **Kiểm tra Git history:**
```bash
git log --all --full-history -- "*application.properties"
```

Nếu thấy private key trong history, cần xóa ngay!

3. **Sử dụng testnet cho development:** Thay vì mainnet, nên dùng Sepolia testnet:
```properties
blockchain.infura.url=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
```

## 🚀 Sẵn sàng chạy

Sau khi hoàn thành các bước trên, bạn có thể:
- Deploy smart contract
- Chạy backend
- Chạy frontend
- Test toàn bộ hệ thống

Xem `SETUP_GUIDE.md` để biết chi tiết hơn!


