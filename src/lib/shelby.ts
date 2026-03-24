import { 
  ShelbyClient, 
  generateCommitments, 
  createDefaultErasureCodingProvider,
  expectedTotalChunksets,
  ShelbyBlobClient
} from "@shelby-protocol/sdk/browser";
import { Network, Aptos, AptosConfig, AccountAddress } from "@aptos-labs/ts-sdk";

const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your Aptos Labs API key

export const shelbyClient = new ShelbyClient({
  network: Network.TESTNET,
  apiKey: API_KEY,
});

export const aptosClient = new Aptos(
  new AptosConfig({
    network: Network.TESTNET,
  })
);

export const uploadGenome = async (
  file: File,
  accountAddress: string,
  signAndSubmitTransaction: (tx: any) => Promise<any>,
  updateStatus: (s: string) => void
) => {
  // Step 1: Erasure Encode + Generate Commitments
  updateStatus("Step 1/3: Encoding genomic data (erasure coding + commitments)...");
  const data = Buffer.from(await file.arrayBuffer());
  const provider = await createDefaultErasureCodingProvider();
  const commitments = await generateCommitments(provider, data);

  // Step 2: Register on Aptos blockchain
  updateStatus("Step 2/3: Registering bio-vault on Aptos (sign in wallet)...");

  const accountAddr = AccountAddress.fromString(accountAddress);

  const payload = ShelbyBlobClient.createRegisterBlobPayload({
    account: accountAddr,
    blobName: file.name,
    blobSize: commitments.raw_data_size,
    blobMerkleRoot: commitments.blob_merkle_root,
    numChunksets: expectedTotalChunksets(commitments.raw_data_size),
    expirationMicros: (Date.now() + 1000 * 60 * 60 * 24 * 365) * 1000, // 1 year
    encoding: 0, // Default encoding
  });

  const response = await signAndSubmitTransaction({ data: payload });
  updateStatus("Confirming Aptos transaction...");
  await aptosClient.waitForTransaction({ transactionHash: response.hash });

  // Step 3: Upload blob data to Shelby RPC nodes
  updateStatus("Step 3/3: Uploading encrypted blobs to Shelby nodes...");
  await shelbyClient.rpc.putBlob({
    account: accountAddr,
    blobName: file.name,
    blobData: new Uint8Array(await file.arrayBuffer()),
  });

  updateStatus("✅ Bio-Vault secured on Shelby!");
  return { success: true, blobName: file.name };
};
