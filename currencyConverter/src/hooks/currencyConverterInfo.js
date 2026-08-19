import { useState, useEffect } from "react";

function currencyConverterInfo(currency) {
  const [data, SetData] = useState({});
  useEffect(() => {
    fetch(
      `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`,
    )
      .then((res) => {
        res.json();
      })
      .then((res) => SetData(res[currency]))
      .catch((error) => console.log("Error", error));
  }, [currency]);
  console.log(data);
  return data;
}
export default currencyConverterInfo;
