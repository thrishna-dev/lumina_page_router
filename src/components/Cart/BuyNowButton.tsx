import { useRouter } from "next/router";

type BuyNowButtonProps = {
    product: {
        id: number;
        title: string;
        price: number;
        image: string;
        category: string;
    };
};

export default function BuyNowButton({ product }: BuyNowButtonProps) {
    const router = useRouter();

    function handleBuyNow() {
        const productData = encodeURIComponent(JSON.stringify(product));

        router.push(
            `/payment?type=direct&product=${productData}`
        );
    }

    return (
        <button
            type="button"
            className="details-buy-button"
            onClick={handleBuyNow}
        >
            Buy Now
        </button>
    );
}