<div align="center">

# 📚 Decentralized Library Management System

**A Web3 DApp built with Solidity and Hardhat to add books, store metadata, assign ownership on-chain, and query completion status on the Ethereum Sepolia Testnet.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_DApp-8A2BE2?style=for-the-badge&logo=vercel&logoColor=white)](https://decentralized-library-management-sy-ten.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Decentralized--Library-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ashmi2203/Decentralized-Library-Management-System)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Site-8A2BE2?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-anhimf3em-ashmi7.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/ashmi-patil-661008415)

<br />

<img src="https://img.shields.io/badge/Solidity-363636?style=flat-square&logo=solidity&logoColor=white" />
<img src="https://img.shields.io/badge/Hardhat-FFF100?style=flat-square&logo=ethereum&logoColor=black" />
<img src="https://img.shields.io/badge/Ethers.js-2535A0?style=flat-square&logo=ethereum&logoColor=white" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
<img src="https://img.shields.io/badge/Sepolia_Testnet-3C3C3D?style=flat-square&logo=ethereum&logoColor=white" />
<img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" />

</div>

---

## 🌐 Live Preview
Try the deployed DApp here: **[https://decentralized-library-management-sy-ten.vercel.app](https://decentralized-library-management-sy-ten.vercel.app)**

- **Network:** Ethereum Sepolia Testnet
- **Contract Address:** `0xbf2d22B7...13cF970f9` *(replace with the full contract address if desired)*
- **RPC Provider:** `https://ethereum-sepolia-rpc.publicnode.com`

---

## ✨ Key Features
- **On-Chain Book Registry:** Add books with metadata and assign ownership directly on the Ethereum blockchain.
- **Owner-Only Updates:** Only the book's owner can mark a book as finished or unfinished.
- **Live Querying:** Retrieve separate lists of finished and unfinished books directly from the smart contract.
- **Sepolia Testnet Deployment:** Compiled with Solidity `^0.8.20` and deployed using Hardhat and Alchemy.
- **Web3 Frontend:** Clean HTML/CSS/JavaScript interface powered by **Ethers.js** and hosted on **Vercel**.

---

## 🛠️ Tech Stack

### Smart Contracts & Web3
<p align="left">
  <img src="https://skillicons.dev/icons?i=solidity,js" />
</p>

- **Blockchain & Tooling:** Solidity (`^0.8.20`), Hardhat, Ethers.js, dotenv
- **Network:** Ethereum Sepolia Testnet (Alchemy / PublicNode RPC)

### Frontend & Deployment
<p align="left">
  <img src="https://skillicons.dev/icons?i=html,css,js,vercel" />
</p>

---

## 💻 Local Setup

```bash
# 1. Clone the repository
git clone [https://github.com/ashmi2203/Decentralized-Library-Management-System.git](https://github.com/ashmi2203/Decentralized-Library-Management-System.git)

# 2. Navigate into the project directory
cd Decentralized-Library-Management-System

# 3. Install dependencies
npm install

# 4. Compile the smart contract
npx hardhat compile

# 5. Create a .env file in the root directory (for testnet deployment):
# ALCHEMY_URL=your_sepolia_alchemy_rpc_url
# PRIVATE_KEY=your_wallet_private_key

# 6. Deploy to the Sepolia Testnet
npx hardhat run scripts/deploy.js --network sepolia
