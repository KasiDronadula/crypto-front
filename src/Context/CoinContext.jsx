
import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CoinContext = createContext();

const CoinContextProvider = (props) => {
  const [allCoin, setAllCoin] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [currency, setCurrency] = useState({
    name: "usd",
    symbol: "$",
  });

  useEffect(() => {
    const fetchAllCoin = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `https://crypto-back-production-d125a585.up.railway.app/api/coins/markets?currency=${currency.name}`
        );

        if (!res.ok) {
          throw new Error(`API Error: ${res.status}`);
        }

        const data = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response");
        }

        setAllCoin(data);

        console.log("Crypto data loaded:", data.length);

      } catch (err) {
        console.error("Error fetching crypto data:", err);
        setError(err.message);
        setAllCoin([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllCoin();
  }, [currency.name]);

  const contextValue = {
    allCoin,
    currency,
    setCurrency,
    loading,
    error,
  };

  return (
    <CoinContext.Provider value={contextValue}>
      {props.children}
    </CoinContext.Provider>
  );
};

export default CoinContextProvider;
