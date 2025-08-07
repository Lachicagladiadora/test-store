export type Page = {
  name: string;
};

type Status = "available" | "discontinued" | "out_of_stock" | "" | null;

export type ProductData = {
  title: string;
  cost: string | null;
  category: string;
  details: {
    description: string;
    weight: string;
    dimensions: {
      width: number | string;
      height: number | string;
      depth: number;
    };
  };
  created_at: string;
  isAvailable: string;
  status: Status;
  metadata: {
    id: string;
    tags: string[];
  };
};
