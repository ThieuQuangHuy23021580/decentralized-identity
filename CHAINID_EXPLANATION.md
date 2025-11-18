# 🔗 ChainId là gì?

## Định nghĩa

**ChainId** (Chain Identifier) là một số định danh duy nhất để phân biệt các blockchain network khác nhau trong hệ sinh thái Ethereum.

## Vai trò

1. **Phân biệt networks**: Giúp phân biệt giữa mainnet, testnet, và các local networks
2. **Bảo mật**: Ngăn chặn replay attack - transaction được ký cho network này không thể replay trên network khác
3. **MetaMask**: MetaMask sử dụng chainId để tự động chuyển đổi network khi cần
4. **Transaction signing**: ChainId được bao gồm trong transaction signature

## 📋 ChainId của các Networks phổ biến

| Network | ChainId | Mô tả |
|---------|---------|-------|
| **Ethereum Mainnet** | `1` | Network chính thức của Ethereum |
| **Sepolia Testnet** | `11155111` | Ethereum testnet (khuyên dùng) |
| **Goerli Testnet** | `5` | Ethereum testnet (deprecated) |
| **Ganache Local** | `1337` | Local blockchain cho development |
| **Hardhat Local** | `31337` | Hardhat default local network |
| **Polygon** | `137` | Polygon mainnet |
| **BSC (Binance)** | `56` | Binance Smart Chain |

## 🔧 Cấu hình trong Hardhat

Trong file `hardhat.config.js`:

```javascript
export default {
  networks: {
    // Sepolia testnet
    sepolia: {
      url: "https://sepolia.infura.io/v3/YOUR_PROJECT_ID",
      accounts: ["YOUR_PRIVATE_KEY"],
      chainId: 11155111  // ⚠️ QUAN TRỌNG: Phải khớp với network thật
    },
    
    // Ganache local
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: [...],
      chainId: 1337  // Ganache default
    },
    
    // Hardhat local
    hardhat: {
      chainId: 31337  // Hardhat default (tự động nếu không set)
    },
    
    // Mainnet (CẨN THẬN!)
    mainnet: {
      url: "https://mainnet.infura.io/v3/YOUR_PROJECT_ID",
      accounts: ["YOUR_PRIVATE_KEY"],
      chainId: 1
    }
  }
};
```

## ⚠️ Lưu ý quan trọng

### 1. ChainId phải khớp với network thật

```javascript
// ❌ SAI - Sepolia không phải chainId 1337
sepolia: {
  url: "https://sepolia.infura.io/v3/...",
  chainId: 1337  // SAI! Sepolia là 11155111
}

// ✅ ĐÚNG
sepolia: {
  url: "https://sepolia.infura.io/v3/...",
  chainId: 11155111  // ĐÚNG!
}
```

### 2. ChainId trong MetaMask

Khi user connect MetaMask, họ cần chọn đúng network:
- **Sepolia**: ChainId = 11155111
- **Mainnet**: ChainId = 1
- **Local**: ChainId = 1337 (Ganache) hoặc 31337 (Hardhat)

### 3. Nếu không set chainId

Hardhat sẽ tự động detect chainId từ network, nhưng nên set rõ ràng để tránh lỗi.

## 🔍 Cách kiểm tra ChainId

### Từ Hardhat config

ChainId được set trong config sẽ được sử dụng khi deploy.

### Từ Blockchain

Có thể query chainId từ network:

```javascript
// Trong Hardhat script
const network = await ethers.provider.getNetwork();
console.log("ChainId:", network.chainId);
```

### Từ MetaMask

1. Mở MetaMask
2. Xem network đang kết nối
3. Click vào network name để xem ChainId

### Từ Explorer

- Sepolia: https://sepolia.etherscan.io (chainId: 11155111)
- Mainnet: https://etherscan.io (chainId: 1)

## 🛠️ Fix lỗi trong config hiện tại

File `hardhat.config.js` hiện tại có vấn đề:

```javascript
sepolia: {
  url: "https://127.0.0.1:7545",  // ❌ URL này là Ganache local, không phải Sepolia!
  chainId: 1337  // ❌ ChainId này là Ganache, không phải Sepolia!
}
```

**Cần sửa thành:**

```javascript
// Nếu dùng Sepolia
sepolia: {
  url: "https://sepolia.infura.io/v3/YOUR_PROJECT_ID",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 11155111  // ✅ ChainId đúng cho Sepolia
}

// Hoặc nếu dùng Ganache local
ganache: {
  url: "http://127.0.0.1:7545",
  accounts: [...],
  chainId: 1337  // ✅ ChainId đúng cho Ganache
}
```

## 📚 Tài liệu tham khảo

- [EIP-155: Simple replay attack protection](https://eips.ethereum.org/EIP-155)
- [Chainlist.org](https://chainlist.org/) - Danh sách tất cả ChainId
- [Hardhat Network Config](https://hardhat.org/hardhat-runner/docs/config#networks-configuration)


