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

type ProductsPageProps = {
    products: Product[];
};

async function getProducts(): Promise<Product[]> {
    const productResp = await ProductService.getProducts();
    return productResp;
}

export const getServerSideProps: GetServerSideProps<ProductsPageProps> = async () => {
    const products = await getProducts();

    return {
        props: { products },
    };
};

export default function Products({ products }: ProductsPageProps) {

    return (
        <>
            <Head>
                <title>Products | Lumina</title>
            </Head>

        <main className="lumina-products-page">
            <section className="products-banner">
                <p>EXPLORE LUMINA</p>
                <h1>Our Products</h1>
                <p>
                    Discover your everyday essentials and find
                    something you love.
                </p>
            </section>

            <section className="products-section">
                <div className="products-heading">
                    <div>
                        <h2>All Products</h2>
                        <p>Find your favorites from our collection.</p>
                    </div>

                    <span>{products.length} Products</span>
                </div>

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
            </section>
        </main>
        </>
    );
}