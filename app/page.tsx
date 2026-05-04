import { DeckShell } from '@/components/deck-shell';
import { propertyData } from '@/lib/property-data';

export default function Page() {
    return <DeckShell initialProperty={propertyData} />;
}
