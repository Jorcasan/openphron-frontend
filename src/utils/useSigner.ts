import { providers } from "ethers"
import { useMemo } from "react"
import { Config, useConnectorClient } from "wagmi"

export const clientToSigner = (client: any): any => {
    const { account, chain, transport } = client
    const network = {
        chainId: chain.id,
        name: chain.name,
        ensAddress: chain.contracts?.ensRegistry?.address,
    }
    const provider = new providers.Web3Provider(transport, network)
    const signer = provider.getSigner(account.address)
    return signer
}

export const useEthersSigner = ({ chainId }: { chainId?: number } = {}): any => {
    const { data: client } = useConnectorClient<Config>({ chainId })
    return useMemo(() => (client ? clientToSigner(client) : undefined), [client])
}

export const saveAddress = (address: string | undefined) => {
    if (!address) return;
    localStorage.setItem("userAddress", address);
    console.log("User Address is successly changed!")
}

export const useChainId = () => {
    const { data: client } = useConnectorClient<Config>({});
    return client?.chain.id;
}