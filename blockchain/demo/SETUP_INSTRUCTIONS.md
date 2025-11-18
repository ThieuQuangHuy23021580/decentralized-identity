# Hướng dẫn Setup Blockchain Service

## Bước 1: Lấy Infura Project ID

1. Truy cập: https://infura.io
2. Đăng ký tài khoản miễn phí
3. Tạo project mới:
   - Nhấn "Create New Key"
   - Chọn "Web3 API (Formerly Ethereum)"
   - Đặt tên project: "Decentralized Identity"
   - Chọn mạng: Sepolia (testnet)
4. Sao chép **PROJECT ID**

## Bước 2: Lấy Private Key

### Option A: Từ MetaMask (Khuyên dùng)

1. Cài đặt MetaMask: https://metamask.io
2. Tạo ví mới hoặc import ví
3. Chuyển sang mạng **Sepolia Test Network**
4. Lấy private key:
   - Nhấn 3 chấm → Account Details → Export Private Key
   - Nhập password → Sao chép private key (KHÔNG có prefix 0x)

### Option B: Tạo ví mới bằng Web3j

```java
// Chạy code này để tạo ví mới
ECKeyPair keyPair = Keys.createEcKeyPair();
String privateKey = keyPair.getPrivateKey().toString(16);
String address = "0x" + Keys.getAddress(keyPair);
```

## Bước 3: Lấy Sepolia ETH (test token)

1. Truy cập: https://sepoliafaucet.com
2. Dán địa chỉ ví của bạn
3. Nhận 0.5 SepoliaETH miễn phí

## Bước 4: Cấu hình Application

1. Copy file mẫu:
   ```bash
   cd src/main/resources
   copy application-local.properties.example application-local.properties
   ```

2. Mở file `application-local.properties` và điền thông tin:
   ```properties
   INFURA_PROJECT_ID=abc123...  # Project ID từ Infura
   PRIVATE_KEY=1234567890...     # Private key từ MetaMask (KHÔNG có 0x)
   ```

3. Khởi động lại ứng dụng

## ⚠️ LƯU Ý BẢO MẬT

- ✅ File `application-local.properties` đã được thêm vào `.gitignore`
- ❌ **KHÔNG BAO GIỜ** commit private key lên Git
- ❌ **KHÔNG BAO GIỜ** share private key với ai
- ✅ Sử dụng ví riêng cho development, không dùng ví chính
- ✅ Chỉ dùng testnet (Sepolia) cho development

## Kiểm tra

Sau khi cấu hình xong, test endpoint:
```
GET http://localhost:8080/api/hello
```

Nếu thấy "Blockchain backend connected!" là thành công!

