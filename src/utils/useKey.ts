import { v4 as uuidv4 } from 'uuid';
import CryptoJS from 'crypto-js';

export const generateApiKey = () => {
    const prefix = 'openphron_';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let apiKey = prefix;

    for (let i = 0; i < 30 - prefix.length; i++) {
        apiKey += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    
    return apiKey;
};

// using uuid module
export const generateApiKeyWithUUID = () => {
    const prefix = 'openphron_';
    return prefix + uuidv4().replace(/-/g, '').slice(0, 23);
};

// using crypto-js module
export const generateApiKeyWithCryptoJs = () => {
    const prefix = 'openphron_';
    const randomBytes = CryptoJS.lib.WordArray.random(16).toString(CryptoJS.enc.Base64);
    return prefix + randomBytes.slice(0, 23); // Adjust length as needed
};

// using web crypto api
export const generateWebCryptoApiKey = () => {
    const prefix = 'openphron_';
    const array = new Uint32Array(7);
    window.crypto.getRandomValues(array);
    const randomString = Array.from(array).map(num => num.toString(36)).join('');
    return prefix + randomString.slice(0, 23); // Adjust to get the desired length
};