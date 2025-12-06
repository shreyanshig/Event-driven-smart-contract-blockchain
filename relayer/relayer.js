require("dotenv").config();
const express = require("express");
const { ethers } = require("ethers");

const app = express();
app.use(express.json());

const provider = new ethers.providers.JsonRpcProvider(process.env.SEPOLIA_RPC);
const signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contractAddress = process.env.CONTRACT_ADDRESS;

const abi = [
  "function notifyExternalEvent(bool _happened, uint256 _value) external",
  "event ExternalEvent(address indexed relayer, bool happened, uint256 value, uint256 timestamp)"
];

const contract = new ethers.Contract(contractAddress, abi, signer);

app.post("/webhook", async (req, res) => {
  try {
    const { happened, value } = req.body;

    const tx = await contract.notifyExternalEvent(happened, value);
    await tx.wait();
    return res.json({ success: true, txHash: tx.hash });

  } catch (err) {
    console.error(err);
    return res.status(500).send(err.toString());
  }
});

app.listen(3000, () => console.log("Relayer running on port 3000"));
