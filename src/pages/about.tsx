import Link from "next/link";

export default function About() {
  return (
    <main className="about-page">

      {/* About Introduction */}
      <section className="about-hero">

        <p className="section-subtitle">
          GET TO KNOW US
        </p>

        <h1>
          About <span>Lumina</span>
        </h1>

        <p className="about-intro">
          Your simple and reliable online shopping destination.
        </p>

        <p className="about-description">
          At Lumina, we believe shopping should be easy,
          convenient and enjoyable. We bring together
          everyday products to make your shopping
          experience simple and comfortable.
        </p>

      </section>

      {/* Who We Are */}
      <section className="about-info">

        <div className="about-info-box">

          <h2>Who We Are</h2>

          <p>
            Lumina is an online shopping destination where
            you can explore a variety of products in one place.
            From clothing and jewelry to electronics, we aim
            to make finding your everyday essentials easier.
          </p>

        </div>

        <div className="about-info-box">

          <h2>Our Mission</h2>

          <p>
            Our mission is to provide a simple and convenient
            shopping experience by bringing useful products
            together with easy browsing and a user-friendly
            online store.
          </p>

        </div>

      </section>

      {/* Why Choose Lumina */}
      <section className="about-benefits">

        <p className="section-subtitle">
          THE LUMINA EXPERIENCE
        </p>

        <h2>Why Choose Lumina?</h2>

        <div className="about-benefits-grid">

          <div className="about-benefit-card">

            <h3>Easy Shopping</h3>

            <p>
              Browse different product categories
              and find what you need easily.
            </p>

          </div>

          <div className="about-benefit-card">

            <h3>Variety of Products</h3>

            <p>
              Discover clothing, jewelry,
              electronics and more.
            </p>

          </div>

          <div className="about-benefit-card">

            <h3>Simple Experience</h3>

            <p>
              Enjoy a clean and convenient
              online shopping experience.
            </p>

          </div>

        </div>

      </section>

      {/* Closing Section */}
      <section className="about-closing">

        <h2>
          Simple Shopping.
          <br />
          <span>Better Experience.</span>
        </h2>

        <p>
          Discover your everyday essentials at Lumina.
        </p>

        <Link href="/products" className="about-shop-button">
          Explore Products →
        </Link>

      </section>

    </main>
  );
}