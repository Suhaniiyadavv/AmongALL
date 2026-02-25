const crypto = require('crypto');
function createBlock(data,previousHash = '') {
    const blockData = data + previousHash;
    const blockHash = crypto.createHash('sha256').update(blockData).digest('hex');
    return{
        data: data,
        previousHash: previousHash,
        hash: blockHash
    };
}
const genesisBlock = createBlock('Genesis Block');
const secondBlock = createBlock('Second Block' , genesisBlock.hash);
console.log("Genesis Block:", genesisBlock);
console.log("Second Block:", secondBlock);