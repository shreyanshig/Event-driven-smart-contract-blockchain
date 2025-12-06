const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("RelayerReceiver", function () {
  it("accepts notifyExternalEvent from relayer only", async () => {
    const [owner, relayer, other] = await ethers.getSigners();
    const Contract = await ethers.getContractFactory("RelayerReceiver");
    const contract = await Contract.deploy(relayer.address);

    await expect(contract.connect(other).notifyExternalEvent(true, 10))
      .to.be.revertedWith("Not authorized relayer");

    await expect(contract.connect(relayer).notifyExternalEvent(true, 42))
      .to.emit(contract, "ExternalEvent");
  });
});
