import { Header } from "./components/Header";
import { BuyerSelector } from "./components/BuyerSelector";
import { StyleSelector } from "./components/StyleSelector";
import { ProductSelector } from "./components/ProductSelector";
import { YarnSelector } from "./components/YarnSelector";
import { GreigeSelector } from "./components/GreigeSelector";
import { ProcessingSelector } from "./components/ProcessingSelector";
import { AccessoriesSelector } from "./components/AccessoriesSelector";
import { CostSummary } from "./components/CostSummary";

export const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <Header />
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded p-6 md:p-8 space-y-4">
        <BuyerSelector />
        <StyleSelector />
        <ProductSelector />
        <YarnSelector />
        <GreigeSelector />
        <ProcessingSelector />
        <AccessoriesSelector />
        <CostSummary />
      </div>
    </div>
  );
};
