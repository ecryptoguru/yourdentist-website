export function slugifyCategory(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface CategoryMeta {
  intro: string;
  meta: string;
}

export const categoryMeta: Record<string, CategoryMeta> = {
  'Local Guide': {
    intro:
      'Yourdentist Dental Clinic is beside Shibani Enclave on E Canal Road in Bomikhal. Find directions from Rasulgarh, Jharpada and Saheed Nagar, and check the morning and evening hours before you travel.',
    meta: 'Local guides to choosing a dental clinic in Bhubaneswar — directions, timings, reviews, and pricing from Yourdentist Dental Clinic, Bomikhal.',
  },
  'Root Canal': {
    intro:
      'Planning a root canal in Bhubaneswar? Find out what to ask about X-rays, the number of visits, a final filling or crown and follow-up care.',
    meta: 'Root canal treatment in Bhubaneswar, including questions about cost, laser assistance, appointments and recovery.',
  },
  Orthodontics: {
    intro:
      'Compare fixed braces and removable aligners for children, teens and adults. Find questions to ask about fitting, review visits and retainers in Bomikhal.',
    meta: 'Braces and clear aligners in Bhubaneswar, including appointment planning, costs and care during treatment.',
  },
  'Dental Implants': {
    intro:
      'Dental implants in Bhubaneswar — cost factors, procedure steps, recovery timelines, and long-term care. Replace missing teeth with a consultation about implants at Yourdentist Dental Clinic.',
    meta: 'Dental implants in Bhubaneswar — price guide, procedure steps, recovery, and long-term care from Yourdentist Dental Clinic.',
  },
  'Cosmetic Dentistry': {
    intro:
      'Smile designing, veneers, teeth whitening, and aesthetic dentistry in Bhubaneswar. Explore treatment options from Yourdentist Dental Clinic.',
    meta: 'Cosmetic dentistry in Bhubaneswar — smile designing, veneers, whitening costs, procedures, and results from Yourdentist.',
  },
  'Laser Dentistry': {
    intro:
      'Advanced laser dentistry in Bhubaneswar — root canals, gum treatment, frenectomy, and teeth whitening.',
    meta: 'Laser dentistry in Bhubaneswar — root canals, gum treatment, and whitening at Yourdentist.',
  },
  'Oral Hygiene': {
    intro:
      'Read about brushing, flossing and caring for your teeth between dental visits.',
    meta: 'Oral hygiene guides from Yourdentist Dental Clinic in Bomikhal, Bhubaneswar.',
  },
  'Paediatric Dentistry': {
    intro:
      'Planning a first dental visit for your child? Explore questions about fluoride, sealants, braces and everyday care.',
    meta: "Children's dental care in Bhubaneswar — first visits, fluoride, sealants, and cavity prevention guidance for parents.",
  },
  'General Dental Health': {
    intro:
      'Find guides to toothache, gum problems, sensitivity and wisdom teeth, and questions to bring to a dental appointment.',
    meta: 'Dental health guides from Yourdentist in Bhubaneswar covering toothache, gum disease, sensitivity and wisdom teeth.',
  },
};
