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

    const recipient = await prompts({
        type: 'text',
        name: 'value',
        message: `Enter the new recipient account name to set for the contract on account ${account}:`
    }).then(res => res.value);

    if(!recipient) {
        throw new Error("You must specify a new recipient account name")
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

    // Reconfigures the contract to a different recipient
    console.log(await session.transact({
        actions:[
            {
                account: account,
                name: 'configure',
                authorization: [PermissionLevel.from({
                    actor: Name.from(account),
                    permission: Name.from('active')
                })],
                data: {
                    recipient,
                },
            },
        ]
    }));
})();
