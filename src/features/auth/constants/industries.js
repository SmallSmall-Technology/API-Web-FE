// TODO: temporary list — the design doesn't specify the options yet.
// Replace with the real list (or load it from the API) once confirmed.
// The register endpoint takes the industry name as shown, so value === label.
const INDUSTRIES = [
  'Technology',
  'Fintech',
  'Banking & financial services',
  'E-commerce & retail',
  'Real estate & property',
  'Insurance',
  'Telecommunications',
  'Other',
]

export const INDUSTRY_OPTIONS = INDUSTRIES.map((name) => ({ value: name, label: name }))
