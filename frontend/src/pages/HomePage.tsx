import {
  BannerCarousel,
  CTASection,
  ContactSection,
  FAQSection,
  PopularProducts,
  StaticPage,
} from "../components/home";
import { staticPages } from "../config/staticPages";
import { useHomeData, useHomeFavorites } from "../hooks/home";

interface HomePageProps {
  section?: keyof typeof staticPages;
}

export default function HomePage({ section }: HomePageProps) {
  const { banners, products, loading } = useHomeData();
  const { isFavorite, handleToggleFavorite } = useHomeFavorites();

  if (section && staticPages[section]) {
    return <StaticPage section={section} />;
  }

  const activeBanners = banners.filter((b) => b.active);

  return (
    <>
      <BannerCarousel banners={activeBanners} />
      <PopularProducts
        products={products}
        loading={loading}
        isFavorite={isFavorite}
        onToggleFavorite={handleToggleFavorite}
      />
      <FAQSection />
      <ContactSection />
      <CTASection />
    </>
  );
}
