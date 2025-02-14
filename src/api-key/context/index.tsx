import { createContext, useState } from 'react'

export const ApikeyContext = createContext<any | undefined>(undefined);

const initState = {
    apikeys: []
}

const ApikeyContextProvider = ({ children }) => {
    const [state, setState] = useState(initState);

    const update = (newState: any) => {
        setState((prevState) => ({ ...prevState, newState }))
    }

    return (
        <ApikeyContext.Provider value={{ state, update }} >
            {children}
        </ApikeyContext.Provider>
    );
}

export default ApikeyContextProvider;