import { UI_COPY, type Locale } from '@/data/site';
import { TIMELINE_DATA } from '@/data/timeline';
import { ENGINEERING_SCENES } from '@/data/engineering-scenes';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getAllPostMeta } from '@/lib/blog';
import { Navbar } from '@/components/Navbar';
import { SectionRailScrollbar } from '@/components/SectionRailScrollbar';
import { HeroSection } from '@/components/HeroSection';
import { ScrollytellingTimeline } from '@/components/ScrollytellingTimeline';
import { EngineeringShowcase } from '@/components/EngineeringShowcase';
import { PortfolioSection } from '@/components/PortfolioSection';
import { BlogPreviewSection } from '@/components/BlogPreviewSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const sections = UI_COPY[locale].sections;
  const timeline = TIMELINE_DATA[locale];
  const scenes = ENGINEERING_SCENES[locale];
  const projects = PORTFOLIO_DATA[locale].slice(0, 4);
  const posts = getAllPostMeta(locale);

  return (
    <div className="min-h-screen bg-cream text-carbon">
      <Navbar locale={locale} activePath="home" />
      <SectionRailScrollbar sections={sections} />
      <main>
        <HeroSection locale={locale} />
        <ScrollytellingTimeline locale={locale} items={timeline} />
        <EngineeringShowcase locale={locale} scenes={scenes} />
        <PortfolioSection locale={locale} projects={projects} showViewAll />
        <BlogPreviewSection locale={locale} posts={posts} showViewAll />
        <ContactSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
