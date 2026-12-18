## Live Demo
- **Frontend (Vercel):** https://decentralized-library-management-sy-ten.vercel.app
- **Smart Contract (Sepolia Testnet):** `0xbf2d22B7...13cF970f9` *(update with full address if desired)*

## Tech Stack
- **Blockchain:** Solidity, Hardhat, Ethers.js (Sepolia Testnet)
- **Frontend:** HTML5, CSS3, JavaScript
- **Deployment:** Vercel

## Local Setup
```bash
git clone [https://github.com/ashmi2203/Decentralized-Library-Management-System.git](https://github.com/ashmi2203/Decentralized-Library-Management-System.git)
cd Decentralized-Library-Management-System
npm install

# Compile smart contracts
npx hardhat compile

# Deploy to Sepolia (requires .env with ALCHEMY_URL and PRIVATE_KEY)
npx hardhat run scripts/deploy.js --network sepolia
