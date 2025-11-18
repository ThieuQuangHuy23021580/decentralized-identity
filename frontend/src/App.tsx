import React, { useState, useEffect } from 'react';
import './App.css';
import blockchainService, { UserInfo } from './services/blockchain';
import { identityAPI } from './services/api';

declare global {
  interface Window {
    ethereum: any;
  }
}

function App() {
  const [account, setAccount] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info', text: string } | null>(null);

  // Form states
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [contractAddress, setContractAddress] = useState('');
  const [verifyAddress, setVerifyAddress] = useState('');
  const [permissionAddress, setPermissionAddress] = useState('');
  const [permission, setPermission] = useState('read');

  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    try {
      const currentAccount = await blockchainService.getCurrentAccount();
      if (currentAccount) {
        setAccount(currentAccount);
        await loadUserInfo(currentAccount);
      }
    } catch (error: any) {
      showMessage('error', error.message);
    }
  };

  const connectWallet = async () => {
    try {
      setLoading(true);
      const address = await blockchainService.connectWallet();
      setAccount(address);
      await loadUserInfo(address);
      showMessage('success', 'Wallet connected successfully!');
    } catch (error: any) {
      showMessage('error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadUserInfo = async (address: string) => {
    try {
      setLoading(true);
      
      // Check if registered on blockchain
      const registeredCheck = await identityAPI.isRegistered(address);
      setIsRegistered(registeredCheck.registered);

      if (registeredCheck.registered) {
        // Get user info
        const userData = await identityAPI.getUser(address);
        if (userData.success) {
          setUserInfo(userData.user);
        }

        // Check if admin
        const adminCheck = await identityAPI.isAdmin(address);
        setIsAdmin(adminCheck.isAdmin);
      }
    } catch (error: any) {
      console.error('Error loading user info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!account) {
      showMessage('error', 'Please connect your wallet first');
      return;
    }

    try {
      setLoading(true);
      const response = await identityAPI.login(account);
      
      if (response.success) {
        setUserInfo(response.user || null);
        setIsAdmin(response.isAdmin || false);
        showMessage('success', 'Login successful!');
      } else {
        showMessage('error', response.message);
      }
    } catch (error: any) {
      showMessage('error', 'Login failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!account) {
      showMessage('error', 'Please connect your wallet first');
      return;
    }

    if (!registerName || !registerEmail) {
      showMessage('error', 'Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      const txHash = await blockchainService.register(registerName, registerEmail);
      showMessage('success', `Registration successful! Transaction: ${txHash}`);
      setRegisterName('');
      setRegisterEmail('');
      
      // Wait a bit for transaction to be mined, then reload
      setTimeout(() => {
        loadUserInfo(account);
      }, 3000);
    } catch (error: any) {
      showMessage('error', 'Registration failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyUser = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!verifyAddress) {
      showMessage('error', 'Please enter user address');
      return;
    }

    try {
      setLoading(true);
      const txHash = await blockchainService.verifyUser(verifyAddress);
      showMessage('success', `User verified! Transaction: ${txHash}`);
      setVerifyAddress('');
    } catch (error: any) {
      showMessage('error', 'Verification failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGrantPermission = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!permissionAddress || !permission) {
      showMessage('error', 'Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      const txHash = await blockchainService.grantPermission(permissionAddress, permission);
      showMessage('success', `Permission granted! Transaction: ${txHash}`);
      setPermissionAddress('');
      setPermission('read');
    } catch (error: any) {
      showMessage('error', 'Failed to grant permission: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSetContractAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contractAddress) {
      showMessage('error', 'Please enter contract address');
      return;
    }

    try {
      setLoading(true);
      const response = await identityAPI.setContractAddress(contractAddress);
      blockchainService.setContractAddress(contractAddress);
      showMessage('success', 'Contract address updated!');
      setContractAddress('');
    } catch (error: any) {
      showMessage('error', 'Failed to set contract address: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error' | 'info', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>🔐 Blockchain Identity Manager</h1>
          <div className="wallet-info">
            {account ? (
              <>
                <span className="address">{account}</span>
                <button className="btn btn-secondary" onClick={() => window.location.reload()}>
                  Disconnect
                </button>
              </>
            ) : (
              <button className="btn btn-primary" onClick={connectWallet} disabled={loading}>
                {loading ? 'Connecting...' : 'Connect MetaMask'}
              </button>
            )}
          </div>
        </div>

        {message && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        {/* Set Contract Address */}
        <div className="card">
          <h2>Contract Configuration</h2>
          <form onSubmit={handleSetContractAddress}>
            <div className="form-group">
              <label>Contract Address (set after deployment)</label>
              <input
                type="text"
                value={contractAddress}
                onChange={(e) => setContractAddress(e.target.value)}
                placeholder="0x..."
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              Set Contract Address
            </button>
          </form>
        </div>

        {account && (
          <>
            {/* User Registration */}
            {!isRegistered && (
              <div className="card">
                <h2>Register New Identity</h2>
                <form onSubmit={handleRegister}>
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? 'Registering...' : 'Register on Blockchain'}
                  </button>
                </form>
              </div>
            )}

            {/* Login */}
            {isRegistered && (
              <div className="card">
                <h2>Login</h2>
                <p>Your identity is registered on the blockchain. Click below to verify and login.</p>
                <button onClick={handleLogin} className="btn btn-primary" disabled={loading}>
                  {loading ? 'Logging in...' : 'Login'}
                </button>
              </div>
            )}

            {/* User Info */}
            {userInfo && (
              <div className="card">
                <h2>Your Identity</h2>
                <div className="user-info">
                  <p><strong>Name:</strong> {userInfo.name}</p>
                  <p><strong>Email:</strong> {userInfo.email}</p>
                  <p><strong>Verified:</strong> {userInfo.verified ? '✅ Yes' : '❌ No'}</p>
                  <p><strong>Active:</strong> {userInfo.active ? '✅ Yes' : '❌ No'}</p>
                  <p><strong>Registered:</strong> {new Date(userInfo.createdAt * 1000).toLocaleString()}</p>
                </div>
              </div>
            )}

            {/* Admin Section */}
            {isAdmin && (
              <div className="card admin-section">
                <h3>🔑 Admin Panel</h3>

                <form onSubmit={handleVerifyUser} style={{ marginBottom: '20px' }}>
                  <h4>Verify User</h4>
                  <div className="form-group">
                    <label>User Address</label>
                    <input
                      type="text"
                      value={verifyAddress}
                      onChange={(e) => setVerifyAddress(e.target.value)}
                      placeholder="0x..."
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    Verify User
                  </button>
                </form>

                <form onSubmit={handleGrantPermission}>
                  <h4>Grant Permission</h4>
                  <div className="form-group">
                    <label>User Address</label>
                    <input
                      type="text"
                      value={permissionAddress}
                      onChange={(e) => setPermissionAddress(e.target.value)}
                      placeholder="0x..."
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Permission</label>
                    <select
                      value={permission}
                      onChange={(e) => setPermission(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '5px',
                        fontSize: '16px'
                      }}
                    >
                      <option value="read">Read</option>
                      <option value="write">Write</option>
                      <option value="delete">Delete</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    Grant Permission
                  </button>
                </form>
              </div>
            )}
          </>
        )}

        {loading && (
          <div className="loading">Processing transaction...</div>
        )}
      </div>
    </div>
  );
}

export default App;


