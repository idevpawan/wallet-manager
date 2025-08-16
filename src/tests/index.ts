import { encryptKey, decryptKey } from "../utils";
import { expect, test } from "vitest";

test("should encrypt and decrypt private key correctly", () => {
  const key = "0xTest1234567890";
  const password = "test123";
  const encrypted = encryptKey(key, password);
  expect(decryptKey(encrypted, password)).toBe(key);
});
