const {
    Session,
    Chains,
    Name,
    PermissionLevelWeight,
    PermissionLevel,
    PublicKey
} = require("@wharfkit/session")

const { WalletPluginPrivateKey } = require("@wharfkit/wallet-plugin-privatekey")
const { TransactPluginResourceProvider } = require("@wharfkit/transact-plugin-resource-provider")
const prompts = require("prompts")

const account = `fbsconverter`;

(async () => {

    const privateKey = await prompts({
        type: 'password',
        name: 'value',
        message: `Enter the current private key for the account ${account}:`
    }).then(res => res.value);

    if(!privateKey) {
        throw new Error("PRIVATE_KEY environment variable is missing")
    }

    const newPublicKey = await prompts({
        type: 'text',
        name: 'value',
        message: `Enter the NEW public key to set for the account ${account}:`
    }).then(res => res.value);

    if(!newPublicKey) {
        throw new Error("You must specify a new public key")
    }

    try {
        PublicKey.from(newPublicKey)
    } catch {
        throw new Error("The provided new public key is not valid")
    }

    // Sets up a session to interact with the chain
    const session = new Session({
            actor: account,
            permission: 'active',
            chain:Chains.Vaulta,
            walletPlugin: new WalletPluginPrivateKey(privateKey)
        },
        {
            transactPlugins: [new TransactPluginResourceProvider()],
        })


    // Performs an updateauth transaction to change the keys/permissions of the account
    console.log(await session.transact({
        actions:[
            // Updates the owner permission
            {
                account: 'eosio',
                name: 'updateauth',
                authorization: [PermissionLevel.from({
                    actor: Name.from(account),
                    permission: Name.from('owner')
                })],
                data: {
                    account,
                    permission: 'owner',
                    parent: '',
                    auth: {
                        threshold: 1,
                        keys: [
                            {
                                key: newPublicKey,
                                weight: 1,
                            }
                        ],
                        accounts: [],
                        waits: []
                    }
                },
            },
            {
                account: 'eosio',
                name: 'updateauth',
                authorization: [PermissionLevel.from({
                    actor: Name.from(account),
                    permission: Name.from('owner')
                })],
                data: {
                    account,
                    permission: 'active',
                    parent: 'owner',
                    auth: {
                        threshold: 1,
                        keys: [
                            {
                                key: newPublicKey,
                                weight: 1,
                            }
                        ],
                        accounts: [
                            PermissionLevelWeight.from({
                                permission: {
                                    actor: Name.from(account),
                                    permission: Name.from('eosio.code')
                                },
                                weight: 1
                            })
                        ],
                        waits: []
                    }
                },
            },
        ]
    }));
})();
