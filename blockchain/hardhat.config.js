import "@nomicfoundation/hardhat-toolbox";

/** @type import('hardhat/config').HardhatUserConfig */
export default {
  solidity: "0.8.20",
  defaultNetwork: "ganache",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      // ⚠️ Dùng private key được tạo sẵn từ Ganache UI/CLI
      accounts: ["YOUR_GANACHE_PRIVATE_KEY_HERE"],
      chainId: 1337
    }
  }
};
