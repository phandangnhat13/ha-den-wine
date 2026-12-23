import Picture from "./Picture";

/**
 * Homepage advertisement banner: the supplied promo graphic (qc.webp) shown
 * as-is below the header in a centred banner frame, with a gentle hover
 * effect (soft zoom, slight lift, light sweep). Display only — not a link.
 */
export default function HomeAdBanner() {
  return (
    <section className="home-ad" aria-label="Advertisement">
      <div className="wrap home-ad__inner">
        <div className="home-ad__frame">
          <span className="home-ad__label">Advertisement</span>
          <div className="home-ad__banner" data-reveal="fade">
            <Picture
              name="home-ad-qc"
              widths={[730]}
              sizes="(max-width: 780px) 94vw, 730px"
              alt="Advertisement: Shopee 12.12 sale poster — “Siêu Sale Sinh Nhật”, 2.12 – 13.12, with voucher, free-shipping and birthday-offer banners."
              width={730}
              height={411}
              loading="lazy"
            />
            <span className="home-ad__shine" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
