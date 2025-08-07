import { CATEGORIES } from "../../constants";
import type { Page } from "../../types";

type HeaderProps = {
  updateQuery: (p: string) => void;
  // setProducts: (p: Page) => void;
  currentPage: Page;
  updatePage: (p: Page) => void;
};

export const Header = ({
  updateQuery,
  currentPage,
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
      </div>
      <form className="w-full max-w-[900px] h-1/2 mx-auto flex gap-6 justify-center items-center ">
        <input
          type="text"
          placeholder="Toys"
          className="w-full px-4 py-2 bg-white border border-neutral-200 rounded-xl focus:border-neutral-400 outline-none"
          onChange={(e) => updateQuery(e.target.value)}
        />
        <button>Search</button>
      </form>
    </div>
  );
};
