# ⚠️ CẢNH BÁO BẢO MẬT

## Vấn đề nghiêm trọng!

Bạn đã đặt **PRIVATE KEY** và **INFURA PROJECT ID** trực tiếp trong file `application.properties`. 

Điều này **CỰC KỲ NGUY HIỂM** vì:

1. ❌ File `application.properties` có thể bị commit lên Git
2. ❌ Private key bị lộ = Mất toàn bộ tài sản trong ví
3. ❌ Infura Project ID bị lộ = Tốn phí API

## 🔐 Giải pháp đúng

### Option 1: Sử dụng Environment Variables (Khuyến nghị)

Chỉnh sửa `application.properties`:

```properties
blockchain.infura.url=${INFURA_URL}
blockchain.private.key=${PRIVATE_KEY}
blockchain.contract.address=${CONTRACT_ADDRESS}
```

Set environment variables:
```bash
# Windows (CMD)
set INFURA_URL=https://mainnet.infura.io/v3/2d45de05852c4218b90a370aab3ece13
set PRIVATE_KEY=0x0ed47146df675c03ee948caa85e606cbc308175166089b6bd46d6751ee574268
set CONTRACT_ADDRESS=0xc1c6EE523c99751A55B95D8Cd6a23d7C1731CdCC

# Windows (PowerShell)
$env:INFURA_URL="https://mainnet.infura.io/v3/2d45de05852c4218b90a370aab3ece13"
$env:PRIVATE_KEY="0x0ed47146df675c03ee948caa85e606cbc308175166089b6bd46d6751ee574268"
$env:CONTRACT_ADDRESS="0xc1c6EE523c99751A55B95D8Cd6a23d7C1731CdCC"
```

### Option 2: Sử dụng application-local.properties (Hiện tại)

1. **KHÔNG** chỉnh sửa `application.properties`
2. Tạo file `application-local.properties` (đã có sẵn)
3. Copy thông tin vào `application-local.properties`
4. **Đảm bảo** file này được thêm vào `.gitignore`

```properties
# application-local.properties
blockchain.infura.url=https://mainnet.infura.io/v3/2d45de05852c4218b90a370aab3ece13
blockchain.private.key=0x0ed47146df675c03ee948caa85e606cbc308175166089b6bd46d6751ee574268
blockchain.contract.address=0xc1c6EE523c99751A55B95D8Cd6a23d7C1731CdCC
```

## 🚨 Hành động ngay lập tức

1. **Xóa** thông tin nhạy cảm khỏi `application.properties`
2. **Rotate** private key (tạo ví mới) nếu đã commit lên Git
3. **Kiểm tra** Git history xem đã commit chưa
4. **Xác nhận** `.gitignore` có chứa `application-local.properties`

## 📝 Kiểm tra Git

```bash
# Xem file nào đã commit
git status

# Xem lịch sử commit
git log --all --full-history -- "*application.properties"

# Nếu đã commit, xóa khỏi history (cẩn thận!)
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch blockchain/demo/src/main/resources/application.properties" \
  --prune-empty --tag-name-filter cat -- --all
```

## ✅ Checklist bảo mật

- [ ] Private key không có trong code
- [ ] Private key không có trong Git
- [ ] Sử dụng environment variables hoặc file local
- [ ] File local được thêm vào `.gitignore`
- [ ] Đã rotate key nếu đã lộ
- [ ] Đã kiểm tra Git history

## 💡 Best Practices

1. **Luôn** sử dụng environment variables cho production
2. **Luôn** sử dụng ví riêng cho development
3. **Không bao giờ** commit private key lên Git
4. **Không bao giờ** share private key với ai
5. **Kiểm tra** `.gitignore` trước khi commit
6. **Sử dụng** testnet cho development, không dùng mainnet

## 🔄 Cách sửa ngay

1. Xóa thông tin nhạy cảm khỏi `application.properties`
2. Restore file về version an toàn
3. Sử dụng `application-local.properties` hoặc environment variables

```properties
# application.properties - VERSION AN TOÀN
spring.application.name=demo
server.port=8080

# Blockchain Configuration
blockchain.infura.url=${INFURA_URL:}
blockchain.private.key=${PRIVATE_KEY:}
blockchain.contract.address=${CONTRACT_ADDRESS:}
```


