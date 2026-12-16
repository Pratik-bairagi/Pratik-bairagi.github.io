// ===== STUDY MATERIAL LIST =====
// To add a note: 1) upload the PDF to assets/notes/   2) add one block below.
// Fields: title, subject (used for the filter buttons), desc (short line), tags (list),
//         file (path to PDF or any link), image (optional card background image URL).
// SAMPLE entries below - replace them with your real notes.
const NOTES = [
  { title: "BCA 1st Time Table", type: "Time Table", desc: "Examination Timetable 2026-27 for BCA 1st Sem", tags: ["BCA", "C Programming", "2026", "PDF"], file: "assets/notes/TIME TABLE OF B.C.A. (CBCS) IST SEMESTER EXAMINATION 2027.pdf" },
  { title: "C PROGRAMMING 2026", subject: "C Programming", type: "Previous Year Paper", desc: "C Programming Notes for BCA 1", tags: ["BCA", "C Programming", "2026", "PDF"], file: "assets/notes/MLSU BCA 1 C PROGRAMMING 2026.pdf" },
  { title: "DBMS 2026", subject: "DBMS", type: "Previous Year Paper", desc: "Database Management System Notes", tags: ["BCA", "DBMS", "2026", "PDF"], file: "assets/notes/MLSU BCA 1 DBMS 2026.pdf" },
  { title: "ITPC 2026", subject: "ITPC", type: "Previous Year Paper", desc: "ITPC Notes for BCA 1", tags: ["BCA", "ITPC", "2026", "PDF"], file: "assets/notes/MLSU BCA 1 ITPC 2026.pdf" },
  { title: "C PROGRAMMING 2025", subject: "C Programming", type: "Previous Year Paper", desc: "C Programming Notes for BCA 1", tags: ["BCA", "C Programming", "2025", "PDF"], file: "assets/notes/MLSU BCA 1 C PROGRAMMING 2025.pdf" },
  { title: "DBMS 2025", subject: "DBMS", type: "Previous Year Paper", desc: "Database Management System Notes", tags: ["BCA", "DBMS", "2025", "PDF"], file: "assets/notes/MLSU BCA 1 DBMS 2025.pdf" },
  { title: "ITPC 2025", subject: "ITPC", type: "Previous Year Paper", desc: "ITPC Notes for BCA 1", tags: ["BCA", "ITPC", "2025", "PDF"], file: "assets/notes/MLSU BCA 1 ITPC 2025.pdf" },
  { title: "C PROGRAMMING 2024", subject: "C Programming", type: "Previous Year Paper", desc: "C Programming Notes for BCA 1", tags: ["BCA", "C Programming", "2024", "PDF"], file: "assets/notes/MLSU BCA 1 C PROGRAMMING 2024.pdf" },
  { title: "DBMS 2024", subject: "DBMS", type: "Previous Year Paper", desc: "Database Management System Notes", tags: ["BCA", "DBMS", "2024", "PDF"], file: "assets/notes/MLSU BCA 1 DBMS 2024.pdf" },
  { title: "ITPC 2024", subject: "ITPC", type: "Previous Year Paper", desc: "ITPC Notes for BCA 1", tags: ["BCA", "ITPC", "2024", "PDF"], file: "assets/notes/MLSU BCA 1 ITPC 2024.pdf" },
  { title: "C++ 2024", subject: "C++", type: "Previous Year Paper", desc: "C++ Previous Year Paper for BCA 2", tags: ["BCA 2", "C++", "2024", "PDF"], file: "assets/notes/MLSU BCA 2 C++ 2024.pdf" },
  { title: "C++ 2025", subject: "C++", type: "Previous Year Paper", desc: "C++ Previous Year Paper for BCA 2", tags: ["BCA 2", "C++", "2025", "PDF"], file: "assets/notes/MLSU BCA 2 C++ 2025.pdf" },
  { title: "COA 2024", subject: "COA", type: "Previous Year Paper", desc: "COA Previous Year Paper for BCA 2", tags: ["BCA 2", "COA", "2024", "PDF"], file: "assets/notes/MLSU BCA 2 COA 2024.pdf" },
  { title: "COA 2025", subject: "COA", type: "Previous Year Paper", desc: "COA Previous Year Paper for BCA 2", tags: ["BCA 2", "COA", "2025", "PDF"], file: "assets/notes/MLSU BCA 2 COA 2025.pdf" },
  { title: "DS 2024", subject: "Data Structures", type: "Previous Year Paper", desc: "Data Structures Previous Year Paper for BCA 2", tags: ["BCA 2", "Data Structures", "2024", "PDF"], file: "assets/notes/MLSU BCA 2 DS 2024.pdf" },
  { title: "DS 2025", subject: "Data Structures", type: "Previous Year Paper", desc: "Data Structures Previous Year Paper for BCA 2", tags: ["BCA 2", "Data Structures", "2025", "PDF"], file: "assets/notes/MLSU BCA 2 DS 2025.pdf" },
  { title: "AFM 2025", subject: "AFM", type: "Previous Year Paper", desc: "AFM Previous Year Paper for BCA 3", tags: ["BCA 3", "AFM", "2025", "PDF"], file: "assets/notes/MLSU BCA 3 AFM 2025.pdf" },
  { title: "JAVA 2024", subject: "Java", type: "Previous Year Paper", desc: "Java Previous Year Paper for BCA 3", tags: ["BCA 3", "Java", "2024", "PDF"], file: "assets/notes/MLSU BCA 3 JAVA 2024.pdf" },
  { title: "JAVA 2025", subject: "Java", type: "Previous Year Paper", desc: "Java Previous Year Paper for BCA 3", tags: ["BCA 3", "Java", "2025", "PDF"], file: "assets/notes/MLSU BCA 3 JAVA 2025.pdf" },
  { title: "OS 2024", subject: "Operating Systems", type: "Previous Year Paper", desc: "Operating Systems Previous Year Paper for BCA 3", tags: ["BCA 3", "Operating Systems", "2024", "PDF"], file: "assets/notes/MLSU BCA 3 OS 2024.pdf" },
  { title: "OS 2025", subject: "Operating Systems", type: "Previous Year Paper", desc: "Operating Systems Previous Year Paper for BCA 3", tags: ["BCA 3", "Operating Systems", "2025", "PDF"], file: "assets/notes/MLSU BCA 3 OS 2025.pdf" },
  { title: "DBMS", subject: "DBMS", type: "Notes", desc: "Database Management System with SQL", tags: ["DBMS", "PDF"], file: "assets/notes/Notes DBMS.pdf" },
];
