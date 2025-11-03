import * as StellarSdk from "@stellar/stellar-sdk";

// Correct import usage for ESM
const { Keypair, TransactionBuilder, Operation, Asset, Networks, BASE_FEE } = StellarSdk;

// Proper Server initialization (ESM-compatible)
const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");
const networkPassphrase = Networks.TESTNET;

// --- Replace with your actual keys ---
const ISSUER_SECRET = "SAL2OLHJGP2MNQ6YP5N2FUFYZTVP7AHLWONAAYKIUHISXMARJSOXO5PS";
const PROCESSOR_SECRET = "SB7T5YUHM6WIQCFW2UIPTDFH7BWPVEUU33BO2LONBEAEHRMXIXERF6EE";
const FARMER_SECRET = "SD53YLPIJ5F44MGIVXEZHIEY76QSWIXN2KDRGBJ5BESLOVKVN5IHP4QE"; // Replace this

const issuer = Keypair.fromSecret(ISSUER_SECRET);
const processor = Keypair.fromSecret(PROCESSOR_SECRET);
const farmer = Keypair.fromSecret(FARMER_SECRET);
const INRM = new Asset("INRM", issuer.publicKey());

async function ensureTrustline(secret, name) {
  const keypair = Keypair.fromSecret(secret);
  const account = await server.loadAccount(keypair.publicKey());

  const hasTrust = account.balances.some(
    (b) => b.asset_code === "INRM" && b.asset_issuer === issuer.publicKey()
  );

  if (hasTrust) {
    console.log(`✅ ${name} already trusts INRM`);
    return;
  }

  console.log(`🔗 Creating trustline for ${name}...`);
  const tx = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase })
    .addOperation(Operation.changeTrust({ asset: INRM }))
    .setTimeout(30)
    .build();

  tx.sign(keypair);
  const res = await server.submitTransaction(tx);
  console.log(`✅ Trustline established for ${name}! TX: ${res.hash}`);
}

async function sendINRM() {
  console.log("💸 Sending 50,000 INRM from Issuer → Processor...");
  const issuerAcc = await server.loadAccount(issuer.publicKey());

  const tx = new TransactionBuilder(issuerAcc, { fee: BASE_FEE, networkPassphrase })
    .addOperation(Operation.payment({
      destination: processor.publicKey(),
      asset: INRM,
      amount: "50000",
    }))
    .setTimeout(30)
    .build();

  tx.sign(issuer);
  const result = await server.submitTransaction(tx);
  console.log(`✅ INRM successfully funded Processor! TX: ${result.hash}`);
}

(async () => {
  try {
    console.log("🚀 Running INRM Issuance Process...");
    await ensureTrustline(PROCESSOR_SECRET, "Processor");
    await ensureTrustline(FARMER_SECRET, "Farmer");
    await sendINRM();
    console.log("🎉 INRM setup complete!");
  } catch (err) {
    console.error("❌ Error:", err.response?.data || err);
  }
})();
