import Head from "next/head";
import Image from "next/image";
import type { GetServerSideProps } from "next";
import { ProductService } from "@/services/products-services";
import CartButton from "@/components/Cart/CartButton";
import BuyNowButton from "@/components/Cart/BuyNowButton";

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

type ProductPageProps = {
    product: Product | null;
};

export const getServerSideProps: GetServerSideProps<ProductPageProps> = async (
    context
) => {
    const productId = context.params?.productId as string;

    const product = await ProductService.getProductById(
        Number(productId)
    );

    return {
        props: {
            // undefined can't be serialized, so use null when not found
            product: product ?? null,
        },
    };
};

export default function ProductPage({ product }: ProductPageProps) {
    if (!product) {
        return (
            <>
                <Head>
                    <title>Product Not Found</title>
                </Head>

                <main className="container py-5">
                    <h2>Product not found!</h2>
                </main>
            </>
        );
    }

    return (
        <>
        <Head>
            <title>{product.title}</title>
        </Head>

        <main className="product-details-page">
            <div className="container py-5">

                <div className="product-details-card">
                    <div className="row g-4 align-items-center">

                        <div className="col-md-5">
                            <div className="product-details-image">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    width={300}
                                    height={350}
                                    className="img-fluid"
                                    style={{ objectFit: "contain" }}
                                    unoptimized
                                />
                            </div>
                        </div>

                        <div className="col-md-7">

                            <span className="product-details-category">
                                {product.category}
                            </span>

                            <h1 className="product-details-title">
                                {product.title}
                            </h1>

                            <p className="product-details-description">
                                {product.description}
                            </p>

                            <div className="product-details-rating">
                                <span>★</span>
                                <strong>{product.rating?.rate}</strong>
                                <small>
                                    ({product.rating?.count} reviews)
                                </small>
                            </div>

                            <h2 className="product-details-price">
                                ${product.price.toFixed(2)}
                            </h2>

                            <p className="product-stock">
                                In Stock
                            </p>

                            <div className="product-details-buttons">

                                <CartButton product={product} />

                                <BuyNowButton product={product} />

                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </main>
        </>
    );
}
