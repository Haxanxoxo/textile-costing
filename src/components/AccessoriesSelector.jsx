import { useState } from "react";
import accessoriesData from "../data/accessories.json";

export const AccessoriesSelector = () => {
  const [accessory, setAccessory] = useState("");

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium text-gray-700">Accessories</label>
      <select
        value={accessory}
        onChange={e => setAccessory(e.target.value)}
        className="w-full border rounded p-2"
      >
        <option value="">Select Accessory</option>
        {accessoriesData.map(a => (
          <option key={a.name} value={a.cost}>{a.name} - {a.cost}</option>
        ))}
      </select>
    </div>
  );
};
