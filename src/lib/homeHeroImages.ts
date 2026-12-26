import productDataJSON from "@/data/productData";

export type HomeHeroParallaxProduct = {
  title: string;
  link: string;
  thumbnail: string;
};

function normalizeSite(url: string) {
  try {
    const host = new URL(url.startsWith("http") ? url : `https://${url}`).hostname;
    return host.replace(/^www\./, "").toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

function shortTitle(full: string) {
  const head = full.split(/\s[–—-]\s/)[0]?.trim() ?? full;
  return head.length > 42 ? `${head.slice(0, 40)}…` : head;
}

/** Extra portfolio sites (local screenshots) not always in productData. */
const LEGACY_HERO_PROJECTS: HomeHeroParallaxProduct[] = [
  {
    title: "Kalinga Interiors",
    link: "https://kalingainteriors.in/",
    thumbnail: "/images/prjtImages/prj3.png",
  },
  {
    title: "Watersol Technologies",
    link: "https://watersol.co.in/",
    thumbnail: "/images/prjtImages/prj4.png",
  },
  {
    title: "DesignSkp",
    link: "https://designskp.com/",
    thumbnail: "/images/prjtImages/prj6.png",
  },
  {
    title: "Running Notations",
    link: "https://runningnotations.in/",
    thumbnail: "/images/prjtImages/prj7.png",
  },
  {
    title: "O.M.S. School",
    link: "https://omsschool.in/",
    thumbnail: "/images/prjtImages/prj9.png",
  },
  {
    title: "Jiana Infrahomes",
    link: "https://jianainfrahomes.com/",
    thumbnail: "/images/prjtImages/prj10.png",
  },
];

function buildHomeHeroParallaxProducts(): HomeHeroParallaxProduct[] {
  const seen = new Set<string>();
  const list: HomeHeroParallaxProduct[] = [];

  const add = (item: HomeHeroParallaxProduct) => {
    if (!item.link || !item.thumbnail) return;
    const key = normalizeSite(item.link);
    if (seen.has(key)) return;
    seen.add(key);
    list.push(item);
  };

  type PortfolioProject = {
    title: string;
    image: string;
    website?: string;
  };

  for (const project of productDataJSON.result.projects as PortfolioProject[]) {
    if (!project.website) continue;
    add({
      title: shortTitle(project.title),
      link: project.website,
      thumbnail: project.image,
    });
  }

  for (const legacy of LEGACY_HERO_PROJECTS) {
    add(legacy);
  }

  return list;
}

/** All unique client website screenshots for the home hero (auto-built from portfolio + legacy). */
export const HOME_HERO_PARALLAX_PRODUCTS: HomeHeroParallaxProduct[] =
  buildHomeHeroParallaxProducts();