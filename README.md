# Covi / Eluvial Token Launch

Deploy-ready ERC-20 contracts and scripts for:
- `COVI` (name: `COVI`, symbol: `COVI`)
- `ELUVIAL` (name: `ELUVIAL`, symbol: `ELUVIAL`)

Both contracts are fixed-supply utility tokens on Ethereum.

## What This Implements

- ERC-20 (OpenZeppelin)
- Solidity `^0.8.24`
- Fixed supply minted once in constructor
- No post-deployment mint function
- Non-upgradeable (no proxy)
- No blacklist/confiscation/forced transfer logic
- No staking/yield/revenue-sharing logic
- Optional explicit permissioned burn (`adminBurn`) disabled by default in script
- Ownership can be renounced via deployment script

## Token Parameters

- Decimals: `18`
- Total supply per token: `1,000,000,000 * 10^18`
- Burn enabled in deploy script: `false` (can be changed in `scripts/deploy.ts`)

## Project Layout

- `contracts/FixedSupplyUtilityToken.sol`
- `contracts/COVIToken.sol`
- `contracts/ELUVIALToken.sol`
- `scripts/deploy.ts`
- `hardhat.config.ts`

## Setup

1. Install dependencies:
   - `npm install`
2. Copy env template:
   - `cp .env.example .env`
3. Fill in:
   - `DEPLOYER_PRIVATE_KEY`
   - `ALCHEMY_API_KEY`
   - `ETHERSCAN_API_KEY`

Optional:
- `COVI_OWNER_ADDRESS`, `ELUV_OWNER_ADDRESS` (defaults to deployer if omitted)
- `COVI_SAFE_ADDRESS`, `ELUV_SAFE_ADDRESS` (ownership transfer targets before renounce)
- `AUTO_RENOUNCE_OWNERSHIP=true`

## Compile

- `npm run build`

## Deploy

### Sepolia

- `npm run deploy:sepolia`

### Mainnet

- `npm run deploy:mainnet`

The script:
1. Deploys both tokens
2. Optionally transfers ownership to Safe addresses (if set and deployer owns contracts)
3. Optionally renounces ownership when `AUTO_RENOUNCE_OWNERSHIP=true`
4. Attempts Etherscan verification

## Important Operational Notes

- **Liquidity locked: yes** is an operational/liquidity-management step (DEX LP position lock), not a token-contract function. Handle this after launch through your liquidity management process.
- Ownership renunciation is irreversible. Confirm treasury/admin actions are complete first.
- If ownership is transferred to a multisig before renounce, the multisig must execute the `renounceOwnership()` transaction.

## Security/Scope Alignment

Implemented to align with your spec:
- Utility token posture only
- No hidden backdoors
- No admin seizure mechanics
- No automatic burn
- No custody/private key management in contracts
# Covi_Contracts
