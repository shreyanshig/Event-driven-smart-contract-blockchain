const hre = require("hardhat");

async function main() {
  const [owner, relayer] = await hre.ethers.getSigners();

  const RelayerReceiver = await hre.ethers.getContractFactory("RelayerReceiver");
  const contract = await RelayerReceiver.deploy(relayer.address);

  await contract.waitForDeployment();
  console.log("RelayerReceiver deployed to:", contract.target);
  console.log("Owner:", owner.address);
  console.log("Relayer:", relayer.address);
}

main().catch((error) => {
  console.error(error);
});
