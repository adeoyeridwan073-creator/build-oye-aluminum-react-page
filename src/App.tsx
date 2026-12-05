import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About, Process, Products, Services } from "./components/Sections";
import Roofing from "./components/Roofing";
import Estimator from "./components/Estimator";
import { Contact, Footer } from "./components/Contact";
import ContactButtons from "./components/ContactButtons";
import type { CalculatorType, RoofingProduct } from "./data";
import { LanguageProvider } from "./i18n";

export default function App() {
  // Shared so product links can open the form or estimator with the right item already chosen.
  const [service, setService] = useState("");
  const [calculatorType, setCalculatorType] = useState<CalculatorType>("Aluminium systems");
  const [roofProduct, setRoofProduct] = useState<RoofingProduct>("Longspan");

  const estimateRoofing = (product: RoofingProduct) => {
    setCalculatorType("Roofing sheets");
    setRoofProduct(product);
  };

  return (
    <LanguageProvider>
      <div className="overflow-x-hidden pb-14 md:pb-0">
        <Navbar />
        <main>
          <Hero />
          <Services onEnquire={setService} />
          <Products onEnquire={setService} />
          <Roofing onEstimate={estimateRoofing} />
          <Estimator
            calculatorType={calculatorType}
            onCalculatorTypeChange={setCalculatorType}
            roofProduct={roofProduct}
            onRoofProductChange={setRoofProduct}
          />
          <About />
          <Process />
          <Contact service={service} onServiceChange={setService} />
        </main>
        <Footer />
      </div>
      <ContactButtons />
    </LanguageProvider>
  );
}
