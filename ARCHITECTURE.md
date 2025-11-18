# Kiến trúc Hệ thống

## 📐 Tổng quan

Hệ thống Identity Management được xây dựng theo kiến trúc 3-tier:

```
┌─────────────────┐
│   Frontend      │  ReactJS + MetaMask
│   (React)       │  Port 3000
└────────┬────────┘
         │
         │ HTTP/REST API
         │
┌────────▼────────┐
│   Backend       │  Spring Boot + web3j
│   (Java)        │  Port 8080
└────────┬────────┘
         │
         │ JSON-RPC
         │
┌────────▼────────┐
│   Blockchain    │  Ethereum (Sepolia)
│   (Smart        │  Smart Contract
│    Contract)    │
└─────────────────┘
```

## 🔗 Luồng dữ liệu

### 1. Đăng ký (Register)

```
User (MetaMask)
  │
  ├─► Frontend: Nhập thông tin (name, email)
  │
  ├─► MetaMask: Ký transaction
  │
  ├─► Blockchain: Gọi register() function
  │
  └─► Smart Contract: Lưu identity vào blockchain
```

### 2. Đăng nhập (Login)

```
User
  │
  ├─► Frontend: Connect MetaMask → Lấy address
  │
  ├─► Backend API: POST /api/login { address }
  │
  ├─► BlockchainService: Gọi canLogin(address)
  │
  ├─► Smart Contract: Kiểm tra verified && active
  │
  └─► Backend: Trả về user info + isAdmin
```

### 3. Verify User (Admin)

```
Admin (MetaMask)
  │
  ├─► Frontend: Nhập user address
  │
  ├─► MetaMask: Ký transaction
  │
  ├─► Blockchain: Gọi verifyUser(address)
  │
  └─► Smart Contract: Set verified = true
```

### 4. Grant Permission (Admin)

```
Admin (MetaMask)
  │
  ├─► Frontend: Nhập user address + permission
  │
  ├─► MetaMask: Ký transaction
  │
  ├─► Blockchain: Gọi grantPermission(address, permission)
  │
  └─► Smart Contract: Set permission mapping
```

## 🏗️ Component Details

### Smart Contract (`IdentityManager.sol`)

**Storage:**
- `mapping(address => User)` - Lưu thông tin user
- `mapping(address => bool) isAdmin` - Quản lý admin
- `mapping(address => bool) isRegistered` - Kiểm tra đăng ký
- `address[] registeredAddresses` - Danh sách địa chỉ đã đăng ký

**Events:**
- `UserRegistered` - Khi user đăng ký
- `UserVerified` - Khi admin verify
- `PermissionGranted` - Khi cấp quyền

### Backend (`BlockchainService.java`)

**Responsibilities:**
- Kết nối tới Ethereum node qua web3j
- Gọi read-only functions (view/pure)
- Cung cấp REST API cho frontend

**API Endpoints:**
- `GET /api/hello` - Health check
- `POST /api/login` - Login với address
- `GET /api/user/{address}` - Lấy user info
- `GET /api/user/{address}/permission/{permission}` - Check permission
- `GET /api/user/{address}/registered` - Check registered
- `GET /api/admin/{address}` - Check admin
- `POST /api/contract/address` - Set contract address

### Frontend (`App.tsx`)

**Components:**
- Wallet connection (MetaMask)
- User registration form
- Login button
- User info display
- Admin panel (verify, grant permission)

**Services:**
- `blockchain.ts` - Tương tác trực tiếp với smart contract qua ethers.js
- `api.ts` - Gọi REST API của backend

## 🔐 Security Model

### Transaction Signing
- **Read operations** (view/pure): Gọi trực tiếp, không cần ký
- **Write operations**: Phải ký qua MetaMask
  - User tự ký transaction của mình
  - Backend không bao giờ giữ private key của user

### Access Control
- **Admin functions**: Chỉ admin mới gọi được (modifier onlyAdmin)
- **User functions**: Ai cũng có thể gọi
- **Verification**: Admin verify trước khi user có thể login

### Data Storage
- **On-chain**: Identity data, permissions, admin list
- **Off-chain**: Không lưu sensitive data

## 🔄 Transaction Flow

### Write Transaction (MetaMask)

```
1. User clicks action (Register/Verify/Grant)
2. Frontend prepares transaction
   - Contract address
   - Function name + parameters
   - Estimated gas
3. MetaMask pops up
   - User reviews transaction
   - User approves/rejects
4. If approved:
   - Transaction sent to network
   - Wait for confirmation
   - Update UI with result
```

### Read Operation (No Signing)

```
1. Frontend calls Backend API
2. Backend calls Smart Contract (view function)
3. No transaction, no gas fee
4. Return result immediately
```

## 📊 Data Flow Example

### Scenario: User muốn đăng nhập

```
1. User opens frontend
   └─► Frontend checks MetaMask connection

2. User connects MetaMask
   └─► Frontend gets: address = "0x123..."

3. User clicks "Login"
   └─► Frontend calls: POST /api/login { address: "0x123..." }

4. Backend receives request
   └─► BlockchainService.canLogin("0x123...")
       └─► web3j calls: contract.canLogin("0x123...")
           └─► Smart Contract checks:
               - isRegistered["0x123..."] == true?
               - users["0x123..."].verified == true?
               - users["0x123..."].active == true?
               └─► Returns: true/false

5. If canLogin == true
   └─► Backend calls: getUser("0x123...")
       └─► Returns: { name, email, verified, active }
   └─► Backend calls: isAdmin("0x123...")
       └─► Returns: true/false

6. Backend responds:
   {
     success: true,
     user: { ... },
     isAdmin: false
   }

7. Frontend displays user info
```

## 🎯 Design Decisions

### Why MetaMask for signing?
- User tự kiểm soát private key
- Không cần backend lưu credentials
- Standard trong Web3 ecosystem

### Why Backend API?
- Validation và error handling tập trung
- Có thể cache data nếu cần
- Dễ dàng monitor và log

### Why Smart Contract?
- Immutable identity storage
- Transparent permission management
- Decentralized verification

## 🔮 Future Enhancements

1. **IPFS Integration**: Lưu metadata off-chain
2. **Multi-signature**: Require multiple admins để verify
3. **Token-based**: Sử dụng ERC-20 tokens cho permissions
4. **Privacy**: Sử dụng zero-knowledge proofs
5. **Mobile App**: React Native version


