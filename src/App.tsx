import WalletForm from "./components/WalletForm";
import WalletList from "./components/WalletList";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setWallets } from "./store/walletsSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedWallets = localStorage.getItem("wallets");
    if (storedWallets) {
      dispatch(setWallets(JSON.parse(storedWallets)));
    }
  }, [dispatch]);

  return (
    <div>
      <div className="flex justify-center">
        <WalletForm />
      </div>
      <WalletList />
    </div>
  );
}

export default App;
