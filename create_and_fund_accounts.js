// create_and_fund_accounts.js
import * as StellarSdk from "@stellar/stellar-sdk";
import fetch from "node-fetch";

const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");

async function fundAccount(publicKey) {
  const url = `https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fund account: ${publicKey}`);
  return response.json();
}

(async function setup() {
  console.log("🚀 Starting INRM Prototype Setup...\n");

  const roles = ["Issuer (Government)", "Processor (Procurement Body)", "Farmer"];
  const accounts = {};

  for (const role of roles) {
    const pair = StellarSdk.Keypair.random();
    accounts[role] = pair;

    console.log(`--- ${role} ---`);
    console.log(`Public Key: ${pair.publicKey()}`);
    console.log(`Secret Key: ${pair.secret()}`);

    try {
      await fundAccount(pair.publicKey());
      console.log(`✅ ${role} funded successfully on Testnet!\n`);
    } catch (err) {
      console.error(`❌ Failed to fund ${role}:`, err);
    }
  }

  console.log("===============================================");
  console.log("📋 COPY THESE VALUES INTO issue_trustline_and_fund_inrm.js & index.html\n");

  console.log(`const ISSUER_SEED = '${accounts["Issuer (Government)"].secret()}';`);
  console.log(`const PROCESSOR_SEED = '${accounts["Processor (Procurement Body)"].secret()}';`);
  console.log(`const FARMER_PUBLIC_KEY = '${accounts["Farmer"].publicKey()}';`);
  console.log("===============================================\n");

  console.log("💡 Next: Run 👉 npm run issue");
})();
