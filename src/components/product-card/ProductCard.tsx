import React from "react";
import Link from "next/link";
import Image from "next/image";
import CartButton from "@/components/Cart/CartButton";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating?: {
    rate: number;
    count: number;
  };
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard(props: ProductCardProps) {
  const prod = props.product;

  if (!prod) return null;

  return (
    <div className="lumina-product-card h-100">

      <Link
        href={`/products/${prod.id}`}
        className="lumina-product-link"
      >
        <div className="lumina-product-image">
          <Image
            src={prod.image}
            width={150}
            height={180}
            alt={prod.title}
            style={{ objectFit: "contain" }}
            unoptimized
          />
        </div>

        <div className="lumina-product-info">
          <small className="lumina-product-category">
            {prod.category}
          </small>

          <h6 className="lumina-product-title">
            {prod.title}
          </h6>

          <div className="lumina-product-rating">
            ★ {prod.rating?.rate}
            <span>
              {prod.rating?.count} ratings
            </span>
          </div>

          <h5 className="lumina-product-price">
            ${prod.price.toFixed(2)}
          </h5>
        </div>
      </Link>

      <div className="lumina-product-buttons">

        <Link
          href={`/products/${prod.id}`}
          className="view-details-button"
        >
          View Details
        </Link>

          <CartButton product={prod} />
        

      </div>
    </div>
  );
}