const hre = require("hardhat");
async function main() {
  const Factory = await hre.ethers.getContractFactory("CertificateRegistry");
  const contract = await Factory.deploy();
  await contract.waitForDeployment();
  console.log("CertificateRegistry:", await contract.getAddress());
  console.log("Owner:", await contract.owner());
}
main().catch((e => { console.error(e); process.exitCode = 1; }));