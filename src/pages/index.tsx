import Link from "next/link";
import Image from "next/image";
import BannerCarousel from "@/components/banner/banner";
export default function Home() {
  return (
    <main className="home-page">
      <BannerCarousel />

      {/* Shop by Category */}
      <section className="category-section">
        <p className="section-subtitle">EXPLORE LUMINA</p>

        <h2>Shop by Category</h2>

        <div className="category-grid">

          <Link href="/category/mens-shirts" className="category-card">
            <h3>Men&apos;s Clothing</h3>
          </Link>

          <Link href="/category/womens-dresses" className="category-card">
            <h3>Women&apos;s Clothing</h3>
          </Link>

          <Link href="/category/laptops" className="category-card">
            <h3>Electronics</h3>
          </Link>

          <Link href="/category/womens-jewellery" className="category-card">
            <h3>Jewelry</h3>
          </Link>

        </div>
      </section>

      {/* Special Offers Section */}
      <section className="offer-section">

        <p className="section-subtitle">SPECIAL OFFERS</p>

        <h2>Offers for you</h2>

        <div className="offer-grid">

          {/* Men's Clothing */}
          <Link href="/category/mens-shirts" className="offer-card-link">
            <div className="offer-card">

              <div className="offer-image">
                <Image
                  src="/images/boy.png"
                  alt="Men's clothing"
                  fill
                  unoptimized
                />

                <div className="offer-discount">
                  Up to 25% Off
                </div>
              </div>

              <h3>Men&apos;s clothing</h3>

            </div>
          </Link>

          {/* Women's Clothing */}
          <Link href="/category/womens-dresses" className="offer-card-link">
            <div className="offer-card">

              <div className="offer-image">
                <Image
                  src="/images/girl.png"
                  alt="Women's clothing"
                  fill
                  unoptimized
                />

                <div className="offer-discount">
                  Up to 35% Off
                </div>
              </div>

              <h3>Women&apos;s clothing</h3>

            </div>
          </Link>

          {/* Electronics */}
          <Link href="/category/laptops" className="offer-card-link">
            <div className="offer-card">

              <div className="offer-image">
                <Image
                  src="/images/elect.png"
                  alt="Electronics"
                  fill
                  unoptimized
                />

                <div className="offer-discount">
                  Up to 30% Off
                </div>
              </div>

              <h3>Electronics</h3>

            </div>
          </Link>

          {/* Jewelry */}
          <Link href="/category/womens-jewellery" className="offer-card-link">
            <div className="offer-card">

              <div className="offer-image">
                <Image
                  src="/images/jewel.png"
                  alt="Jewelry"
                  fill
                  unoptimized
                />

                <div className="offer-discount">
                  Up to 40% Off
                </div>
              </div>

              <h3>Jewelry</h3>

            </div>
          </Link>

        </div>

      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <p className="section-subtitle">THE LUMINA EXPERIENCE</p>

        <h2>Shopping made simple</h2>

        <div className="benefits-grid">

          <div className="benefit-card">
            <h3>Easy Delivery</h3>
            <p>
              Get your favourite products delivered to your doorstep.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Easy Shopping</h3>
            <p>
              Enjoy a simple and convenient shopping experience.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Quality Products</h3>
            <p>
              Discover products that match your everyday needs.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}