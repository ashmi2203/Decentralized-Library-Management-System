const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contract with account:", deployer.address);

  const Library = await hre.ethers.getContractFactory("Library");
  const library = await Library.deploy();

  await library.waitForDeployment();

  const contractAddress = await library.getAddress();
  console.log("Library deployed successfully to:", contractAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});