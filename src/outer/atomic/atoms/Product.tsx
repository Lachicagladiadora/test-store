import type { Dispatch, SetStateAction } from "react";
import type { ProductData } from "../../types";
type ProductProps = {
  product: ProductData;
  updateCart: Dispatch<SetStateAction<ProductData[]>>;
};

export const Product = ({ updateCart, product }: ProductProps) => {
  return (
    <div className="p-4 rounded-xl bg-neutral-200 shadow-md flex flex-col gap-3.5">
      <img src="" alt="" className="h-48 w-full object-contain" />
      <div>
        <h1>{product.title}</h1>
        <p>{product.details.description}</p>
      </div>
      <button
        className="px-4 py-2 text-white bg-fuchsia-600 rounded-xl hover:bg-fuchsia-500"
        disabled={product.status === "available" ? false : true}
        onClick={() => updateCart((p) => [...p, product])}
      >
        {product.status === "available" ? "Add to cart" : "Out of stock"}
      </button>
    </div>
  );
};
