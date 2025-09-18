import { useState } from "react";
import processingsData from "../data/processings.json";

export const ProcessingSelector = () => {
  const [process, setProcess] = useState("");

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium text-gray-700">Processing</label>
      <select
        value={process}
        onChange={e => setProcess(e.target.value)}
        className="w-full border rounded p-2"
      >
        <option value="">Select Processing</option>
        {processingsData.map(p => (
          <option key={p.type} value={p.cost}>{p.type} - {p.cost}</option>
        ))}
      </select>
    </div>
  );
};
