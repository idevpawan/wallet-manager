import { createSlice } from "@reduxjs/toolkit";

export const walletsSlice = createSlice({
  name: "wallets",
  initialState: [] as any,
  reducers: {
    addWallet: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("wallets", JSON.stringify(state));
    },
    setWallets: (_, action) => action.payload,
  },
});

export const { addWallet, setWallets } = walletsSlice.actions;
export default walletsSlice.reducer;
