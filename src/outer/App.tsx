import { useState } from "react";
import { Header } from "./atomic/organisms/Header";
import type { Page, ProductData } from "./types";
import { Footer } from "./atomic/organisms/Footer";
import { Products } from "./atomic/organisms/Products";

function App() {
  const [query, setQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<Page>({
    name: "books",
  });
  const [cart, setCart] = useState<ProductData[]>([]);
  const [products, setProducts] = useState<ProductData[]>([]);

  return (
    <div className="w-full h-full min-h-dvh bg-zinc-50 flex flex-col">
      <Header
        updateQuery={setQuery}
        query={query}
        cartList={cart}
        currentPage={currentPage}
        updatePage={setCurrentPage}
      />
      <Products list={products} updateCart={setCart} />
      <Footer />
    </div>
  );
}

export default App;
