import { ethers } from 'ethers';

// Địa chỉ Smart Contract (sẽ được set sau khi deploy)
const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS || '';
const CONTRACT_ABI = [
  "function register(string memory name, string memory email) public",
  "function verifyUser(address userAddr) public",
  "function grantPermission(address userAddr, string memory permission) public",
  "function revokePermission(address userAddr, string memory permission) public",
  "function getUser(address userAddr) public view returns (string memory, string memory, uint256, bool, bool)",
  "function canLogin(address userAddr) public view returns (bool)",
  "function hasPermission(address userAddr, string memory permission) public view returns (bool)",
  "function isRegistered(address userAddr) public view returns (bool)",
  "function isAdmin(address addr) public view returns (bool)",
  "event UserRegistered(address indexed user, string name, string email)",
  "event UserVerified(address indexed user, address indexed admin)",
  "event PermissionGranted(address indexed user, string permission, address indexed admin)"
];

export interface UserInfo {
  name: string;
  email: string;
  createdAt: number;
  verified: boolean;
  active: boolean;
}

class BlockchainService {
  private provider: ethers.BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;
  private contract: ethers.Contract | null = null;

  async connectWallet(): Promise<string> {
    if (typeof window.ethereum !== 'undefined') {
      this.provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await this.provider.send('eth_requestAccounts', []);
      this.signer = await this.provider.getSigner();
      
      if (CONTRACT_ADDRESS) {
        this.contract = new ethers.Contract(
          CONTRACT_ADDRESS,
          CONTRACT_ABI,
          this.signer
        );
      }
      
      return accounts[0];
    } else {
      throw new Error('MetaMask is not installed. Please install MetaMask to continue.');
    }
  }

  async getCurrentAccount(): Promise<string | null> {
    if (typeof window.ethereum !== 'undefined') {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send('eth_accounts', []);
      return accounts[0] || null;
    }
    return null;
  }

  async register(name: string, email: string): Promise<string> {
    if (!this.contract) {
      throw new Error('Contract not initialized. Please set contract address.');
    }

    const tx = await this.contract.register(name, email);
    await tx.wait();
    return tx.hash;
  }

  async getUser(address: string): Promise<UserInfo> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const result = await this.contract.getUser(address);
    return {
      name: result[0],
      email: result[1],
      createdAt: Number(result[2]),
      verified: result[3],
      active: result[4]
    };
  }

  async canLogin(address: string): Promise<boolean> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    return await this.contract.canLogin(address);
  }

  async hasPermission(address: string, permission: string): Promise<boolean> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    return await this.contract.hasPermission(address, permission);
  }

  async isRegistered(address: string): Promise<boolean> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    try {
      await this.contract.isRegistered(address);
      return true;
    } catch {
      return false;
    }
  }

  async isAdmin(address: string): Promise<boolean> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    return await this.contract.isAdmin(address);
  }

  async verifyUser(userAddress: string): Promise<string> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const tx = await this.contract.verifyUser(userAddress);
    await tx.wait();
    return tx.hash;
  }

  async grantPermission(userAddress: string, permission: string): Promise<string> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const tx = await this.contract.grantPermission(userAddress, permission);
    await tx.wait();
    return tx.hash;
  }

  async revokePermission(userAddress: string, permission: string): Promise<string> {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    const tx = await this.contract.revokePermission(userAddress, permission);
    await tx.wait();
    return tx.hash;
  }

  setContractAddress(address: string) {
    if (this.signer) {
      this.contract = new ethers.Contract(address, CONTRACT_ABI, this.signer);
    }
  }
}

export default new BlockchainService();


