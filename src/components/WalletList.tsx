import { useSelector } from "react-redux";
import { ethers } from "ethers";
import { decryptKey } from "../utils";
import { useEffect, useState } from "react";
import Button from "./Button";

export default function WalletList() {
  const wallets = useSelector((state: any) => state.wallets);
  const [balances, setBalances] = useState({});

  const getBalance = async (address: string) => {
    const provider = new ethers.JsonRpcProvider(
      "https://api.zan.top/eth-sepolia"
    );
    const balance = await provider.getBalance(address);
    setBalances((b) => ({ ...b, [address]: ethers.formatEther(balance) }));
  };

  useEffect(() => {
    wallets.forEach((w: any) => getBalance(w.address));
  }, [wallets]);

  const viewPrivateKey = (encryptedKey: string) => {
    const password = prompt("Enter password to view:");
    const key = decryptKey(encryptedKey, password || "");
    alert(key || "Wrong password");
  };

  return (
    <ul className="wallet-list">
      {wallets.map((w: any) => (
        <li className="card" key={w.address}>
          {w.address} —{" "}
          {`${balances[w.address as keyof typeof balances]} Sepolia ETH` ||
            "Fetching..."}
          <div className="flex gap-2">
            <Button onClick={() => getBalance(w.address)}>Get Balance</Button>
            <Button onClick={() => viewPrivateKey(w.encryptedKey)}>
              View Private Key
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
