import type { GetServerSideProps } from "next";

type CategoryProductsProps = {
  categoryName: string;
  productId: string;
  color: string | null;
  size: string | null;
};

// Pages Router has no `searchParams` prop - the query string comes from context.query
export const getServerSideProps: GetServerSideProps<CategoryProductsProps> = async (
  context
) => {
  const categoryName = context.params?.categoryName as string;
  const productId = context.params?.productId as string;
  // context.query also contains the route params, so only pick the real query string values
  const searchParams = {
    color: context.query.color,
    size: context.query.size,
  };
  console.log("Search Params:", { params: context.params, searchParams });
  console.log("Category Name:", categoryName);
  console.log("Product Name:", productId);
  console.log("searchParams:", searchParams);
  const color = searchParams.color;
  const size = searchParams.size;

  return {
    props: {
      categoryName,
      productId,
      // undefined can't be serialized, so use null when the param is missing
      color: typeof color === "string" ? color : null,
      size: typeof size === "string" ? size : null,
    },
  };
};

export default function CategoryProducts({
  categoryName,
  productId,
  color,
  size,
}: CategoryProductsProps) {
  return (
    <div>
      <h2>Category Products Page</h2>
      <p>Category: {categoryName}</p>
      <p>Product ID: {productId}</p>
      <p>Color: {color}</p>
      <p>Size: {size}</p>
    </div>
  );
}
