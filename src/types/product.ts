export type Product = {
  title: string;
  reviews: number;
  price: string;
  discountedPrice: number;
  id: number;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
};
