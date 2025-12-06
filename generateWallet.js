// generateWallet.js
const { Wallet } = require("ethers");

const wallet = Wallet.createRandom();
console.log("Your new wallet address:", wallet.address);
console.log("Your new private key:", wallet.privateKey);
