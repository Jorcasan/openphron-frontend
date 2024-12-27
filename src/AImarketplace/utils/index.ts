export const styledString = (str: string, limit: number = 20): string => {
    return str.length > limit ? str.slice(0, limit) + '...' : str
}

export const styledBigInt = (bigNum: number, decimals: number = 18): number => {
    return Number(bigNum / 10 ** decimals)
}