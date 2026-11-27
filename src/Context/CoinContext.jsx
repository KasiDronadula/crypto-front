
import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CoinContext = createContext();

const CoinContextProvider = (props) => {
  const [allCoin, setAllCoin] = useState([]);
  const [currency, setCurrency] = useState({
    name: "usd",
    symbol: "$",
  });

  useEffect(() => {
    const fetchAllCoin = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/api/coins/markets?currency=${currency.name}`
        );

        const data = await res.json();
        setAllCoin(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAllCoin();
  }, [currency.name]);

  const contextValue = {
    allCoin,
    currency,
    setCurrency,
  };

  return (
    <CoinContext.Provider value={contextValue}>
      {props.children}
    </CoinContext.Provider>
  );
};

export default CoinContextProvider;
