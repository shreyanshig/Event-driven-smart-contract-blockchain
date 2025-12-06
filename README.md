# Event-Driven Autonomous Smart Contract
### Listening for External Events & Triggering Autonomous On-Chain Actions

## 📌 Overview
This project demonstrates an **Event-Driven Autonomous Smart Contract** that:
- Listens for **external off-chain events**
- **Automatically triggers on-chain actions** when these events occur
- Emits blockchain events so **off-chain relayer systems** can respond and trigger further actions

The contract uses an **authorized relayer address** to simulate an external service (API, IoT sensor, webhooks, AI automation, etc.) that updates the blockchain autonomously.

---

## 🧠 Smart Contract — `RelayerReceiver.sol`
This contract includes following elements:

| Component | Description |
|----------|------------|
| `authorizedRelayer` | Whitelisted system allowed to trigger updates |
| `notifyExternalEvent()` | Called when an external event occurs |
| `ExternalEvent` | Logs blockchain event for off-chain listeners |
| `onlyRelayer` | Provides access control for automation |
| State Variables | Store latest event state on-chain |

---

## 📁 Project Structure

```
event-driven-contract/
│── contracts/
│   └── RelayerReceiver.sol
│── scripts/
│   └── deploy.js
│── test/
│── hardhat.config.js
│── package.json
│── README.md
```

---

## ⚙️ Setup & Installation

### 1️⃣ Initialize Project
```bash
mkdir event-driven-contract
cd event-driven-contract
npm init -y
```

### 2️⃣ Install Dependencies
```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox @openzeppelin/contracts dotenv
```

### 3️⃣ Create Hardhat Environment
```bash
npx hardhat
# Choose: Create a basic sample project
```

---

## 🛠 Compile Smart Contract
```bash
npx hardhat compile
```

---

## 🧪 Run Local Blockchain
```bash
npx hardhat node
```

---

## 🚀 Deploy Contract Locally
```bash
npx hardhat run scripts/deploy.js --network localhost
```

Expected output:
```
RelayerReceiver deployed to: 0xABC123...
Owner: 0x111...
Relayer: 0x222...
```

---

## 🧪 Testing Autonomous Event Logic

Open Hardhat console:
```bash
npx hardhat console --network localhost
```

Run:
```javascript
const RelayerReceiver = await ethers.getContractFactory("RelayerReceiver");
const contract = await RelayerReceiver.attach("PASTE_DEPLOYED_ADDRESS");
const [owner, relayer] = await ethers.getSigners();

await contract.connect(relayer).notifyExternalEvent(true, 42);
(await contract.externalEventHappened()).toString();
(await contract.lastValue()).toString();
(await contract.lastTimestamp()).toString();
```

Expected:
```
true
42
<timestamp>
```

---

## 🌐 Off-Chain Listener (Concept)
Example off-chain system code:
```javascript
contract.on("ExternalEvent", (relayer, happened, value, timestamp) => {
  console.log("Event received:", relayer, happened, value, timestamp);
});
```

---

## 🏁 Conclusion
This project demonstrates an event-driven autonomous blockchain application where:
- External realities trigger smart contract logic
- Smart contracts emit blockchain events
- Off-chain listeners can react & automate workflows

---

## 🔮 Real-World Use Cases
| Use Case | Automated Result |
|----------|-----------------|
| IoT Sensor activates | Insurance payout |
| Price feed crosses limit | Automated trade |
| Supply chain delivery | Release escrow |
| Weather API alert | Crop insurance |
