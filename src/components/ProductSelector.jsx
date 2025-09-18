import { useState } from "react";
import productsData from "../data/products.json";

export const ProductSelector = () => {
  const [product, setProduct] = useState("");

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium text-gray-700">Product</label>
      <select
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        className="w-full border rounded p-2"
      >
        <option value="">Select Product</option>
        {productsData.map((p) => (
          <option key={p.id} value={p.name}>{p.name}</option>
        ))}
      </select>
    </div>
  );
};
