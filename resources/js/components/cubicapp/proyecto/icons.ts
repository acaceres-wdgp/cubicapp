import type { LucideIcon } from 'lucide-react';
import {
    Calendar,
    CircleCheck,
    Database,
    FilePlus,
    FileText,
    Hash,
    Layers,
    MapPin,
} from 'lucide-react';
import type { ProjectIconKey } from '@/data/demo';

/** Íconos de lucide-react equivalentes a los SVG del diseño de las pestañas del proyecto. */
export const projectIcons: Record<ProjectIconKey, LucideIcon> = {
    document: FileText,
    layers: Layers,
    database: Database,
    check: CircleCheck,
    calendar: Calendar,
    hash: Hash,
    'document-plus': FilePlus,
    pin: MapPin,
};
