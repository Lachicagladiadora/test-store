import { useState } from "react";
import { Header } from "./atomic/organisms/Header";
import type { Page, ProductData } from "./types";
import { Footer } from "./atomic/organisms/Footer";
import { Products } from "./atomic/organisms/Products";
import axios from "axios";
import mock from "./mocks/$mock.js";
// const axios = require("axios");
// const mock = require("./mocks/$mock.js");

function App() {
  const [query, setQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<Page>({
    name: "books",
  });
  const [cart, setCart] = useState<ProductData[]>([]);
  const [products, setProducts] = useState<ProductData[]>([]);

  mock();

  axios.get("http://localhost:5173/api/products").then((response) => {
    /* ... */
    console.log({ response });
  });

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
