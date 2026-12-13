/**
 * Questions for the CCTV enquiry (brief, Phase 6/7): property, camera count, indoor/outdoor,
 * installation, location. Options only — no prices or quotations are generated from them.
 * Property types follow the sectors in the company profile.
 */
export interface Option {
  value: string;
  label: string;
}

export const propertyGroups: { label: 'Residential' | 'Commercial'; options: Option[] }[] = [
  {
    label: 'Residential',
    options: [
      { value: 'Home / flat', label: 'Home or flat' },
      { value: 'Residential building / society', label: 'Building or society' },
    ],
  },
  {
    label: 'Commercial',
    options: [
      { value: 'Shop / showroom', label: 'Shop or showroom' },
      { value: 'Office', label: 'Office' },
      { value: 'Factory / warehouse', label: 'Factory or warehouse' },
      { value: 'School / institution', label: 'School or institution' },
      { value: 'Other commercial premises', label: 'Other commercial' },
    ],
  },
];

export const cameraCounts: Option[] = ['1–4', '5–8', '9–16', '17–32', 'More than 32', 'Not sure'].map((v) => ({ value: v, label: v }));

export const coverageOptions: Option[] = [
  { value: 'Indoor', label: 'Indoor' },
  { value: 'Outdoor', label: 'Outdoor' },
  { value: 'Both indoor and outdoor', label: 'Both' },
];

export const installationOptions: Option[] = [
  { value: 'Yes — supply and install', label: 'Supply & install' },
  { value: 'Supply only', label: 'Supply only' },
  { value: 'Service or upgrade an existing system', label: 'Existing system' },
  { value: 'Not sure — please advise', label: 'Not sure' },
];

/** Location is asked as an area only: a full address isn't needed to start, and isn't sent. */
export const LOCATION_HINT = 'Area or locality, e.g. Ulhasnagar 3 — no full address needed';
