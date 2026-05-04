import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import type { StorySection } from '@/lib/property-data';

export function SectionPanel({
    section,
    index,
    reversed
}: {
    section: StorySection;
    index: number;
    reversed?: boolean;
}) {
    const panelVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const contentVariants: Variants = {
        hidden: { opacity: 0, x: reversed ? 50 : -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                ease: 'easeOut' as const
            }
        }
    };

    const figureVariants: Variants = {
        hidden: { opacity: 0, x: reversed ? -50 : 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                ease: 'easeOut' as const
            }
        }
    };

    return (
        <motion.section
            className={`story-section panel ${reversed ? 'is-reversed' : ''}`}
            id={section.id}
            data-section-id={section.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={panelVariants}
        >
            <motion.div className="story-copy" variants={contentVariants}>
                <p className="eyebrow">{String(index + 1).padStart(2, '0')} / {section.eyebrow}</p>
                <h2>{section.title}</h2>
                <p className="story-lede">{section.copy}</p>
                <ul className="story-bullets">
                    {section.bullets.map((bullet, i) => (
                        <motion.li
                            key={bullet}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        delay: 0.3 + i * 0.1
                                    }
                                }
                            }}
                        >
                            {bullet}
                        </motion.li>
                    ))}
                </ul>
            </motion.div>

            <motion.figure className="story-figure" variants={figureVariants}>
                <div className="story-image-frame">
                    <Image
                        src={section.image.src}
                        alt={section.image.alt}
                        className="story-image"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                <figcaption>{section.eyebrow}</figcaption>
            </motion.figure>
        </motion.section>
    );
}

