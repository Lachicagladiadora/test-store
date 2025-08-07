import { type Dispatch, type SetStateAction } from "react";
import type { ProductData } from "../../types";
import { Product } from "../atoms/Product";

type ProductsProps = {
  list: ProductData[];
  updateCart: Dispatch<SetStateAction<ProductData[]>>;
};

export const Products = ({ updateCart, list }: ProductsProps) => {
  return (
    <div className="flex-1 flex flex-wrap gap-5 items-center justify-center py-6 bg-neutral-200">
      {list.map((c) => (
        <Product key={c.metadata.id} product={c} updateCart={updateCart} />
      ))}
    </div>
  );
};
