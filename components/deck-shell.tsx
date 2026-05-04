'use client';

import { useEffect, useState, startTransition } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ModuleId, PropertyData } from '@/lib/property-data';
import { inquirySchema, type Inquiry } from '@/lib/schema';
import { MetricTile } from '@/components/metric-tile';
import { SectionPanel } from '@/components/section-panel';

export function DeckShell({ initialProperty }: { initialProperty: PropertyData }) {
    const [property, setProperty] = useState(initialProperty);
    const [activeSection, setActiveSection] = useState(initialProperty.sections[0]?.id ?? 'why');
    const [activeModule, setActiveModule] = useState<ModuleId>(initialProperty.modules[0]?.id ?? 'events');

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<Inquiry>({
        resolver: zodResolver(inquirySchema),
        defaultValues: {
            interest: 'Retail leasing'
        }
    });

    useEffect(() => {
        let isMounted = true;

        fetch('/api/property')
            .then((response) => response.json())
            .then((data: PropertyData) => {
                if (isMounted) {
                    startTransition(() => {
                        setProperty(data);
                        setActiveSection(data.sections[0]?.id ?? 'why');
                        setActiveModule(data.modules[0]?.id ?? 'events');
                    });
                }
            })
            .catch(() => undefined);

        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>('[data-section-id]');

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((left, right) => right.intersectionRatio - left.intersectionRatio);

                if (visible[0]?.target.id) {
                    startTransition(() => {
                        setActiveSection(visible[0].target.id);
                    });
                }
            },
            {
                rootMargin: '-18% 0px -55% 0px',
                threshold: [0.15, 0.3, 0.55]
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, [property.sections]);

    const jumpTo = (id: string) => {
        startTransition(() => {
            setActiveSection(id);
        });

        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const currentModule = property.modules.find((module) => module.id === activeModule) ?? property.modules[0];

    const onSubmit = async (data: Inquiry) => {
        const toastId = toast.loading('Sending inquiry...');

        const response = await fetch('/api/inquiry', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            toast.success('Inquiry sent successfully!', { id: toastId });
            reset();
            return;
        }

        toast.error('Something went wrong. Please try again.', { id: toastId });
    };

    return (
        <div className="deck-app">
            <aside className="rail panel">
                <div className="brand-lockup">
                    <p className="eyebrow">Interactive sales deck</p>
                    <h1>{property.subject}</h1>
                    <p>{property.position}</p>
                </div>

                <div className="rail-summary">
                    <span>{property.location}</span>
                    <span>{property.audience}</span>
                </div>

                <nav className="rail-nav" aria-label="Deck sections">
                    {property.sections.map((section) => (
                        <button
                            key={section.id}
                            type="button"
                            className={`rail-button ${activeSection === section.id ? 'is-active' : ''}`}
                            onClick={() => jumpTo(section.id)}
                            aria-current={activeSection === section.id ? 'true' : undefined}
                        >
                            <span>{section.eyebrow}</span>
                            <strong>{section.title}</strong>
                        </button>
                    ))}
                </nav>

                <div className="rail-footer">
                    <p className="rail-note">Built to support live sales calls and standalone exploration.</p>
                    <button type="button" className="primary-button" onClick={() => jumpTo('inquiry')}>
                        Start an inquiry
                    </button>
                </div>
            </aside>

            <main className="deck-main">
                {/* Floating navigation + persistent CTA */}
                <div className="floating-nav" aria-hidden={false}>
                    <div className="nav-dots" role="navigation" aria-label="Quick sections">
                        {property.sections.map((section) => (
                            <button
                                key={section.id}
                                type="button"
                                className={`nav-dot ${activeSection === section.id ? 'is-active' : ''}`}
                                onClick={() => jumpTo(section.id)}
                                aria-label={section.title}
                                title={section.title}
                            />
                        ))}
                    </div>

                    <button className="floating-cta primary-button" onClick={() => jumpTo('inquiry')}>
                        Request a Lease
                    </button>
                </div>

                <section className="hero panel" id="hero" data-section-id="hero">
                    <div className="hero-media hero-video-wrap">
                        <video
                            className="hero-video"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            poster={property.hero.poster}
                        >
                            <source src={property.hero.videoSrc} type="video/mp4" />
                        </video>
                        <div className="hero-scrim" />
                    </div>
                    <div className="hero-content">
                        <motion.div
                            initial={{ opacity: 0, y: 32 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        >
                            <h2 className="hero-title">{property.hero.title}</h2>
                            <p className="hero-subtitle">{property.hero.subtitle}</p>
                            <p className="hero-kicker">{property.hero.kicker}</p>
                        </motion.div>
                    </div>
                </section>

                <section className="metrics-grid" data-section-id="metrics">
                    {property.metrics.map((metric, i) => (
                        <MetricTile key={metric.label} metric={metric} index={i} />
                    ))}
                </section>

                {property.sections.map((section, i) => (
                    <SectionPanel key={section.id} section={section} index={i} reversed={i % 2 !== 0} />
                ))}

                <section
                    className="modules panel"
                    id="modules"
                    data-section-id="modules"
                    aria-labelledby="modules-heading"
                >
                    <div className="module-heading">
                        <h2 id="modules-heading">Platform Modules</h2>
                        <div className="module-tabs">
                            {property.modules.map((module) => (
                                <button
                                    key={module.id}
                                    type="button"
                                    className={`module-tab ${activeModule === module.id ? 'is-active' : ''}`}
                                    onClick={() => setActiveModule(module.id)}
                                >
                                    {module.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="module-content">
                        <p className="module-summary">{currentModule.summary}</p>
                        <div className="module-details">
                            <ul className="module-bullets">
                                {currentModule.bulletPoints.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                            <div className="module-metrics">
                                {currentModule.metrics.map((metric) => (
                                    <div key={metric.label} className="module-metric">
                                        <strong>{metric.value}</strong>
                                        <span>{metric.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button type="button" className="primary-button" onClick={() => jumpTo('inquiry')}>
                            {currentModule.action}
                        </button>
                    </div>
                </section>

                <section
                    className="inquiry panel"
                    id="inquiry"
                    data-section-id="inquiry"
                    aria-labelledby="inquiry-heading"
                >
                    <div className="inquiry-copy">
                        <h2 id="inquiry-heading">Start an inquiry</h2>
                        <p>
                            Interested in learning more? Get in touch with our leasing and partnership team to explore
                            opportunities.
                        </p>
                    </div>
                    <form className="inquiry-form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input id="name" type="text" {...register('name')} />
                            {errors.name && <p className="form-error">{errors.name.message}</p>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input id="email" type="email" {...register('email')} />
                            {errors.email && <p className="form-error">{errors.email.message}</p>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="company">Company</label>
                            <input id="company" type="text" {...register('company')} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="interest">Area of Interest</label>
                            <select id="interest" {...register('interest')}>
                                <option>Retail leasing</option>
                                <option>Event partnership</option>
                                <option>Venue sponsorship</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="form-group form-group-full">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" {...register('message')} />
                        </div>
                        <button type="submit" className="primary-button" disabled={isSubmitting}>
                            {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                        </button>
                    </form>
                </section>

                <footer className="deck-footer">
                    <p>&copy; {new Date().getFullYear()} Dubai Mall. All rights reserved.</p>
                    <p className="footer-note">
                        This is a fictional project for demonstration purposes. All content is illustrative.
                    </p>
                </footer>
            </main>
        </div>
    );
}
