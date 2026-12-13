export const DEPARTMENTS = [
  { id: 1, name: "Cardiology", description: "Heart and blood vessel care" },
  { id: 2, name: "Dermatology", description: "Skin, hair, and nail care" },
  { id: 3, name: "Orthopedics", description: "Bone, joint, and muscle care" },
  { id: 4, name: "Pediatrics", description: "Healthcare for babies and children" }
];

export const DOCTORS = [
  {
    id: 1,
    fullName: "Dr. Ananya Sharma",
    email: "ananya@medicare.com",
    password: "doc123",
    departmentId: 1,
    specialization: "Cardiology",
    qualification: "MD, DM (Cardiology)",
    experienceYears: 12,
    consultationFee: 800,
    bio: "Senior heart specialist with 12 years of experience.",
    slots: [
      { id: 101, date: "2026-12-15", startTime: "09:30", endTime: "10:00", isAvailable: true },
      { id: 102, date: "2026-12-15", startTime: "10:00", endTime: "10:30", isAvailable: true },
      { id: 103, date: "2026-12-15", startTime: "11:00", endTime: "11:30", isAvailable: true },
      { id: 104, date: "2026-12-15", startTime: "14:00", endTime: "14:30", isAvailable: true },
      { id: 105, date: "2026-12-15", startTime: "16:30", endTime: "17:00", isAvailable: true }
    ]
  },
  {
    id: 2,
    fullName: "Dr. Rohan Verma",
    email: "rohan@medicare.com",
    password: "doc123",
    departmentId: 3,
    specialization: "Orthopedics",
    qualification: "MS (Orthopedics)",
    experienceYears: 9,
    consultationFee: 600,
    bio: "Specialist in joint pain and sports injuries.",
    slots: [
      { id: 201, date: "2026-12-15", startTime: "10:00", endTime: "10:30", isAvailable: true },
      { id: 202, date: "2026-12-15", startTime: "11:30", endTime: "12:00", isAvailable: true },
      { id: 203, date: "2026-12-15", startTime: "14:00", endTime: "14:30", isAvailable: true },
      { id: 204, date: "2026-12-15", startTime: "15:00", endTime: "15:30", isAvailable: true },
      { id: 205, date: "2026-12-15", startTime: "17:00", endTime: "17:30", isAvailable: true }
    ]
  },
  {
    id: 3,
    fullName: "Dr. Meera Nair",
    email: "meera@medicare.com",
    password: "doc123",
    departmentId: 2,
    specialization: "Dermatology",
    qualification: "MD (Dermatology)",
    experienceYears: 8,
    consultationFee: 550,
    bio: "Expert in clinical dermatology, acne treatment, and skin care.",
    slots: [
      { id: 301, date: "2026-12-15", startTime: "09:30", endTime: "10:00", isAvailable: true },
      { id: 302, date: "2026-12-15", startTime: "10:30", endTime: "11:00", isAvailable: true },
      { id: 303, date: "2026-12-15", startTime: "11:30", endTime: "12:00", isAvailable: true },
      { id: 304, date: "2026-12-15", startTime: "14:30", endTime: "15:00", isAvailable: true },
      { id: 305, date: "2026-12-15", startTime: "16:00", endTime: "16:30", isAvailable: true }
    ]
  },
  {
    id: 4,
    fullName: "Dr. Karthik Reddy",
    email: "karthik@medicare.com",
    password: "doc123",
    departmentId: 4,
    specialization: "Pediatrics",
    qualification: "MD (Pediatrics)",
    experienceYears: 11,
    consultationFee: 500,
    bio: "Dedicated child specialist focusing on infant nutrition and vaccinations.",
    slots: [
      { id: 401, date: "2026-12-15", startTime: "09:30", endTime: "10:00", isAvailable: true },
      { id: 402, date: "2026-12-15", startTime: "10:30", endTime: "11:00", isAvailable: true },
      { id: 403, date: "2026-12-15", startTime: "12:00", endTime: "12:30", isAvailable: true },
      { id: 404, date: "2026-12-15", startTime: "15:00", endTime: "15:30", isAvailable: true },
      { id: 405, date: "2026-12-15", startTime: "16:00", endTime: "16:30", isAvailable: true }
    ]
  },
  {
    id: 5,
    fullName: "Dr. Vikram Malhotra",
    email: "vikram@medicare.com",
    password: "doc123",
    departmentId: 1,
    specialization: "Cardiology",
    qualification: "MD, DNB (Cardiology)",
    experienceYears: 15,
    consultationFee: 950,
    bio: "Interventional cardiologist specializing in preventive heart health.",
    slots: [
      { id: 501, date: "2026-12-15", startTime: "10:00", endTime: "10:30", isAvailable: true },
      { id: 502, date: "2026-12-15", startTime: "12:00", endTime: "12:30", isAvailable: true },
      { id: 503, date: "2026-12-15", startTime: "14:00", endTime: "14:30", isAvailable: true },
      { id: 504, date: "2026-12-15", startTime: "16:00", endTime: "16:30", isAvailable: true },
      { id: 505, date: "2026-12-15", startTime: "17:00", endTime: "17:30", isAvailable: true }
    ]
  },
  {
    id: 6,
    fullName: "Dr. Priya Deshmukh",
    email: "priya@medicare.com",
    password: "doc123",
    departmentId: 2,
    specialization: "Dermatology",
    qualification: "MBBS, DDVL",
    experienceYears: 7,
    consultationFee: 500,
    bio: "Focuses on hair restoration, allergies, and laser skin therapies.",
    slots: [
      { id: 601, date: "2026-12-15", startTime: "10:00", endTime: "10:30", isAvailable: true },
      { id: 602, date: "2026-12-15", startTime: "11:30", endTime: "12:00", isAvailable: true },
      { id: 603, date: "2026-12-15", startTime: "13:00", endTime: "13:30", isAvailable: true },
      { id: 604, date: "2026-12-15", startTime: "15:30", endTime: "16:00", isAvailable: true },
      { id: 605, date: "2026-12-15", startTime: "17:30", endTime: "18:00", isAvailable: true }
    ]
  },
  {
    id: 7,
    fullName: "Dr. Arjun Menon",
    email: "arjun@medicare.com",
    password: "doc123",
    departmentId: 3,
    specialization: "Orthopedics",
    qualification: "MS, MCh (Ortho)",
    experienceYears: 14,
    consultationFee: 750,
    bio: "Senior spine and joint replacement surgeon with 14 years of practice.",
    slots: [
      { id: 701, date: "2026-12-15", startTime: "10:00", endTime: "10:30", isAvailable: true },
      { id: 702, date: "2026-12-15", startTime: "11:00", endTime: "11:30", isAvailable: true },
      { id: 703, date: "2026-12-15", startTime: "14:30", endTime: "15:00", isAvailable: true },
      { id: 704, date: "2026-12-15", startTime: "16:00", endTime: "16:30", isAvailable: true },
      { id: 705, date: "2026-12-15", startTime: "17:30", endTime: "18:00", isAvailable: true }
    ]
  },
  {
    id: 8,
    fullName: "Dr. Sneha Kulkarni",
    email: "sneha@medicare.com",
    password: "doc123",
    departmentId: 4,
    specialization: "Pediatrics",
    qualification: "MD, DCH",
    experienceYears: 6,
    consultationFee: 450,
    bio: "Friendly pediatrician experienced in newborn care and childhood allergies.",
    slots: [
      { id: 801, date: "2026-12-15", startTime: "09:30", endTime: "10:00", isAvailable: true },
      { id: 802, date: "2026-12-15", startTime: "11:00", endTime: "11:30", isAvailable: true },
      { id: 803, date: "2026-12-15", startTime: "13:00", endTime: "13:30", isAvailable: true },
      { id: 804, date: "2026-12-15", startTime: "15:30", endTime: "16:00", isAvailable: true },
      { id: 805, date: "2026-12-15", startTime: "17:30", endTime: "18:00", isAvailable: true }
    ]
  },
  {
    id: 9,
    fullName: "Dr. Siddharth Rao",
    email: "siddharth@medicare.com",
    password: "doc123",
    departmentId: 1,
    specialization: "Cardiology",
    qualification: "MD, DM (Cardiology)",
    experienceYears: 10,
    consultationFee: 850,
    bio: "Specialist in echocardiography, arrhythmia, and hypertension management.",
    slots: [
      { id: 901, date: "2026-12-15", startTime: "09:00", endTime: "09:30", isAvailable: true },
      { id: 902, date: "2026-12-15", startTime: "11:00", endTime: "11:30", isAvailable: true },
      { id: 903, date: "2026-12-15", startTime: "13:30", endTime: "14:00", isAvailable: true },
      { id: 904, date: "2026-12-15", startTime: "15:00", endTime: "15:30", isAvailable: true },
      { id: 905, date: "2026-12-15", startTime: "16:30", endTime: "17:00", isAvailable: true }
    ]
  },
  {
    id: 10,
    fullName: "Dr. Kavita Joshi",
    email: "kavita@medicare.com",
    password: "doc123",
    departmentId: 3,
    specialization: "Orthopedics",
    qualification: "DNB (Orthopedics)",
    experienceYears: 8,
    consultationFee: 650,
    bio: "Focuses on fracture recovery, arthritis care, and physiotherapy guidance.",
    slots: [
      { id: 1001, date: "2026-12-15", startTime: "10:30", endTime: "11:00", isAvailable: true },
      { id: 1002, date: "2026-12-15", startTime: "12:30", endTime: "13:00", isAvailable: true },
      { id: 1003, date: "2026-12-15", startTime: "14:30", endTime: "15:00", isAvailable: true },
      { id: 1004, date: "2026-12-15", startTime: "16:30", endTime: "17:00", isAvailable: true },
      { id: 1005, date: "2026-12-15", startTime: "18:00", endTime: "18:30", isAvailable: true }
    ]
  }
];
