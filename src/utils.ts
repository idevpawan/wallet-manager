import CryptoJS from "crypto-js";

export const encryptKey = (privateKey: string, password: string) => {
  return CryptoJS.AES.encrypt(privateKey, password).toString();
};

export const decryptKey = (ciphertext: string, password: string) => {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, password);
    return bytes.toString(CryptoJS.enc.Utf8) || null;
  } catch {
    return null;
  }
};
