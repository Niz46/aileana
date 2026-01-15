import { JSX } from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function SocialSharing(): JSX.Element {
  const share = (url: string) => window.open(url, "_blank");

  return (
    <section className="social-sharing animate-on-scroll">
      <button
        className="social-share-btn"
        onClick={() =>
          share("https://twitter.com/intent/tweet?text=Check%20out%20AIleana")
        }
        aria-label="Share on Twitter"
      >
        <FaTwitter />
      </button>

      <button
        className="social-share-btn"
        onClick={() =>
          share(
            "https://www.facebook.com/sharer/sharer.php?u=https://aileana.com"
          )
        }
        aria-label="Share on Facebook"
      >
        <FaFacebook />
      </button>

      <button
        className="social-share-btn"
        onClick={() =>
          share("https://www.linkedin.com/shareArticle?url=https://aileana.com")
        }
        aria-label="Share on LinkedIn"
      >
        <FaLinkedin />
      </button>

      <button
        className="social-share-btn"
        onClick={() => share("https://wa.me/?text=Check%20out%20AIleana")}
        aria-label="Share on WhatsApp"
      >
        <FaWhatsapp />
      </button>
    </section>
  );
}
