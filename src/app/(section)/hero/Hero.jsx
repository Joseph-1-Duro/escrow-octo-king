import ContentWrapper from "@/components/layout/ContentWrapper";
import Navbar from "@/components/layout/Navbar";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <header className="hero">
      <Navbar />

      <section className="hero__section">
        <ContentWrapper>
          <div className="hero__section-content">
            <h4 className="label">
              Announcing our next round of funding. <a>Read more <span><ArrowRight /></span></a>
            </h4>
            <h1>Secure escrow for commercial real estate</h1>
            <p>
              Streamline cooperate property transactions with verified security and transparency
            </p>
            <div className="ctas">
              <a className="btn-primary">Get Started</a>
              <a className="btn-secondary">
                Learn More<span><ArrowRight /></span></a>
            </div>
          </div>
        </ContentWrapper>
      </section>
    </header>
  )
}