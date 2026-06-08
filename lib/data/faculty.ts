export interface FacultyMember {
  name: string;
  role: string;
  designation?: string;
  initials: string;
}

export interface FacultySection {
  id: string;
  title: string;
  teachers: FacultyMember[];
}

export const leadership: FacultyMember[] = [
  {
    name: "Fr. Andrew Rodrigues S.J.",
    role: "Principal",
    designation: "Principal & President (PTA)",
    initials: "AR",
  },
  {
    name: "Fr. Gerard Rodricks S.J.",
    role: "Manager",
    designation: "School Administrator / Manager",
    initials: "GR",
  },
  {
    name: "Ms. Maud D'Souza",
    role: "Headmistress",
    designation: "Headmistress (Primary Section)",
    initials: "MD",
  },
];

export const facultySections: FacultySection[] = [
  {
    id: "nursery",
    title: "Pre-Primary & Nursery Staff",
    teachers: [
      { name: "Mrs. Rita Fernandes", role: "Nursery Teacher", initials: "RF" },
      { name: "Mrs. Sneha Patil", role: "Jr. KG Teacher", initials: "SP" },
      { name: "Mrs. Blossom D'Silva", role: "Sr. KG Coordinator", initials: "BD" },
      { name: "Mrs. Alisha Rodrigues", role: "Sr. KG Assistant", initials: "AR" },
      { name: "Mrs. Priya Shetty", role: "Activity Supervisor", initials: "PS" },
    ],
  },
  {
    id: "primary",
    title: "Primary Staff",
    teachers: [
      { name: "Mrs. Stella D'Souza", role: "Class Teacher - Std I", initials: "SD" },
      { name: "Mrs. Geeta Kamble", role: "Class Teacher - Std II", initials: "GK" },
      { name: "Mrs. Clara Gomez", role: "Class Teacher - Std III", initials: "CG" },
      { name: "Mrs. Anjali Naik", role: "Class Teacher - Std IV", initials: "AN" },
      { name: "Mr. Sandeep Sawant", role: "Physical Education (Primary)", initials: "SS" },
      { name: "Mrs. Maria Fernandes", role: "Primary English & Math", initials: "MF" },
      { name: "Mrs. Sunita Deshmukh", role: "Primary Marathi & Art", initials: "SD" },
    ],
  },
  {
    id: "secondary",
    title: "Secondary Staff",
    teachers: [
      { name: "Mr. Anthony D'Mello", role: "Mathematics (Std VIII-X)", initials: "AD" },
      { name: "Mrs. Sheetal Sharma", role: "Science & Technology", initials: "SS" },
      { name: "Mr. Rajendra Kulkarni", role: "Social Studies & History", initials: "RK" },
      { name: "Mrs. Fiona Gonsalves", role: "English Language & Literature", initials: "FG" },
      { name: "Mr. Vinayak Pawar", role: "Marathi Language Teacher", initials: "VP" },
      { name: "Mrs. Cynthia Rebello", role: "Hindi Language & Sanskruti", initials: "CR" },
      { name: "Mr. Joseph Pinto", role: "Physical Training (Secondary)", initials: "JP" },
      { name: "Mrs. Deepa Rane", role: "Secondary Science Lab Incharge", initials: "DR" },
    ],
  },
  {
    id: "jr-college",
    title: "Junior College Staff (HSC)",
    teachers: [
      { name: "Mr. Vivek Murthy", role: "Physics Lecturer", initials: "VM" },
      { name: "Dr. Mrs. Rashmi Tandon", role: "Chemistry Lecturer", initials: "RT" },
      { name: "Mrs. Jasmine D'Souza", role: "Biology Lecturer", initials: "JD" },
      { name: "Mr. Anand Subramanian", role: "Mathematics & Stats (JC)", initials: "AS" },
      { name: "Mrs. Karen Saldanha", role: "Commerce & Accountancy", initials: "KS" },
      { name: "Mr. Suresh Gupte", role: "Economics Lecturer", initials: "SG" },
      { name: "Mrs. Anita Desai", role: "Junior College English Core", initials: "AD" },
    ],
  },
  {
    id: "marathi-medium",
    title: "Marathi Medium Staff",
    teachers: [
      { name: "Mr. Dattatray Shinde", role: "Marathi Medium Supervisor", initials: "DS" },
      { name: "Mrs. Varsha Jadhav", role: "Std VIII Marathi Medium", initials: "VJ" },
      { name: "Mr. Sanjay Patil", role: "Std IX Science & Math (Marathi)", initials: "SP" },
      { name: "Mrs. Sujata More", role: "Std X History & Marathi", initials: "SM" },
      { name: "Mr. Ramdas Kadam", role: "Marathi Physical Education", initials: "RK" },
    ],
  },
  {
    id: "office-support",
    title: "Office, Computer & Support Staff",
    teachers: [
      { name: "Mr. Francis D'Costa", role: "Office Registrar", initials: "FD" },
      { name: "Mrs. Shaila D'Souza", role: "Head Clerk", initials: "SD" },
      { name: "Mr. Nitin Parab", role: "Computer Lab System Admin", initials: "NP" },
      { name: "Mr. Xavier Fernandes", role: "Library Curator", initials: "XF" },
      { name: "Mr. Ramesh Solanki", role: "Administrative Support Officer", initials: "RS" },
      { name: "Mr. Tukaram Shinde", role: "Support Staff Incharge", initials: "TS" },
    ],
  },
];
