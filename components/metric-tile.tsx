'use client';

import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import type { Metric } from '@/lib/property-data';

export function MetricTile({ metric, index }: { metric: Metric; index?: number }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3
    });

    const isNumeric = metric.value && !isNaN(parseFloat(metric.value.replace(/,/g, '').replace('+', '')));

    return (
        <article className="metric-card" ref={ref} style={index !== undefined ? { animationDelay: `${index * 80}ms` } : undefined}>
            <p className="metric-label">{metric.label}</p>
            <p className="metric-value">
                {isNumeric && inView ? (
                    <CountUp
                        start={0}
                        end={parseFloat(metric.value.replace(/,/g, '').replace('+', ''))}
                        duration={2.75}
                        separator=","
                        suffix={metric.value.includes('+') ? '+' : ''}
                        useEasing={true}
                    />
                ) : (
                    metric.value
                )}
            </p>
            <p className="metric-note">{metric.note}</p>
        </article>
    );
}
