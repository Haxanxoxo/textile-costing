import { useState } from "react";
import buyersData from "../data/buyers.json";

export const BuyerSelector = () => {
  const [buyer, setBuyer] = useState("");

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium text-gray-700">Buyer</label>
      <select
        value={buyer}
        onChange={(e) => setBuyer(e.target.value)}
        className="w-full border rounded p-2"
      >
        <option value="">Select Buyer</option>
        {buyersData.map((b) => (
          <option key={b.id} value={b.name}>{b.name}</option>
        ))}
      </select>
    </div>
  );
};
