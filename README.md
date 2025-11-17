# Fireblocks Converter Scripts

Install dependencies first:

```bash
npm install 
```

## Updating the key for the `fbsconverter` contract

To run the script that updates the key for the `fbsconverter` contract, use the following command:

```bash
node scripts/update_keys.js
```

This will :
- Prompt you for the private key that controls `fbsconverter`.
- Prompt you for the new public key to set on the account.
- Update the key for the `fbsconverter` contract in both the `active` and `owner` permission.
- Include the system-level `eosio.code` permission alongside the key in `active`.

> Note: 
> The `eosio.code` is a special system-level permission that is used when a smart contract needs to perform actions on other smart contracts itself, like transferring tokens (which this contract does, as it swaps and then forwards tokens to the recipient).
> 
> It will always look like `fbsconverter@eosio.code`. 

## Setting a new recipient

```bash
node scripts/set_recipient.js
```

This will:
- Prompt you for the private key that controls `fbsconverter`.
- Prompt you for the new recipient account.
- Set the new recipient for the `fbsconverter` contract.
