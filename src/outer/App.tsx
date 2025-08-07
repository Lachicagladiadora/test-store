import { useEffect, useState } from "react";
import { Header } from "./atomic/organisms/Header";
import type { Page, ProductData } from "./types";
import { Footer } from "./atomic/organisms/Footer";
import { Products } from "./atomic/organisms/Products";
import axios from "axios";
import AxiosMockAdapter from "axios-mock-adapter";
import { PRODUCTS } from "../inner/constants";
import { PAGE_OFFSET } from "./constants";

const mock = new AxiosMockAdapter(axios);

mock.onGet("/products", { params: { searchText: "" } }).reply(200, {
  products: PRODUCTS,
});

function App() {
  const [query, setQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<Page>({
    name: "books",
  });
  const [cart, setCart] = useState<ProductData[]>([]);
  const [products, setProducts] = useState<ProductData[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const getProducts = async () => {
      mock
        .onGet("/products", { params: { searchText: query, page } })
        .reply(200, {
          products: PRODUCTS.filter((c) =>
            c.title?.toLowerCase().includes(query.toLowerCase())
          ).slice((page - 1) * PAGE_OFFSET + 1, page * PAGE_OFFSET),
        });
      console.log({ query });
      const res = await axios.get<ProductData[]>("/products", {
        params: { searchText: query },
      });
      const data = res.data.products;
      console.log({ res, data });
      setProducts(data);
    };
    getProducts();
  }, [query, page]);
  console.log({ products });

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
      <div className="flex gap-3 items-center justify-center bg-neutral-200 pb-4">
        <button
          className="px-4 py-2 text-black bg-yellow-500 rounded-xl hover:bg-yellow-400"
          onClick={() =>
            setPage((p) => {
              if (p === 1) return;
              return p - 1;
            })
          }
        >
          ◀︎
        </button>
        <button className="px-4 py-2 text-black bg-yellow-500 rounded-xl hover:bg-yellow-400">
          {page}
        </button>
        <button
          className="px-4 py-2 text-black bg-yellow-500 rounded-xl hover:bg-yellow-400"
          onClick={() =>
            setPage((p) => {
              if (p === PRODUCTS.length) return;
              return p + 1;
            })
          }
        >
          ▶︎
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default App;
