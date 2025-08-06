import * as CryptoJS from 'crypto-js';
import { hash as hashSync, verify as compareSync } from 'argon2';

const encryptData = async (data: string): Promise<string> => {
  return await hashSync(data);
};

const compareData = async (data: string, hash: string): Promise<boolean> => {
  return await compareSync(hash, data);
};

const encryptDataCryptoJS = (data: any, key: string) => {
  return CryptoJS.AES.encrypt(data.toString(), key).toString();
};

const decryptDataCryptoJS = (data: string, key: string) => {
  const bytes = CryptoJS.AES.decrypt(data, key);
  return bytes.toString(CryptoJS.enc.Utf8);
};

export { encryptData, compareData, encryptDataCryptoJS, decryptDataCryptoJS };