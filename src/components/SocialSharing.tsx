import { JSX } from "react";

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
        <i className="fab fa-twitter" />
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
        <i className="fab fa-facebook-f" />
      </button>

      <button
        className="social-share-btn"
        onClick={() =>
          share("https://www.linkedin.com/shareArticle?url=https://aileana.com")
        }
        aria-label="Share on LinkedIn"
      >
        <i className="fab fa-linkedin-in" />
      </button>

      <button
        className="social-share-btn"
        onClick={() => share("https://wa.me/?text=Check%20out%20AIleana")}
        aria-label="Share on WhatsApp"
      >
        <i className="fab fa-whatsapp" />
      </button>
    </section>
  );
}
