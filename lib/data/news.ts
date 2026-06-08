export interface NewsItem {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
}

export interface EventItem {
  id: string;
  date: string;
  title: string;
  time: string;
  location: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "ssc-results-2026",
    date: "04 Jun 2026",
    title: "100% SSC Pass Rate in English & Marathi Mediums",
    excerpt: "Holy Family High School achieves outstanding academic success in the recent SSC Board examinations, securing top ranks in Andheri east.",
    content: "We are proud to announce that our students have once again brought laurels to the school in the Secondary School Certificate (SSC) Board Examination for the Academic Year 2025-26. The English Medium and Marathi Medium sections achieved a perfect 100% pass rate, while the Semi-English section recorded a commendable 97.29% success. We congratulate our toppers and dedicated faculty members who made this triumph possible.",
  },
  {
    id: "ignatius-feast-preparations",
    date: "28 May 2026",
    title: "Preparations Underway for Feast of St. Ignatius",
    excerpt: "The campus prepares for the annual feast day celebrations of St. Ignatius of Loyola on July 31st, planning cultural events and charity drives.",
    content: "Preparations are in full swing for July 31st, the Feast of St. Ignatius of Loyola, the founder of the Society of Jesus. This day is of deep spiritual and heritage significance for the school community. We will begin with a solemn Eucharistic celebration, followed by an inter-house debate on Jesuit values, social works, and a special exhibition on the life of St. Ignatius.",
  },
  {
    id: "science-exhibition-2026",
    date: "15 Apr 2026",
    title: "Annual Science & Tech Exhibition Inspires Young Innovators",
    excerpt: "Students from all divisions showcase innovative projects including solar energy devices, robotics, and water treatment models.",
    content: "Our annual Science & Technology Exhibition was conducted in the school stadium. Over 150 project models were displayed by students from Class V to X. The event was inaugurated by Dr. Mrs. Rashmi Tandon, and featured projects on renewable energy, automated irrigation, robotic lifters, and sustainable garbage disposals. Parents and visitors expressed deep appreciation for the ingenuity of the children.",
  },
  {
    id: "pta-general-body-2026",
    date: "10 Mar 2026",
    title: "PTA General Body Meeting Focuses on Digital Learning",
    excerpt: "School management and parents gather to discuss standard hybrid education tools and update smart board capabilities.",
    content: "The Parent-Teacher Association General Body convened in the school amphitheatre. Chaired by Principal Fr. Andrew Rodrigues SJ, the committee approved funding for new interactive smart boards in secondary classrooms and evaluated counseling frameworks for board-exam aspirants.",
  },
];

export const upcomingEvents: EventItem[] = [
  {
    id: "event-1",
    date: "31 Jul 2026",
    title: "Feast of St. Ignatius of Loyola Celebration",
    time: "08:30 AM - 01:00 PM",
    location: "School Stadium & Amphitheatre",
  },
  {
    id: "event-2",
    date: "15 Aug 2026",
    title: "Independence Day Flag Hoisting & Parade",
    time: "07:30 AM - 10:00 AM",
    location: "School Ground",
  },
  {
    id: "event-3",
    date: "05 Sep 2026",
    title: "Teachers' Day Cultural Program (PTA Organised)",
    time: "10:00 AM - 12:30 PM",
    location: "Amphitheatre",
  },
  {
    id: "event-4",
    date: "02 Oct 2026",
    title: "Gandhi Jayanti Inter-House Social Service Drive",
    time: "09:00 AM - 02:00 PM",
    location: "Andheri East Community Hubs",
  },
];
