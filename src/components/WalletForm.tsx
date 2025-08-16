import { ethers } from "ethers";
import { encryptKey } from "../utils";
import { useDispatch } from "react-redux";
import { addWallet } from "../store/walletsSlice";
import Button from "./Button";

export default function WalletForm() {
  const dispatch = useDispatch();

  const handleGenerate = () => {
    const password = prompt("Enter password for encryption:");
    if (!password) return;

    const wallet = ethers.Wallet.createRandom();
    const encryptedKey = encryptKey(wallet.privateKey, password);

    dispatch(
      addWallet({ address: wallet.address, encryptedKey, network: "sepolia" })
    );
  };

  return <Button onClick={handleGenerate}>Generate New Wallet</Button>;
}
