import { BRAND, OPENING_HOURS, NAV_LINKS } from "../lib/constants";

export default function Footer() {
  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden pt-20 pb-8 px-6 md:px-12"
      style={{
        background: "linear-gradient(to bottom, #1A1310 0%, #0F0B09 100%)",
      }}
    >
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(232,192,125,0.4), transparent)",
        }}
      />

      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-accent) 1px, transparent 0)`,
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg border border-white/10"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
                  color: "var(--color-bg)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                M
              </div>
              <div>
                <div
                  className="text-lg font-bold font-heading tracking-wide"
                  style={{ color: "var(--color-bg)" }}
                >
                  Menata Coffee & Eatery
                </div>
                <div
                  className="text-sm font-accent italic opacity-80"
                  style={{ color: "var(--color-secondary)" }}
                >
                  Ruang Tenang untuk Kopi & Cerita
                </div>
              </div>
            </div>

            <p
              className="text-sm leading-relaxed mb-8 max-w-sm font-body opacity-60"
              style={{ color: "var(--color-bg)" }}
            >
              Cafe estetik dengan suasana tenang, intimate, dan natural di jantung
              Cianjur. Courtyard outdoor kami menjadi ruang favorit untuk kopi,
              kerja, dan cerita.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background: "rgba(245,241,235,0.05)",
                  border: "1px solid rgba(232,192,125,0.2)",
                  color: "var(--color-bg)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(245,241,235,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(245,241,235,0.05)";
                }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background: "rgba(245,241,235,0.05)",
                  border: "1px solid rgba(232,192,125,0.2)",
                  color: "var(--color-bg)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(245,241,235,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(245,241,235,0.05)";
                }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.271-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.291.173-1.414z"/></svg>
              </a>
              <a
                href={BRAND.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background: "rgba(245,241,235,0.05)",
                  border: "1px solid rgba(232,192,125,0.2)",
                  color: "var(--color-bg)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(245,241,235,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(245,241,235,0.05)";
                }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/></svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h4
              className="text-sm font-semibold mb-6 tracking-[0.2em] uppercase font-body"
              style={{ color: "var(--color-secondary)" }}
            >
              Navigasi
            </h4>
            <ul className="space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm transition-colors duration-200 font-body opacity-60 hover:opacity-100"
                    style={{
                      color: "var(--color-bg)",
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h4
              className="text-sm font-semibold mb-6 tracking-[0.2em] uppercase font-body"
              style={{ color: "var(--color-secondary)" }}
            >
              Jam Buka
            </h4>
            <ul className="space-y-4 w-full">
              {OPENING_HOURS.map((h) => (
                <li key={h.days} className="flex flex-col gap-1 items-center lg:items-start">
                  <span
                    className="text-xs font-body opacity-50"
                    style={{ color: "var(--color-bg)" }}
                  >
                    {h.days}
                  </span>
                  <span
                    className="text-sm font-medium font-body"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {h.open} – {h.close}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h4
                className="text-sm font-semibold mb-4 tracking-[0.2em] uppercase font-body"
                style={{ color: "var(--color-secondary)" }}
              >
                Kontak
              </h4>
              <a
                href={`tel:${BRAND.phone}`}
                className="text-sm transition-colors block font-body opacity-60 hover:opacity-100"
                style={{
                  color: "var(--color-bg)",
                }}
              >
                📞 {BRAND.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: "rgba(232,192,125,0.15)" }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs font-body opacity-40"
            style={{ color: "var(--color-bg)" }}
          >
            © {new Date().getFullYear()} {BRAND.name}. Semua hak dilindungi.
          </p>
          <p
            className="text-xs font-accent italic opacity-60"
            style={{
              color: "var(--color-bg)",
            }}
          >
            "Ruang Tenang untuk Kopi & Cerita"
          </p>
        </div>
      </div>
    </footer>
  );
}
