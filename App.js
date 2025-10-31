// ========== WEB3 CONFIGURATION ==========
const CONTRACT_ADDRESS = "0xd8b934580fcE35a11B58C6D73aDeE468a2833fa8";
const CONTRACT_ABI = [
  {
    "inputs": [],
    "name": "tokenCounter",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "uri", "type": "string"}],
    "name": "mintNFT",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "uint256", "name": "tokenId", "type": "uint256"},
      {"internalType": "uint256", "name": "price", "type": "uint256"}
    ],
    "name": "listNFT",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "tokenId", "type": "uint256"}],
    "name": "buyNFT",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "tokenId", "type": "uint256"}],
    "name": "tokenURI",
    "outputs": [{"internalType": "string", "name": "", "type": "string"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "tokenId", "type": "uint256"}],
    "name": "tokenPrices",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  }
];

let web3, contract, userAccount;

// ========== WALLET FUNCTIONS ==========

async function connectWalletClick() {
  console.log("Connect button clicked!");

  if (!window.ethereum) {
    alert("❌ MetaMask not installed!");
    return;
  }

  try {
    // طلب الاتصال
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });
    userAccount = accounts[0];

    // تهيئة Web3
    web3 = new Web3(window.ethereum);
    contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);

    console.log("✅ Connected:", userAccount);
    
    // تحديث الواجهة
    document.getElementById('wallet-btn').textContent = 
      userAccount.slice(0, 6) + '...' + userAccount.slice(-4);
    document.getElementById('wallet-btn').style.background = '#28a745';

    // إظهار الأقسام
    document.getElementById('mint-section').style.display = 'block';
    document.getElementById('list-section').style.display = 'block';
    document.getElementById('buy-section').style.display = 'block';

    alert("✅ Wallet connected!");
  } catch (error) {
    console.error("❌ Error:", error);
    alert("❌ Error: " + error.message);
  }
}

// ========== MINT FUNCTIONS ==========

function showMintSection() {
  document.getElementById('mint-section').style.display = 'block';
  document.getElementById('list-section').style.display = 'none';
  document.getElementById('buy-section').style.display = 'none';
}

async function mintNFTClick() {
  const uri = document.getElementById('mint-uri').value;

  if (!uri) {
    alert("❌ Enter image URL");
    return;
  }

  if (!contract) {
    alert("❌ Connect wallet first");
    return;
  }

  try {
    console.log("🔨 Minting...");
    await contract.methods.mintNFT(uri).send({ from: userAccount });
    alert("✅ NFT created!");
    document.getElementById('mint-uri').value = '';
  } catch (error) {
    console.error("❌ Error:", error);
    alert("❌ Error: " + error.message);
  }
}

// ========== LIST FUNCTIONS ==========

function showListSection() {
  document.getElementById('mint-section').style.display = 'none';
  document.getElementById('list-section').style.display = 'block';
  document.getElementById('buy-section').style.display = 'none';
}

async function listNFTClick() {
  const tokenId = document.getElementById('list-tokenid').value;
  const price = document.getElementById('list-price').value;

  if (!tokenId || !price) {
    alert("❌ Enter token ID and price");
    return;
  }

  if (!contract) {
    alert("❌ Connect wallet first");
    return;
  }

  try {
    console.log("📋 Listing...");
    const priceInWei = web3.utils.toWei(price, 'ether');
    await contract.methods.listNFT(tokenId, priceInWei).send({ from: userAccount });
    alert("✅ NFT listed!");
    document.getElementById('list-tokenid').value = '';
    document.getElementById('list-price').value = '';
  } catch (error) {
    console.error("❌ Error:", error);
    alert("❌ Error: " + error.message);
  }
}

// ========== BUY FUNCTIONS ==========

async function showBuySection() {
  document.getElementById('mint-section').style.display = 'none';
  document.getElementById('list-section').style.display = 'none';
  document.getElementById('buy-section').style.display = 'block';

  if (!contract) {
    alert("❌ Connect wallet first");
    return;
  }

  try {
    const count = await contract.methods.tokenCounter().call();
    const marketplace = document.getElementById('marketplace');
    marketplace.innerHTML = '';

    for (let i = 0; i < count; i++) {
      const price = await contract.methods.tokenPrices(i).call();
      
      if (price > 0) {
        const uri = await contract.methods.tokenURI(i).call();
        const priceInEth = web3.utils.fromWei(price, 'ether');

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
          <img src="${uri}" alt="NFT ${i}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 5px;">
          <h4>Weapon #${i}</h4>
          <p><strong>Price:</strong> ${priceInEth} ETH</p>
          <button onclick="buyNFTClick(${i}, '${price}')" 
                  style="width: 100%; padding: 10px; background: #667eea; color: white; 
                         border: none; border-radius: 5px; cursor: pointer;">
            Buy
          </button>
        `;
        marketplace.appendChild(card);
      }
    }
  } catch (error) {
    console.error("❌ Error:", error);
    alert("❌ Error: " + error.message);
  }
}

async function buyNFTClick(tokenId, priceInWei) {
  if (!contract) {
    alert("❌ Connect wallet first");
    return;
  }

  try {
    console.log("🛒 Buying...");
    await contract.methods.buyNFT(tokenId).send({ 
      from: userAccount,
      value: priceInWei
    });
    alert("✅ Purchased!");
    showBuySection();
  } catch (error) {
    console.error("❌ Error:", error);
    alert("❌ Error: " + error.message);
  }
}

console.log("✅ app.js loaded!");
