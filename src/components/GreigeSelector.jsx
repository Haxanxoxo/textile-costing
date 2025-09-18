import { useState } from "react";
import greigesData from "../data/greiges.json";

export const GreigeSelector = () => {
  const [greige, setGreige] = useState("");

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium text-gray-700">Greige</label>
      <select
        value={greige}
        onChange={e => setGreige(e.target.value)}
        className="w-full border rounded p-2"
      >
        <option value="">Select Greige</option>
        {greigesData.map(g => (
          <option key={g.quality} value={g.cost}>{g.quality} - {g.cost}</option>
        ))}
      </select>
    </div>
  );
};
