import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./contract";

function App() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("");

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask not found");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);

    if (CONTRACT_ADDRESS) {
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        provider
      );

      const rawBalance = await contract.balanceOf(accounts[0]);
      const decimals = await contract.decimals();
      setBalance(ethers.formatUnits(rawBalance, decimals));
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>React Web3 dApp</h2>

      {!account && (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}

      {account && (
        <>
          <p><strong>Connected:</strong> {account}</p>
          {balance && <p><strong>Token Balance:</strong> {balance}</p>}
        </>
      )}
    </div>
  );
}

export default App;
