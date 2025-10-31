// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GazanWeaponsNFT is ERC721, Ownable {
    uint256 public tokenCounter;
    mapping(uint256 => string) private _tokenURIs;
    mapping(uint256 => uint256) public tokenPrices;

    event NFTMinted(address indexed owner, uint256 tokenId, string uri);
    event NFTListed(uint256 tokenId, uint256 price);

    constructor() ERC721("Gazan Weapons", "GWNFT") Ownable(msg.sender) {
        tokenCounter = 0;
    }

    // دالة لإنشاء NFT جديد
    function mintNFT(string memory uri) public returns (uint256) {
        uint256 newTokenId = tokenCounter;
        _safeMint(msg.sender, newTokenId);
        _tokenURIs[newTokenId] = uri;
        tokenCounter++;
        
        emit NFTMinted(msg.sender, newTokenId, uri);
        return newTokenId;
    }

    // دالة لعرض NFT للبيع
    function listNFT(uint256 tokenId, uint256 price) public {
        require(ownerOf(tokenId) == msg.sender, "Not the owner");
        require(price > 0, "Price must be greater than zero");
        tokenPrices[tokenId] = price;
        
        emit NFTListed(tokenId, price);
    }

    // دالة لشراء NFT
    function buyNFT(uint256 tokenId) public payable {
        uint256 price = tokenPrices[tokenId];
        require(price > 0, "NFT not for sale");
        require(msg.value >= price, "Insufficient payment");
        
        address seller = ownerOf(tokenId);
        _transfer(seller, msg.sender, tokenId);
        tokenPrices[tokenId] = 0;
        
        payable(seller).transfer(msg.value);
    }

    // دالة لعرض معلومات الـ NFT
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        return _tokenURIs[tokenId];
    }
}
