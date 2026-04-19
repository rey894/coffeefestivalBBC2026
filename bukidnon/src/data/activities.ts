export type ActivityType = 'Talk' | 'Competition' | 'Workshop' | 'Ceremony' | 'Cupping' | 'Closing';

export interface Activity {
  time: string;
  title: string;
  speaker?: string;
  affiliation?: string;
  type: ActivityType;
  slots?: number;
  regFee?: number;
  note?: string;
}

export interface DaySchedule {
  day: string;
  date: string;
  label: string;
  theme?: string;
  color: string;
  dotColor: string;
  activities: Activity[];
}

export const schedule: DaySchedule[] = [
  {
    day: 'Day 1',
    date: 'May 29, 2026',
    label: 'Friday',
    color: 'bg-forest-600',
    dotColor: 'bg-green-500',
    activities: [
      {
        time: '9:00 AM',
        title: 'Opening Program',
        note: 'Bukidnon Coffee Festival Ribbon Cutting',
        type: 'Ceremony',
      },
      {
        time: '10:00 AM',
        title: 'Philippine Coffee to the World: Potential and Its Future',
        speaker: 'Gio Visitacion',
        affiliation: 'The Good Cup Company, Cebu',
        type: 'Talk',
      },
      {
        time: '1:00 PM',
        title: 'Bukidnon Coffee Festival Brewers Cup',
        type: 'Competition',
        slots: 30,
        regFee: 1500,
      },
      {
        time: '1:00 PM',
        title: 'Heart of the Heat: Roasting Starters Workshop',
        speaker: 'Otesla Roaster and Global Coffee Systems Inc.',
        type: 'Workshop',
        slots: 20,
        regFee: 2000,
      },
    ],
  },
  {
    day: 'Day 2',
    date: 'May 30, 2026',
    label: 'Saturday',
    theme: 'Farmer Focus Series Part 1',
    color: 'bg-orange-500',
    dotColor: 'bg-orange-500',
    activities: [
      {
        time: '8:00 AM',
        title: 'Coffee Foundations: Proper Identification and Nursery Establishment',
        speaker: 'Dr. Miriam D. Baltazar',
        affiliation: 'Cavite State University, Manila',
        type: 'Talk',
      },
      {
        time: '8:00 AM',
        title: 'Bukidnon Coffee Festival Latte Art Throwdown',
        type: 'Competition',
        slots: 32,
        regFee: 1500,
      },
      {
        time: '10:00 AM',
        title: 'Innovations in Coffee: Learning Post Harvest Processing',
        speaker: 'Novelyn Valerio',
        affiliation: 'Finca De Garces, Bukidnon',
        type: 'Talk',
      },
      {
        time: '1:00 PM',
        title: 'Coffee Exportation: Building Blocks of Globalizing Your Product',
        speaker: 'Anton Goontelekie',
        affiliation: 'Niugini Coffee, Papua New Guinea / P.T. Bintang Tiga Jaya, Indonesia',
        type: 'Talk',
      },
      {
        time: '1:00 PM',
        title: 'Creating Your Cup: Advanced Brewing Workshop',
        speaker: 'Lui Selorio',
        affiliation: 'Prism Coffee Roaster, Manila',
        type: 'Workshop',
        slots: 15,
        regFee: 2000,
      },
      {
        time: '3:00 PM',
        title: 'Local Beans to Global Cups: Growing Your Coffee and Cafe Business',
        speaker: 'Andre Changco',
        affiliation: 'Yardstick, Manila',
        type: 'Talk',
      },
    ],
  },
  {
    day: 'Day 3',
    date: 'May 31, 2026',
    label: 'Sunday',
    theme: 'Farmer Focus Series Part 2',
    color: 'bg-brown-600',
    dotColor: 'bg-amber-700',
    activities: [
      {
        time: '9:00 AM',
        title: 'Redefining Philippine Coffee Production through Advanced Tech and Scale',
        speaker: 'Ronnel Victor dela Cruz',
        affiliation: 'SF Group of Companies, Davao',
        type: 'Talk',
      },
      {
        time: '9:00 AM',
        title: 'Public Cupping of Entries',
        type: 'Cupping',
        note: '9:00 AM onwards',
      },
      {
        time: '10:30 AM',
        title: 'Partnership and Purpose: The Relationship of Farming and Grading',
        speaker: 'Jennifer Rimando',
        affiliation: 'Ola Coffee Farm / Ola Farms, Sagada',
        type: 'Talk',
      },
      {
        time: '2:00 PM',
        title: 'Closing Program and SEA Green Coffee Competition Philippines National Round Awarding',
        type: 'Closing',
      },
    ],
  },
];

export const typeConfig: Record<ActivityType, { label: string; icon: string; bg: string; text: string }> = {
  Talk: { label: 'Talk', icon: 'ri-mic-line', bg: 'bg-forest-100', text: 'text-forest-700' },
  Competition: { label: 'Competition', icon: 'ri-trophy-line', bg: 'bg-orange-100', text: 'text-orange-700' },
  Workshop: { label: 'Workshop', icon: 'ri-tools-line', bg: 'bg-brown-100', text: 'text-brown-700' },
  Ceremony: { label: 'Ceremony', icon: 'ri-flag-line', bg: 'bg-sage-100', text: 'text-sage-700' },
  Cupping: { label: 'Cupping', icon: 'ri-cup-line', bg: 'bg-forest-100', text: 'text-forest-700' },
  Closing: { label: 'Closing', icon: 'ri-medal-line', bg: 'bg-orange-100', text: 'text-orange-700' },
};
