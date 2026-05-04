export type StorySection = {
    id: string;
    eyebrow: string;
    title: string;
    copy: string;
    bullets: string[];
    image: {
        src: string;
        alt: string;
    };
};

export type Metric = {
    label: string;
    value: string;
    note: string;
};

export type ModuleId = 'events' | 'sponsorship' | 'leasing';

export type ModuleCard = {
    id: ModuleId;
    title: string;
    summary: string;
    metrics: Metric[];
    bulletPoints: string[];
    action: string;
};

export type PropertyData = {
    subject: string;
    location: string;
    position: string;
    audience: string;
    hero: {
        title: string;
        subtitle: string;
        videoSrc: string;
        poster: string;
        kicker: string;
    };
    metrics: Metric[];
    sections: StorySection[];
    modules: ModuleCard[];
    inquiryEmail: string;
};

function toSvgDataUri(title: string, subtitle: string, accent: string) {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" role="img" aria-label="${title}">
            <defs>
                <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#090909" />
                    <stop offset="55%" stop-color="#141414" />
                    <stop offset="100%" stop-color="#050505" />
                </linearGradient>
                <radialGradient id="glow" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stop-color="${accent}" stop-opacity="0.42" />
                    <stop offset="60%" stop-color="${accent}" stop-opacity="0.08" />
                    <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
                </radialGradient>
            </defs>
            <rect width="1600" height="1000" fill="url(#bg)" />
            <circle cx="1220" cy="180" r="340" fill="url(#glow)" />
            <circle cx="380" cy="840" r="260" fill="url(#glow)" opacity="0.6" />
            <g fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2">
                <path d="M0 760 H1600" />
                <path d="M0 620 H1600" opacity="0.72" />
                <path d="M0 480 H1600" opacity="0.5" />
            </g>
            <g fill="${accent}">
                <rect x="1240" y="320" width="230" height="420" rx="18" opacity="0.18" />
                <rect x="1120" y="360" width="86" height="340" rx="14" opacity="0.12" />
            </g>
            <text x="90" y="790" fill="#f6f1e8" font-family="Arial, sans-serif" font-size="74" font-weight="700">${title}</text>
            <text x="90" y="860" fill="#b8aea1" font-family="Arial, sans-serif" font-size="30">${subtitle}</text>
        </svg>`;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const propertyData: PropertyData = {
    subject: 'Dubai Mall',
    location: 'Downtown Dubai, United Arab Emirates',
    position: 'A district-scale retail, dining, and entertainment platform beside Burj Khalifa',
    audience: 'Global luxury shoppers, regional families, tourists, and high-intent event audiences',
    hero: {
        title: 'The ultimate lifestyle destination.',
        subtitle:
            'Experience the best of retail, dining, and entertainment in the heart of Dubai.',
        videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        poster: 'https://images.pexels.com/photos/2249602/pexels-photo-2249602.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        kicker: 'Interactive pitch deck'
    },
    metrics: [
        {
            label: 'Retail depth',
            value: '1,200+',
            note: 'Retail and dining points of interest across the property'
        },
        {
            label: 'Premium pull',
            value: 'Luxury-led',
            note: 'Positioned for flagship, elevated, and destination brands'
        },
        {
            label: 'Entertainment mix',
            value: 'Always-on',
            note: 'Attraction density that extends dwell time and repeat visits'
        },
        {
            label: 'Partnership format',
            value: 'Lease + media + events',
            note: 'Built for commercial conversations that can expand over time'
        }
    ],
    sections: [
        {
            id: 'why',
            eyebrow: 'Why this property',
            title: 'A retail engine with the scale of a regional platform.',
            copy:
                'A mixed-use destination where retail, tourism, dining, entertainment, and live moments reinforce one another.',
            bullets: [
                'Strategic location in Downtown Dubai',
                'High-intent visitor flow',
                'Supports premium retail and experience-led activations',
                'Built for sales teams'
            ],
            image: {
                src: 'https://images.pexels.com/photos/3769999/pexels-photo-3769999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                alt: 'City skyline and destination-scale development at dusk'
            }
        },
        {
            id: 'retail',
            eyebrow: 'Retail environment',
            title: 'Merchandise density that supports luxury, fashion, and fast-moving retail.',
            copy:
                'The property brings together high-demand categories, aspirational positioning, and a diverse visitor profile.',
            bullets: [
                'Flagship-ready storefronts',
                'Pop-up and campaign moments',
                'Category mix from luxury to discovery retail',
                'Experience-based merchandising strategy'
            ],
            image: {
                src: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                alt: 'High-end retail interior with bright architectural lighting'
            }
        },
        {
            id: 'lifestyle',
            eyebrow: 'Dining & lifestyle',
            title: 'Food becomes part of the reason people stay, return, and share.',
            copy:
                'Dining is a lifestyle anchor, with cafes, signature concepts, and social dining zones.',
            bullets: [
                'Daypart coverage from lunch to social dining',
                'Lifestyle positioning that extends dwell time',
                'Content-friendly spaces for influencers',
                'Fit for brands that want association with taste'
            ],
            image: {
                src: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                alt: 'Upscale dining tables and warm ambient lighting'
            }
        },
        {
            id: 'entertainment',
            eyebrow: 'Attractions & entertainment',
            title: 'The differentiator that turns a shopping trip into a destination visit.',
            copy:
                'Entertainment and family-oriented attractions drive repeat traffic and longer visits.',
            bullets: [
                'Entertainment for family, tourist, and evening audiences',
                'Content moments that translate into social visibility',
                'Venue story that coexists with retail',
                'Flexible for future expansions'
            ],
            image: {
                src: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                alt: 'Large-scale illuminated attraction with visitors in motion'
            }
        },
        {
            id: 'events',
            eyebrow: 'Events & platform',
            title: 'A commercial stage for launches, appearances, and booking conversations.',
            copy:
                'The property is a live platform for concerts, brand launches, seasonal campaigns, and premium private events.',
            bullets: [
                'Event-ready storytelling',
                'Sponsor logic for tiers and campaigns',
                'Supports convention and performance extensions',
                'Clear next step for sales teams'
            ],
            image: {
                src: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                alt: 'Live event crowd with stage lighting and performance energy'
            }
        }
    ],
    modules: [
        {
            id: 'events',
            title: 'Events module',
            summary: 'Turn the property into a booking engine for launches, performances, and premium gatherings.',
            metrics: [
                { label: 'Use cases', value: 'Launches / concerts / previews', note: 'Built for high-energy brand moments' },
                { label: 'Audience fit', value: 'Influencers + VIPs + shoppers', note: 'Good for social amplification' },
                { label: 'Commercial CTA', value: 'Request availability', note: 'Can route to venue and sales teams' }
            ],
            bulletPoints: [
                'Pitch the destination as a stage with built-in audience gravity',
                'Package event spaces as premium inventory with content value',
                'Provide enough context for producers to start a serious conversation'
            ],
            action: 'Open the booking conversation'
        },
        {
            id: 'sponsorship',
            title: 'Sponsorship module',
            summary: 'Frame the property as a media and activation platform for partner brands.',
            metrics: [
                { label: 'Formats', value: 'Takeovers / signage / sampling', note: 'Flexible enough for seasonal campaigns' },
                { label: 'Brand value', value: 'Attention + dwell time', note: 'Designed for high recall' },
                { label: 'Commercial CTA', value: 'See partnership tiers', note: 'Useful for agencies and brand teams' }
            ],
            bulletPoints: [
                'Show how brands can own moments inside the property',
                'Position audience quality as a better signal than pure reach',
                'Leave room for a custom sponsorship deck later'
            ],
            action: 'Explore partnership tiers'
        },
        {
            id: 'leasing',
            title: 'Leasing paths',
            summary: 'Segment the pitch by category so each retailer sees the right story.',
            metrics: [
                { label: 'Luxury', value: 'Flagship storytelling', note: 'For prestige labels and statement stores' },
                { label: 'Retail', value: 'Growth-ready formats', note: 'For mid-tier and category expansion' },
                { label: 'Pop-up', value: 'Campaign-driven entry', note: 'For seasonal and test-and-learn activations' }
            ],
            bulletPoints: [
                'Tailor the pitch to category and commercial intent',
                'Use modular sections to swap in more detailed leasing data later',
                'Keep the deck scalable without a rewrite'
            ],
            action: 'Match the right leasing route'
        }
    ],
    inquiryEmail: 'commercial@demo-destination.com'
};
