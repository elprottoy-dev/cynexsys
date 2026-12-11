const sheets = [
  { rows: [0, 197, 399, 581, 717], slugs: ["solarfield", "snowtech", "clima", "medicore-suite"] },
  { rows: [0, 204, 416, 599, 788], slugs: ["spendox", "deshojobazar-commerce-network", "eduverse-portal", "cashflow-cynex-rcm-dashboard"] },
  { rows: [0, 196, 400, 598, 788], slugs: ["routeiq", "autotrade-ai", "climateiq", "mediscreen"] },
  { rows: [0, 179, 352, 528, 700], slugs: ["visigate", "krishoker-shor", "aquasmart-feeder", "orbisvoice"] },
  { rows: [0, 217, 420, 621, 788], slugs: ["chainvote", "raid-or-run", "arlearnhub", "synapse"] },
  { rows: [0, 201, 397, 589, 788], slugs: ["omnia", "nexgrid", "autoforge", "assistant"] },
  { rows: [0, 213, 424, 617, 788], slugs: ["cynexsys-erp", "koposia", "mejoss", "research-os"] },
];

const banners = new Map(sheets.flatMap(({ rows, slugs }, sheet) => slugs.map((slug, row) => {
  const top = rows[row] + (row === 0 ? 0 : 2);
  const bottom = rows[row + 1] - (row === slugs.length - 1 ? 0 : 2);
  const height = bottom - top;
  return [slug, {
    src: `/ui-ux/study-${sheet + 1}.webp`,
    height,
    offset: 100 * top / (rows[rows.length - 1] - height),
  }] as const;
})));

export const portfolioCardClass = "h-full [&>div:last-child]:flex [&>div:last-child]:h-full [&>div:last-child]:flex-col";
export const portfolioBannerFrame = "grid aspect-[1400/216] shrink-0 place-items-center overflow-hidden bg-slate-950";

export function PortfolioBanner({ slug, title }: { slug: string; title: string }) {
  const banner = banners.get(slug);
  if (!banner) return null;

  return (
    <div className={portfolioBannerFrame}>
      <img
        src={banner.src}
        alt={`${title} UI/UX concept`}
        loading="lazy"
        decoding="async"
        className="block w-full object-cover"
        style={{
          aspectRatio: `1400 / ${banner.height}`,
          objectPosition: `center ${banner.offset}%`,
        }}
      />
    </div>
  );
}
