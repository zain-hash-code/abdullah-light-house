export interface Site {
  name: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  themeColor: string;
  skipToMainLabel: string;
  navWhatsappLabel: string;
}

export interface Seo {
  title: string;
  metaDescription: string;
  keywords: string[];
  ogImage: string;
  twitterCard: "summary" | "summary_large_image" | "app" | "player";
}

export interface Contact {
  phone: string;
  email: string;
  address: string;
  mapUrl: string;
  /** Google Maps embed iframe `src` URL */
  mapEmbedSrc?: string;
  whatsapp: string;
  hours: string;
}

export interface Social {
  facebook: string;
  instagram: string;
  whatsapp: string;
  tiktok: string;
}

export interface HeroCta {
  label: string;
  href: string;
}

export interface Hero {
  headline: string;
  subheadline: string;
  ctaPrimary: HeroCta;
  ctaSecondary: HeroCta;
  badge: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Product {
  id: number | string;
  name: string;
  category: string;
  badge: string;
  image: string;
  description: string;
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TrustPoint {
  icon: string;
  title: string;
  description: string;
}

export interface WhyChooseUs {
  heading: string;
  stats: Stat[];
  points: TrustPoint[];
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Gallery {
  heading: string;
  subheading: string;
  images: GalleryImage[];
}

export interface CtaButton {
  label: string;
  href: string;
}

export interface Cta {
  heading: string;
  subheading: string;
  primaryBtn: CtaButton;
  secondaryBtn: CtaButton;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface Footer {
  tagline: string;
  quickLinksTitle: string;
  contactTitle: string;
  links: FooterLink[];
  copyright: string;
  madeIn: string;
}

export interface FeaturedProductsSection {
  heading: string;
  subtitle: string;
  enquireButtonLabel: string;
  filterAllLabel: string;
  enquireMessagePrefix: string;
}

export interface FeaturesSection {
  heading: string;
}

export interface TestimonialsSection {
  heading: string;
  subheading: string;
}

export interface Owner {
  name: string;
  role: string;
  bio: string;
  /** Photo URL, or omit / leave empty for generic person icon */
  image?: string;
  /** Display e.g. 0301 7715740; used with tel:+92… link */
  phone?: string;
}

export interface AboutSection {
  kicker: string;
  heading: string;
  subheading: string;
  story: string[];
  ownersTitle: string;
  owners: Owner[];
  showroomNote: string;
}

export interface SiteConfig {
  site: Site;
  seo: Seo;
  contact: Contact;
  social: Social;
  hero: Hero;
  featuresSection: FeaturesSection;
  features: Feature[];
  about: AboutSection;
  featuredProducts: FeaturedProductsSection;
  products: Product[];
  testimonialsSection: TestimonialsSection;
  testimonials: Testimonial[];
  whyChooseUs: WhyChooseUs;
  gallery: Gallery;
  cta: Cta;
  footer: Footer;
}
