export interface Facility {
  id: string;
  name: string;
  description: string;
  extendedDescription: string;
}

export const facilities: Facility[] = [
  {
    id: "amphitheatre",
    name: "Amphitheatre",
    description: "An open-air performance space for cultural programmes and community events.",
    extendedDescription: "Built in 2005 to mark the school's 60th anniversary. It accommodates over 600 students, featuring sound-acoustic architecture for plays, debates, and annual festivals.",
  },
  {
    id: "computer-lab",
    name: "Computer Laboratory",
    description: "Equipped with high-speed internet and modern desktops for digital education.",
    extendedDescription: "Features 50+ individual workstations, with up-to-date coding compilers, office suites, and digital design software, providing foundational IT skills to students.",
  },
  {
    id: "smart-classroom",
    name: "AV / Smart Classrooms",
    description: "Advanced audio-visual learning setups to enhance student engagement.",
    extendedDescription: "Utilizes dual projection, surround speakers, and digital interactive resources to make literature, science, and history lessons immersive.",
  },
  {
    id: "science-lab",
    name: "Science Laboratories",
    description: "Fully stocked Physics, Chemistry, and Biology labs for practical learning.",
    extendedDescription: "Adheres to high safety standards. Provides individual lab kits, interactive models, and professional testing apparatus for SSC/HSC experiments.",
  },
  {
    id: "swimming-pool",
    name: "Swimming Pool",
    description: "A 25-metre professional training pool for students' physical fitness.",
    extendedDescription: "Inaugurated in 2009. Includes dedicated male/female changing rooms, professional lifeguards, and structured aquatics curricula for primary and secondary sections.",
  },
  {
    id: "dance-room",
    name: "Dance & Music Therapy Room",
    description: "Creative spaces designated for artistic expression and physiological therapy.",
    extendedDescription: "Facilitates stress relief, rhythmic alignment, and expression under certified therapeutic instructors.",
  },
  {
    id: "library",
    name: "The Central Library",
    description: "A vast repository of reference manuals, fiction, journals, and digital books.",
    extendedDescription: "Houses over 15,000 physical volumes, including classic literature, scientific research publications, and state-board prep archives, alongside a quiet reading hall.",
  },
  {
    id: "smart-board",
    name: "Smart Board Classrooms",
    description: "Classrooms integrated with touch-sensitive digital smart boards.",
    extendedDescription: "Supports real-time digital writing, interactive geometric plotting, and lesson cloud-saving so students can access teaching boards remotely.",
  },
  {
    id: "playground",
    name: "Playground & Stadium",
    description: "An expansive outdoor sports arena with a stadium seating gallery.",
    extendedDescription: "Constructed in 1999. Hosts the annual athletic meets, football leagues, cricket nets, and matches under professional-standard coaching frameworks.",
  },
];
