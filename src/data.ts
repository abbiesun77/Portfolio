import type {
    AboutPageMeta,
    HomePageMeta,
    LegalPageEntry,
    PortfolioEntryMetaItem,
    ServiceEntryMetaItem,
    ServicesPageMeta,
    TestimonialEntryMetaItem,
    TestimonialsPageMeta,
    PortfolioPageMeta,
} from './types';

const img = (seed: string, w = 1200, h = 800) => ({
    src: `https://picsum.photos/seed/${seed}/${w}/${h}`,
    alt: seed,
});

const text = (...nodes: string[]) => ({ nodes });

export const homePageMeta: HomePageMeta = {
    seo: { title: 'Abbie — Designer & Developer' },
    hero_title: 'Abbie Sun',
    hero_description: text(
        'Independent designer and developer based in Sydney, crafting brand identities, websites and digital products for ambitious teams worldwide.',
    ),
    image: img('abbie-hero', 1200, 900),
};

export const servicesPageMeta: ServicesPageMeta = {
    seo: { title: 'Services — Abbie' },
    title: 'Services',
    description: text(
        'A focused offering built around brand, product and web. Each engagement is scoped around your goals and shipped with care.',
    ),
};

export const services: ServiceEntryMetaItem[] = [
    {
        title: 'Brand Identity',
        abbreviation: 'BR',
        theme: '#EF4141',
        description: text(
            'Logos, type systems and visual language that make your product impossible to forget.',
        ),
        start_price: 2500,
    },
    {
        title: 'Web Design',
        abbreviation: 'WD',
        theme: '#3A437E',
        description: text(
            'Marketing sites and portfolios designed to convert and built to last.',
        ),
        start_price: 3000,
    },
    {
        title: 'Web Development',
        abbreviation: 'DV',
        theme: '#242424',
        description: text(
            'Fast, accessible front-end builds in Astro and React, deployed on the edge.',
        ),
        start_price: 3500,
    },
    {
        title: 'Product Design',
        abbreviation: 'PD',
        theme: '#FFBF4B',
        description: text(
            'End-to-end UX for SaaS and mobile, from research through to polished interfaces.',
        ),
        start_price: 4000,
    },
    {
        title: 'Art Direction',
        abbreviation: 'AD',
        theme: '#2B261E',
        description: text(
            'Campaign visuals, social systems and content that keep your brand consistent.',
        ),
        start_price: 2000,
    },
    {
        title: 'Consulting',
        abbreviation: 'CO',
        theme: '#525252',
        description: text(
            'Design audits and reviews to help your in-house team move faster.',
        ),
        start_price: 1500,
    },
];

export const aboutPageMeta: AboutPageMeta = {
    seo: { title: 'About — Abbie' },
    title: 'About',
    description: text(
        'I am Abbie, a designer-developer hybrid helping startups and studios ship work that stays relevant. For the last seven years I have partnered with founders to turn rough ideas into living products.',
    ),
    education_title: 'Education',
    education_description: text(
        'Self-taught across design and engineering, with formal training in communication design.',
    ),
    education_degrees: [
        'BA Communication Design',
        'Frontend Masters',
        'Interaction Design Foundation',
        'Hyper Island',
        'Awwwards Academy',
    ],
    work_history_title: 'Work history',
    work_history_description: text(
        'A short list of studios and product teams I have built with.',
    ),
    work_history_items: [
        { company_name: 'Studio Mono', from: { timestamp: Date.parse('2024-01-01') } },
        { company_name: 'Northwind', from: { timestamp: Date.parse('2022-06-01') } },
        { company_name: 'Atelier', from: { timestamp: Date.parse('2020-03-01') } },
        { company_name: 'Freelance', from: { timestamp: Date.parse('2018-01-01') } },
    ],
    cover_image: img('abbie-cover', 1600, 620),
    awards_title: text('Awards & recognition'),
    awards_items: [
        { place: '01', title: 'Awwwards Site of the Day', date: { timestamp: Date.parse('2024-08-01') } },
        { place: '02', title: 'CSS Design Awards Winner', date: { timestamp: Date.parse('2023-11-01') } },
        { place: '03', title: 'FWOTD — FWA of the Day', date: { timestamp: Date.parse('2023-02-01') } },
        { place: '04', title: 'Communication Arts Shortlist', date: { timestamp: Date.parse('2022-09-01') } },
    ],
};

