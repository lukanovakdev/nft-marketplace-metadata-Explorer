export const NFT_MARKETPLACE_ABI = [
  "function mintNFT(string memory tokenURI) public returns (uint256)",
  "function listNFT(uint256 tokenId, uint256 price) public",
  "function purchaseNFT(uint256 tokenId) public payable",
  "function getListingPrice(uint256 tokenId) public view returns (uint256)",
  "function getTokenURI(uint256 tokenId) public view returns (string memory)",
  "function ownerOf(uint256 tokenId) public view returns (address)",
  "function totalSupply() public view returns (uint256)",
  "event NFTMinted(address indexed owner, uint256 indexed tokenId, string tokenURI)",
  "event NFTListed(uint256 indexed tokenId, uint256 price)",
  "event NFTPurchased(uint256 indexed tokenId, address indexed buyer, uint256 price)",
]

export const NFT_MARKETPLACE_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"
