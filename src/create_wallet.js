// importando as dependências que serão usadas
const bip32 = require('bip32')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

// definindo a rede, como é um pojeto de teste usarei a testnet 
const network = bitcoin.networks.testnet 

// os endereços serão derivado a partir disso aq  
const path = `m/49'/1'/0'/0`

// criando as palavras pra seed ( do mnemonico)
let mnemonic = bip39.generateMnemonic()
const seed = bip39.mnemonicToSeedSync(mnemonic)

// criando a raiz da carteira HD 
let root = bip32.fromSeed(seed, network)

// criando a conta, par de chaves privada e públicas 
let account = root.derivePath(path)
let node = account.derive(0).derive(0)

let btcAdress = bitcoin.payments.p2pkh({
    pubkey: node.publicKey,
    network: network,
}).address
 
console.log ("Carteira gerada")
console.log("Endereço: ", btcAdress)
console.log("Chave privada: ", node.toWIF())
console.log("Seed: ", mnemonic)




