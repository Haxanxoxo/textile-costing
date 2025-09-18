import { useState } from "react";
import stylesData from "../data/styles.json";

export const StyleSelector = () => {
  const [style, setStyle] = useState("");

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium text-gray-700">Style</label>
      <select
        value={style}
        onChange={(e) => setStyle(e.target.value)}
        className="w-full border rounded p-2"
      >
        <option value="">Select Style</option>
        {stylesData.map((s) => (
          <option key={s.id} value={s.name}>{s.name}</option>
        ))}
      </select>
    </div>
  );
};
