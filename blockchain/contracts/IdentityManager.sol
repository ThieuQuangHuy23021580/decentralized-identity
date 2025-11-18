// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title IdentityManager (ERC721-based)
 * @dev Mỗi người dùng được đại diện bằng một NFT (Soulbound). Token mang theo dữ liệu danh tính và phân quyền.
 */
contract IdentityManager is ERC721, AccessControl {
    using Counters for Counters.Counter;

    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");

    struct UserInfo {
        string name;
        string email;
        uint256 createdAt;
        bool verified;
        bool active;
    }

    Counters.Counter private _tokenIdCounter;
    mapping(uint256 => UserInfo) private _userInfo;
    mapping(uint256 => mapping(bytes32 => bool)) private _permissions;
    mapping(address => uint256) private _addressToToken;

    address[] private _registeredAddresses;
    string[] public availablePermissions;

    event IdentityRegistered(address indexed user, uint256 indexed tokenId, string name, string email);
    event IdentityVerified(uint256 indexed tokenId, address indexed admin);
    event PermissionGranted(uint256 indexed tokenId, string permission, address indexed admin);
    event PermissionRevoked(uint256 indexed tokenId, string permission, address indexed admin);
    event IdentityDeactivated(uint256 indexed tokenId, address indexed admin);
    event IdentityActivated(uint256 indexed tokenId, address indexed admin);

    constructor() ERC721("Identity NFT", "IDNFT") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ADMIN_ROLE, msg.sender);

        availablePermissions.push("read");
        availablePermissions.push("write");
        availablePermissions.push("delete");
        availablePermissions.push("admin");
    }

    // =========================
    // ===== CORE ACTIONS ======
    // =========================

    function register(string memory name, string memory email) external {
        require(_addressToToken[msg.sender] == 0, "User already registered");
        require(bytes(name).length > 0, "Name cannot be empty");
        require(bytes(email).length > 0, "Email cannot be empty");

        _tokenIdCounter.increment();
        uint256 newTokenId = _tokenIdCounter.current();

        _safeMint(msg.sender, newTokenId);
        _addressToToken[msg.sender] = newTokenId;

        _userInfo[newTokenId] = UserInfo({
            name: name,
            email: email,
            createdAt: block.timestamp,
            verified: false,
            active: true
        });

        _registeredAddresses.push(msg.sender);
        emit IdentityRegistered(msg.sender, newTokenId, name, email);
    }

    function verifyUser(address userAddr) external onlyRole(ADMIN_ROLE) {
        uint256 tokenId = _tokenOf(userAddr);
        _userInfo[tokenId].verified = true;
        emit IdentityVerified(tokenId, msg.sender);
    }

    function deactivateUser(address userAddr) external onlyRole(ADMIN_ROLE) {
        uint256 tokenId = _tokenOf(userAddr);
        _userInfo[tokenId].active = false;
        emit IdentityDeactivated(tokenId, msg.sender);
    }

    function activateUser(address userAddr) external onlyRole(ADMIN_ROLE) {
        uint256 tokenId = _tokenOf(userAddr);
        _userInfo[tokenId].active = true;
        emit IdentityActivated(tokenId, msg.sender);
    }

    // =========================
    // ===== PERMISSIONS =======
    // =========================

    function grantPermission(address userAddr, string memory permission) external onlyRole(ADMIN_ROLE) {
        uint256 tokenId = _tokenOf(userAddr);
        require(_userInfo[tokenId].active, "User is deactivated");

        bytes32 key = _permissionKey(permission);
        _permissions[tokenId][key] = true;
        emit PermissionGranted(tokenId, permission, msg.sender);
    }

    function revokePermission(address userAddr, string memory permission) external onlyRole(ADMIN_ROLE) {
        uint256 tokenId = _tokenOf(userAddr);
        bytes32 key = _permissionKey(permission);
        _permissions[tokenId][key] = false;
        emit PermissionRevoked(tokenId, permission, msg.sender);
    }

    // =========================
    // ===== ADMIN ROLES =======
    // =========================

    function addAdmin(address newAdmin) external onlyRole(ADMIN_ROLE) {
        _grantRole(ADMIN_ROLE, newAdmin);
    }

    function removeAdmin(address adminAddr) external onlyRole(ADMIN_ROLE) {
        require(adminAddr != msg.sender, "Cannot remove yourself");
        _revokeRole(ADMIN_ROLE, adminAddr);
    }

    // =========================
    // ===== VIEW HELPERS ======
    // =========================

    function getUser(address userAddr)
        external
        view
        returns (string memory name, string memory email, uint256 createdAt, bool verified, bool active)
    {
        uint256 tokenId = _tokenOf(userAddr);
        UserInfo storage info = _userInfo[tokenId];
        return (info.name, info.email, info.createdAt, info.verified, info.active);
    }

    function hasPermission(address userAddr, string memory permission) public view returns (bool) {
        uint256 tokenId = _tokenOf(userAddr);
        bytes32 key = _permissionKey(permission);
        return _permissions[tokenId][key];
    }

    function canLogin(address userAddr) external view returns (bool) {
        if (!isRegistered(userAddr)) return false;
        UserInfo storage info = _userInfo[_addressToToken[userAddr]];
        return info.verified && info.active;
    }

    function isRegistered(address userAddr) public view returns (bool) {
        return _addressToToken[userAddr] != 0;
    }

    function isAdmin(address account) external view returns (bool) {
        return hasRole(ADMIN_ROLE, account);
    }

    function getTokenId(address userAddr) external view returns (uint256) {
        return _tokenOf(userAddr);
    }

    function getTotalUsers() external view returns (uint256) {
        return _registeredAddresses.length;
    }

    function getRegisteredAddresses() external view returns (address[] memory) {
        return _registeredAddresses;
    }

    // =========================
    // ===== INTERNAL ==========
    // =========================

    function _tokenOf(address userAddr) internal view returns (uint256) {
        uint256 tokenId = _addressToToken[userAddr];
        require(tokenId != 0, "User not registered");
        return tokenId;
    }

    function _permissionKey(string memory permission) internal pure returns (bytes32) {
        return keccak256(abi.encodePacked(permission));
    }

    // Soulbound-like behaviour: disable transfers and approvals
    function _transfer(address, address, uint256) internal pure override {
        revert("Identity tokens are soulbound");
    }

    function approve(address, uint256) public pure override {
        revert("Approvals disabled");
    }

    function setApprovalForAll(address, bool) public pure override {
        revert("Approvals disabled");
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
