import { ethers, network, run } from "hardhat";
import { parseUnits } from "ethers";

const TOTAL_SUPPLY = parseUnits("1000000000", 18); // 1,000,000,000
const BURN_ENABLED = false; // Optional burn kept disabled by default.

const COVI_OWNER = process.env.COVI_OWNER_ADDRESS;
const ELUV_OWNER = process.env.ELUV_OWNER_ADDRESS;
const COVI_SAFE = process.env.COVI_SAFE_ADDRESS;
const ELUV_SAFE = process.env.ELUV_SAFE_ADDRESS;
const AUTO_RENOUNCE = process.env.AUTO_RENOUNCE_OWNERSHIP === "true";

function requireAddress(value: string | undefined, key: string): string {
  if (!value || !ethers.isAddress(value)) {
    throw new Error(`Missing or invalid ${key}`);
  }
  return value;
}

async function verify(address: string, args: unknown[]) {
  if (network.name === "hardhat" || network.name === "localhost") {
    return;
  }
  try {
    await run("verify:verify", {
      address,
      constructorArguments: args
    });
  } catch (error) {
    console.log(`Verification skipped/failed for ${address}:`, error);
  }
}

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Network:", network.name);
  console.log("Deployer:", deployer.address);

  // For safe automation, owner defaults to deployer.
  // If custom owners are supplied, they must equal deployer for renounce flow.
  const coviOwner = COVI_OWNER ? requireAddress(COVI_OWNER, "COVI_OWNER_ADDRESS") : deployer.address;
  const eluvOwner = ELUV_OWNER ? requireAddress(ELUV_OWNER, "ELUV_OWNER_ADDRESS") : deployer.address;

  const COVI = await ethers.getContractFactory("COVIToken");
  const coviArgs = [TOTAL_SUPPLY, coviOwner, BURN_ENABLED] as const;
  const covi = await COVI.deploy(...coviArgs);
  await covi.waitForDeployment();

  const ELUVIAL = await ethers.getContractFactory("ELUVIALToken");
  const eluvArgs = [TOTAL_SUPPLY, eluvOwner, BURN_ENABLED] as const;
  const eluv = await ELUVIAL.deploy(...eluvArgs);
  await eluv.waitForDeployment();

  const coviAddress = await covi.getAddress();
  const eluvAddress = await eluv.getAddress();

  console.log("COVI deployed:", coviAddress);
  console.log("ELUVIAL deployed:", eluvAddress);

  // Optional transfer to multisig before renouncing ownership (deployer-owned only).
  if (COVI_SAFE && ethers.isAddress(COVI_SAFE) && coviOwner.toLowerCase() === deployer.address.toLowerCase()) {
    await (await covi.transferOwnership(COVI_SAFE)).wait();
    console.log("COVI ownership transferred to:", COVI_SAFE);
  }
  if (ELUV_SAFE && ethers.isAddress(ELUV_SAFE) && eluvOwner.toLowerCase() === deployer.address.toLowerCase()) {
    await (await eluv.transferOwnership(ELUV_SAFE)).wait();
    console.log("ELUVIAL ownership transferred to:", ELUV_SAFE);
  }

  if (AUTO_RENOUNCE) {
    // Must be called by current owner.
    const coviCurrentOwner = await covi.owner();
    const eluvCurrentOwner = await eluv.owner();

    if (coviCurrentOwner.toLowerCase() === deployer.address.toLowerCase()) {
      await (await covi.renounceOwnership()).wait();
      console.log("COVI ownership renounced.");
    } else {
      console.log("COVI renounce skipped: deployer is not current owner.");
    }

    if (eluvCurrentOwner.toLowerCase() === deployer.address.toLowerCase()) {
      await (await eluv.renounceOwnership()).wait();
      console.log("ELUVIAL ownership renounced.");
    } else {
      console.log("ELUVIAL renounce skipped: deployer is not current owner.");
    }
  }

  await verify(coviAddress, [...coviArgs]);
  await verify(eluvAddress, [...eluvArgs]);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
