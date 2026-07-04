export interface RichText {
    nodes: string[];
}

export interface MediaImage {
    src: string;
    alt: string;
}

export interface SeoMeta {
    title?: string;
}

export interface HomePageMeta {
    seo?: SeoMeta;
    hero_title: string;
    hero_description: RichText;
    image: MediaImage;
}

export interface ServiceEntryMetaItem {
    title: string;
    abbreviation: string;
    theme: string;
    description: RichText;
    start_price: number;
}

export interface ServicesPageMeta {
    seo?: SeoMeta;
    title: string;
    description: RichText;
}

export interface WorkHistoryItemGroup {
    company_name: string;
    from: { timestamp: number };
}

export interface AboutPageMeta {
    seo?: SeoMeta;
    title: string;
    description: RichText;
    education_title: string;
    education_description: RichText;
    education_degrees: string[];
    work_history_title: string;
    work_history_description: RichText;
    work_history_items: WorkHistoryItemGroup[];
    cover_image: MediaImage;
    awards_title: RichText;
    awards_items: {
        place: string;
        title: string;
        date: { timestamp: number };
    }[];
}

export interface PortfolioEntryMetaItem {
    seo?: SeoMeta;
    title: string;
    slug: string;
    project_no: string;
    brand_name: string;
    role: string;
    date: { timestamp: number };
    description: RichText;
    gallery: MediaImage[];
    theme: string;
}

export interface PortfolioPageMeta {
    seo?: SeoMeta;
    title: string;
    description: RichText;
}

export interface TestimonialEntryMetaItem {
    title: string;
    author_image: MediaImage;
    content: RichText;
}

export interface TestimonialsPageMeta {
    seo?: SeoMeta;
    title: string;
    description: RichText;
}

export interface LegalPageEntry {
    meta: { title: string };
    content: RichText;
}