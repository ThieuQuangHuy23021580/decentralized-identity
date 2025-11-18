# 🔗 ChainId - Hướng dẫn nhanh

## ChainId là gì?

**ChainId** là số định danh để phân biệt các blockchain networks khác nhau.

## 📋 ChainId phổ biến

| Network | ChainId | Mục đích |
|---------|---------|----------|
| Ethereum Mainnet | `1` | Production |
| Sepolia Testnet | `11155111` | Testing (khuyên dùng) |
| Ganache Local | `1337` | Development local |
| Hardhat Local | `31337` | Development local |

## ⚠️ Vấn đề trong config hiện tại

File `hardhat.config.js` đang có **sai lệch**:

```javascript
sepolia: {
  url: "https://127.0.0.1:7545",  // ❌ Đây là Ganache local, không phải Sepolia!
  chainId: 1337                    // ❌ ChainId của Ganache, không phải Sepolia!
}
```

## ✅ Cách sửa

### Option 1: Dùng Sepolia Testnet (Khuyên dùng)

```javascript
sepolia: {
  url: "https://sepolia.infura.io/v3/YOUR_PROJECT_ID",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 11155111  // ✅ Đúng cho Sepolia
}
```

### Option 2: Dùng Ganache Local

```javascript
ganache: {
  url: "http://127.0.0.1:7545",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 1337  // ✅ Đúng cho Ganache
}
```

### Option 3: Dùng Mainnet (CẨN THẬN!)

```javascript
mainnet: {
  url: "https://mainnet.infura.io/v3/YOUR_PROJECT_ID",
  accounts: ["YOUR_PRIVATE_KEY"],
  chainId: 1  // ✅ Đúng cho Mainnet
}
```

## 🎯 Rule vàng

**ChainId phải khớp với network bạn đang kết nối!**

- Sepolia URL → ChainId: 11155111
- Ganache URL → ChainId: 1337
- Mainnet URL → ChainId: 1

## 🔍 Cách kiểm tra

1. **Xem network trong MetaMask**: ChainId sẽ hiển thị
2. **Query từ code**: `await provider.getNetwork()`
3. **Xem trên Explorer**: Sepolia = 11155111, Mainnet = 1

Xem `CHAINID_EXPLANATION.md` để biết chi tiết hơn!


