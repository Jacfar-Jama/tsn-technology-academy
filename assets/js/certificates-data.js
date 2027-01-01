"use strict";

// Add one entry per photo. Matching album names group photos together.
// The first photo in each album is its cover. Entries set the photo order.
// Example: { image: "assets/images/certificates/your-photo.jpg",
//   alt: "Describe the photo", album: "Graduation 2026" }
const tsnCertificates = [
  {
    "image": "assets/images/certificates/Network and Cyber Practice 2026/network-and-cyber-practice-2026-001.jpg",
    "alt": "Students building a rack for networking and cybersecurity practice in 2026, photo 1 of 7",
    "album": "Networking & Cybersecurity Rack Building 2026"
  },
  {
    "image": "assets/images/certificates/Network and Cyber Practice 2026/network-and-cyber-practice-2026-002.jpg",
    "alt": "Students building a rack for networking and cybersecurity practice in 2026, photo 2 of 7",
    "album": "Networking & Cybersecurity Rack Building 2026"
  },
  {
    "image": "assets/images/certificates/Network and Cyber Practice 2026/network-and-cyber-practice-2026-003.jpg",
    "alt": "Students building a rack for networking and cybersecurity practice in 2026, photo 3 of 7",
    "album": "Networking & Cybersecurity Rack Building 2026"
  },
  {
    "image": "assets/images/certificates/Network and Cyber Practice 2026/network-and-cyber-practice-2026-004.jpg",
    "alt": "Students building a rack for networking and cybersecurity practice in 2026, photo 4 of 7",
    "album": "Networking & Cybersecurity Rack Building 2026"
  },
  {
    "image": "assets/images/certificates/Network and Cyber Practice 2026/network-and-cyber-practice-2026-005.jpg",
    "alt": "Students building a rack for networking and cybersecurity practice in 2026, photo 5 of 7",
    "album": "Networking & Cybersecurity Rack Building 2026"
  },
  {
    "image": "assets/images/certificates/Network and Cyber Practice 2026/network-and-cyber-practice-2026-006.jpg",
    "alt": "Students building a rack for networking and cybersecurity practice in 2026, photo 6 of 7",
    "album": "Networking & Cybersecurity Rack Building 2026"
  },
  {
    "image": "assets/images/certificates/Network and Cyber Practice 2026/network-and-cyber-practice-2026-007.jpg",
    "alt": "Students building a rack for networking and cybersecurity practice in 2026, photo 7 of 7",
    "album": "Networking & Cybersecurity Rack Building 2026"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-001.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 1 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-002.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 2 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-003.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 3 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-004.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 4 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-005.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 5 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-006.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 6 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-007.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 7 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-008.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 8 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-009.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 9 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-010.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 10 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-011.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 11 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-012.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 12 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-013.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 13 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-014.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 14 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-015.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 15 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-016.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 16 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-017.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 17 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-018.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 18 of 19",
    "album": "Frontend & Backend Graduation 2025"
  },
  {
    "image": "assets/images/certificates/front and backend 2025/front-and-backend-2025-certificate-019.jpg",
    "alt": "Front and Backend classes celebrating their 2025 graduation, photo 19 of 19",
    "album": "Frontend & Backend Graduation 2025"
  }
];
