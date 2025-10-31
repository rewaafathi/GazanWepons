import { ethers } from 'ethers';

// معلومات العقد
const CONTRACT_ADDRESS = "0x..."; // ضعي عنوان العقد من Remix
const CONTRACT_ABI = []; // ضعي ABI من Remix

let provider, signer, contract, userAddress;

// دالة الاتصال بالمحفظة
export async function connectWallet() {
  if (!window.ethereum) {
    alert('MetaMask not installed!');
    return false;
  }

  try {
    provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = provider.getSigner();
    userAddress = await signer.getAddress();
    contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
    
    console.log("Connected:", userAddress);
    updateWalletUI(userAddress);
    return true;
  } catch (error) {
    console.error('Connection failed:', error);
    return false;
  }
}

// تحديث واجهة المحفظة
function updateWalletUI(address) {
  const walletBtn = document.getElementById('wallet-btn');
  if (walletBtn) {
    walletBtn.textContent = address.slice(0, 6) + '...' + address.slice(-4);
    walletBtn.style.background = '#28a745';
  }
}

// دالة Mint NFT
export async function mintNFT(uri) {
  if (!contract) {
    alert('Connect wallet first');
    return;
  }

  try {
    const tx = await contract.mintNFT(uri);
    console.log('Mining...', tx.hash);
    await tx.wait();
    alert('NFT created successfully!');
    return true;
  } catch (error) {
    alert('Error: ' + error.message);
    return false;
  }
}

// دالة List NFT
export async function listNFT(tokenId, price) {
  if (!contract) {
    alert('Connect wallet first');
    return;
  }

  try {
    const priceInWei = ethers.utils.parseEther(price);
    const tx = await contract.listNFT(tokenId, priceInWei);
    await tx.wait();
    alert('NFT listed for sale!');
    return true;
  } catch (error) {
    alert('Error: ' + error.message);
    return false;
  }
}

// دالة Buy NFT
export async function buyNFT(tokenId, price) {
  if (!contract) {
    alert('Connect wallet first');
    return;
  }

  try {
    const tx = await contract.buyNFT(tokenId, {
      value: ethers.utils.parseEther(price),
    });
    await tx.wait();
    alert('NFT purchased successfully!');
    return true;
  } catch (error) {
    alert('Error: ' + error.message);
    return false;
  }
}

// دالة الحصول على NFTs
export async function getNFTs() {
  if (!contract) return [];

  try {
    const count = await contract.tokenCounter();
    const nfts = [];
    
    for (let i = 0; i < count; i++) {
      const uri = await contract.tokenURI(i);
      const price = await contract.tokenPrices(i);
      nfts.push({
        id: i,
        uri,
        price: ethers.utils.formatEther(price),
        isForSale: price > 0,
      });
    }
    return nfts;
  } catch (error) {
    console.error('Error fetching NFTs:', error);
    return [];
  }
}
