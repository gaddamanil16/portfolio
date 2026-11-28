/** ✏️  Education — newest first. From the résumé; dates are not on the résumé (TODO). */
export interface Education {
  school: string;
  degree: string;
  field: string;
  start?: string; // YYYY-MM  (TODO: not on résumé)
  end?: string; // YYYY-MM or 'present'
  location?: string;
  gpa?: string;
  notes?: string[];
}

export const education: Education[] = [
  {
    school: 'McGill University',
    degree: 'MEng',
    field: 'Machine Learning',
    notes: ['Graduate Excellence Fellowship (09/2017)'],
    // TODO: start / end dates
  },
  {
    school: 'Pune University',
    degree: "Bachelor's degree",
    field: 'Electrical, Electronics and Communications Engineering',
    // TODO: start / end dates
  },
];