export const portfolioPageMeta: PortfolioPageMeta = {
    seo: { title: 'Portfolio — Abbie' },
    title: 'Portfolio',
    description: text(
        'A selection of recent projects across brand, product and the web.',
    ),
};

export const portfolio: PortfolioEntryMetaItem[] = [
    {
        title: 'Lumen Studio',
        slug: 'lumen-studio',
        project_no: '01',
        brand_name: 'Lumen',
        role: 'Brand & Web',
        date: { timestamp: Date.parse('2024-09-01') },
        description: text(
            'A full rebrand and marketing site for an independent design studio, built around a flexible type system and a quiet, confident tone of voice.',
        ),
        gallery: [
            img('lumen-1', 1200, 800),
            img('lumen-2', 800, 800),
            img('lumen-3', 1200, 800),
            img('lumen-4', 800, 800),
        ],
        theme: '#EF4141',
    },
    {
        title: 'Northwind',
        slug: 'northwind',
        project_no: '02',
        brand_name: 'Northwind',
        role: 'Product Design',
        date: { timestamp: Date.parse('2024-02-01') },
        description: text(
            'End-to-end product design for a logistics platform, covering research, flows and a component system that doubled the team’s shipping speed.',
        ),
        gallery: [
            img('northwind-1', 1200, 800),
            img('northwind-2', 800, 800),
            img('northwind-3', 1200, 800),
        ],
        theme: '#3A437E',
    },
    {
        title: 'Atelier',
        slug: 'atelier',
        project_no: '03',
        brand_name: 'Atelier',
        role: 'Art Direction',
        date: { timestamp: Date.parse('2023-06-01') },
        description: text(
            'Art direction and visual identity for a furniture maker, pairing photography with a warm, restrained layout system.',
        ),
        gallery: [
            img('atelier-1', 1200, 800),
            img('atelier-2', 800, 800),
            img('atelier-3', 1200, 800),
        ],
        theme: '#2B261E',
    },
    {
        title: 'Mono',
        slug: 'mono',
        project_no: '04',
        brand_name: 'Mono',
        role: 'Web Development',
        date: { timestamp: Date.parse('2022-11-01') },
        description: text(
            'A fast, content-driven marketing site built in Astro and deployed on the edge for sub-second loads worldwide.',
        ),
        gallery: [
            img('mono-1', 1200, 800),
            img('mono-2', 800, 800),
            img('mono-3', 1200, 800),
        ],
        theme: '#FFBF4B',
    },
];

export const testimonialsPageMeta: TestimonialsPageMeta = {
    seo: { title: 'Testimonials — Abbie' },
    title: 'Testimonials',
    description: text(
        'Kind words from the people I have built alongside.',
    ),
};

export const testimonials: TestimonialEntryMetaItem[] = [
    {
        title: 'Jules Tanaka, Founder at Lumen',
        author_image: img('jules', 200, 200),
        content: text(
            'Abbie turned a vague brief into a brand we are proud of. Thoughtful, fast and a genuine partner from kickoff to launch.',
        ),
    },
    {
        title: 'Priya N., Head of Product, Northwind',
        author_image: img('priya', 200, 200),
        content: text(
            'Rare to find someone equally fluent in design and engineering. Abbie raised the bar for the whole product team.',
        ),
    },
    {
        title: 'Marc Beyer, Studio Lead at Atelier',
        author_image: img('marc', 200, 200),
        content: text(
            'We commissioned an identity and got a point of view. Every detail landed exactly where we hoped.',
        ),
    },
    {
        title: 'Sara Lim, Marketing at Mono',
        author_image: img('sara', 200, 200),
        content: text(
            'Our site went from slow and noisy to crisp and instant. Inquiries jumped within the first month.',
        ),
    },
];

export const legalPages: LegalPageEntry[] = [
    {
        meta: { title: 'Privacy' },
        content: text(
            'This site does not sell personal data. Anonymous analytics may be used to improve the experience. Contact me to request removal of any personal information.',
        ),
    },
    {
        meta: { title: 'Terms' },
        content: text(
            'Project engagements are governed by a separate written agreement. Content on this site is © Abbie Sun unless stated otherwise.',
        ),
    },
    {
        meta: { title: 'Imprint' },
        content: text(
            'Abbie Sun, Sydney, Australia. Reach out via the contact page for project enquiries.',
        ),
    },
];