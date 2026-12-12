/** The two zones' names (D283), shown over each band. [PLACEHOLDER: words; the look waits for the UI/UX pass, D215] */
const ZONE_WORDS = { nursery: 'Nursery', garden: 'Garden' } as const;

export const ZoneTitle = ({ zone }: { zone: keyof typeof ZONE_WORDS }) => (
  <h2 className="zone-title" data-zone={zone}>{ZONE_WORDS[zone]}</h2>
);
