import Head from "next/head";
import type { GetServerSideProps } from "next";
import ProductCard from "@/components/product-card/ProductCard";
import { ProductService } from "@/services/products-services";

type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
    description: string;
    rating?: {
        rate: number;
        count: number;
    };
};

type CategoryPageProps = {
    categoryName: string;
    products: Product[];
};

function formatCategory(category: string) {
    return category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export const getServerSideProps: GetServerSideProps<CategoryPageProps> = async (
    context
) => {
    const categoryName = context.params?.categoryName as string;

    const allProducts = await ProductService.getProducts();

    const products = allProducts.filter(
        (product) => product.category === categoryName
    );

    return {
        props: { categoryName, products },
    };
};

export default function CategoryPage({
    categoryName,
    products,
}: CategoryPageProps) {
    return (
        <>
            <Head>
                <title>{`${formatCategory(categoryName)} | Lumina`}</title>
            </Head>

        <main className="lumina-products-page">

            <section className="products-banner">
                <p>EXPLORE LUMINA</p>
                <h1>{formatCategory(categoryName)}</h1>
                <p>
                    Discover our collection of{" "}
                    {formatCategory(categoryName).toLowerCase()}.
                </p>
            </section>

            <section className="products-section">

                <div className="products-heading">
                    <div>
                        <h2>{formatCategory(categoryName)}</h2>
                        <p>Find your favorites from our collection.</p>
                    </div>

                    <span>{products.length} Products</span>
                </div>

                {products.length > 0 ? (
                    <div className="row g-4">
                        {products.map((product) => (
                            <div
                                className="col-12 col-sm-6 col-lg-4 col-xl-3"
                                key={product.id}
                            >
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No products found in this category.</p>
                )}

            </section>

        </main>
        </>
    );
}
