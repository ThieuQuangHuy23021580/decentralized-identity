import hre from "hardhat";

async function main() {
  console.log("🚀 Deploying IdentityManager contract...");
  
  const IdentityManager = await hre.ethers.getContractFactory("IdentityManager");
  const contract = await IdentityManager.deploy();
  await contract.waitForDeployment();
  
  const address = await contract.getAddress();
  console.log("\n✅ IdentityManager contract deployed successfully!");
  console.log("📍 Contract Address:", address);
  console.log("\n⚠️  IMPORTANT: Save this address and update:");
  console.log("   1. Backend: blockchain/demo/src/main/resources/application-local.properties");
  console.log("      blockchain.contract.address=" + address);
  console.log("   2. Frontend: frontend/.env");
  console.log("      REACT_APP_CONTRACT_ADDRESS=" + address);
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
   