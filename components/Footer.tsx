import Link from "next/link";
import { companyLinks, products, socialLinks } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/assets/site/logo-white.png" alt="Treepz" />
          <p>Treepz builds the technology that powers ground transportation.</p>
          <a href="mailto:marketing@treepz.com">marketing@treepz.com</a>
        </div>

        <div className="footer-col">
          <span className="footer-label">PRODUCTS</span>
          {products.map((product) => (
            <Link key={product.slug} href={`/book-a-demo?product=${product.slug}`}>
              {product.name}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <span className="footer-label">COMPANY</span>
          {companyLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/problem-we-solve">The problem we solve</Link>
          <a href="mailto:marketing@treepz.com">Contact</a>
          <span className="footer-label spaced">SOCIAL</span>
          {socialLinks.map((item) => (
            <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bar">
        <span>© {new Date().getFullYear()} TREEPZ</span>
        <span className="footer-badge">PREVIEW BUILD</span>
      </div>
    </footer>
  );
}
