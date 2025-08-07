import { CATEGORIES } from "../../constants";
import type { Page, ProductData } from "../../types";

type HeaderProps = {
  updateQuery: (p: string) => void;
  query: string;
  currentPage: Page;
  updatePage: (p: Page) => void;
  cartList: ProductData[];
};

export const Header = ({
  updateQuery,
  query,
  currentPage,
  cartList,
  updatePage,
}: HeaderProps) => {
  return (
    <div className="w-full h-28 bg-zinc-200 py-2">
      <div className="w-full max-w-[900px] h-1/2 mx-auto flex justify-between items-center ">
        <button>StoreTest</button>
        {CATEGORIES.map((c) => (
          <button
            onClick={() => updatePage(c)}
            className={`capitalize ${
              currentPage.name === c.name
                ? "font-bold text-fuchsia-700"
                : "text-neutral-800"
            }`}
          >
            {c.name}
          </button>
        ))}
        <button className="relative">
          🛍️
          <div className="absolute size-5 -top-3 -right-3 rounded-full bg-fuchsia-600 text-white text-xs p-0.5">
            {cartList.length}
          </div>
        </button>
      </div>
      <form className="w-full max-w-[900px] h-1/2 mx-auto flex gap-6 justify-center items-center ">
        <input
          type="text"
          placeholder="Toys"
          className="w-full px-4 py-2 bg-white border border-neutral-200 rounded-xl focus:border-neutral-400 outline-none"
          value={query}
          onChange={(e) => updateQuery(e.target.value)}
        />
        <button>Search</button>
      </form>
    </div>
  );
};
