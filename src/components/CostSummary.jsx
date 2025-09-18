import { useState, useEffect } from "react";

export const CostSummary = () => {
  const [productCost, setProductCost] = useState(0);
  const [overhead, setOverhead] = useState(0);
  const [margin, setMargin] = useState(0);
  const [usdRate, setUsdRate] = useState(1);
  const [productPrice, setProductPrice] = useState(0);
  const [usdPrice, setUsdPrice] = useState(0);

  const calculate = () => {
    const costs = window.globalCosts || {};
    const sum =
      Number(costs.warp || 0) +
      Number(costs.weft || 0) +
      Number(costs.greige || 0) +
      Number(costs.processing || 0) +
      Number(costs.cmt || 0) +
      Number(costs.accessory || 0);
    setProductCost(sum);

    const price = (sum + Number(overhead)) * (1 + Number(margin) / 100);
    setProductPrice(price);
    setUsdPrice(price / Number(usdRate));
  };

  useEffect(() => {
    window.addEventListener("costUpdated", calculate);
    return () => window.removeEventListener("costUpdated", calculate);
  }, [overhead, margin, usdRate]);

  return (
    <div className="space-y-2 mt-4">
      <div className="flex justify-between">
        <span className="font-medium">Product Cost:</span> <span>{productCost}</span>
      </div>
      <div className="flex justify-between">
        <span className="font-medium">Product Price:</span>{" "}
        <span>{productPrice.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span className="font-medium">USD Price:</span> <span>{usdPrice.toFixed(2)}</span>
      </div>
      <input
        type="number"
        placeholder="Overhead"
        value={overhead}
        onChange={e => setOverhead(e.target.value)}
        className="w-full border rounded p-2"
      />
      <input
        type="number"
        placeholder="Margin %"
        value={margin}
        onChange={e => setMargin(e.target.value)}
        className="w-full border rounded p-2"
      />
      <input
        type="number"
        placeholder="USD Rate"
        value={usdRate}
        onChange={e => setUsdRate(e.target.value)}
        className="w-full border rounded p-2"
      />
    </div>
  );
};
