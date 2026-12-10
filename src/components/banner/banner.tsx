import { useState } from "react";
import Link from "next/link";

const banners = [
    {
        heading: "WELCOME TO LUMINA",
        title: "Discover Your Everyday Essentials",
        description: "Explore products that make your everyday life better.",
        button: "Shop Now",
        image: "/images/ban1.png",
    },
    {
        heading: "SPECIAL COLLECTION",
        title: "A Little Something for You",
        description: "Discover exciting deals and special collections.",
        button: "Explore Offers",
        image: "/images/ban2.png",
    },
    {
        heading: "SHOP WITH LUMINA",
        title: "Simple Shopping, Better Experience",
        description: "Find your favourites and enjoy shopping with Lumina.",
        button: "Explore Products",
        image: "/images/ban3.png",
    },
];

export default function BannerCarousel() {
    const [currentSlide, setCurrentSlide] = useState(0);

    function nextSlide() {
        setCurrentSlide((currentSlide + 1) % banners.length);
    }

    function previousSlide() {
        setCurrentSlide(
            (currentSlide - 1 + banners.length) % banners.length
        );
    }

    return (
        <section
    className="banner-carousel"
    style={{
        backgroundImage: `url(${banners[currentSlide].image})`,
        height: "480px",
        minHeight: "480px",
        width: "100%",
    }}
>
            <div className="banner-content">
                <p className="banner-heading">
                    {banners[currentSlide].heading}
                </p>

                <h1>{banners[currentSlide].title}</h1>

                <p className="banner-description">
                    {banners[currentSlide].description}
                </p>

                <Link href="/products" className="banner-button">
                    {banners[currentSlide].button}
                </Link>
            </div>

            <button
                className="banner-arrow banner-prev"
                onClick={previousSlide}
                aria-label="Previous banner"
            >
                &#10094;
            </button>

            <button
                className="banner-arrow banner-next"
                onClick={nextSlide}
                aria-label="Next banner"
            >
                &#10095;
            </button>
        </section>
    );
}