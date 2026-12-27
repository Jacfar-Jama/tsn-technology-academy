"use strict";

/* Edit this file to add, update or hide course listings. */
const tsnCourses = [
  {
    id: "ccna",
    image: "assets/images/networking.jpg",
    imageAlt: "Ethernet cables connected to network switch ports",
    title: "Cisco CCNA",
    category: "Networking",
    provider: "Cisco",
    description: "Build practical networking knowledge covering network fundamentals, IP connectivity, network access, IP services and security fundamentals.",
    level: "Professional foundation",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "network-plus",
    image: "assets/images/it-infrastructure.jpg",
    imageAlt: "IT professional configuring cables in a server rack",
    title: "CompTIA Network+",
    category: "Networking",
    provider: "CompTIA",
    description: "Learn networking concepts, infrastructure, network operations, troubleshooting and essential network security.",
    level: "Foundation",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "security-plus",
    image: "assets/images/cybersecurity.jpg",
    imageAlt: "Computer screen displaying a cybersecurity monitoring interface",
    title: "CompTIA Security+",
    category: "Cybersecurity",
    provider: "CompTIA",
    description: "Develop foundational cybersecurity knowledge covering threats, vulnerabilities, security architecture and risk management.",
    level: "Foundation",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "aws-cloud",
    image: "assets/images/cloud-servers.jpg",
    imageAlt: "Server racks and network cabling inside a data centre",
    title: "AWS Cloud Practitioner",
    category: "Cloud Computing",
    provider: "AWS",
    description: "Understand cloud computing, AWS services, cloud economics, security concepts and the fundamentals of cloud adoption.",
    level: "Foundation",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "azure-fundamentals",
    image: "assets/images/cloud-servers.jpg",
    imageAlt: "Server racks and network cabling inside a data centre",
    title: "Microsoft Azure Fundamentals",
    category: "Cloud Computing",
    provider: "Microsoft",
    description: "Explore cloud concepts, Azure architecture, core services, management tools and cloud security fundamentals.",
    level: "Foundation",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "fortinet-security",
    image: "assets/images/networking.jpg",
    imageAlt: "Ethernet cables connected to network switch ports",
    title: "Fortinet Network Security",
    category: "Cybersecurity",
    provider: "Fortinet",
    description: "Explore network security, firewall concepts, security policies and practical approaches to protecting networks.",
    level: "Foundation",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "vmware",
    image: "assets/images/cloud-servers.jpg",
    imageAlt: "Server racks and network cabling inside a data centre",
    title: "VMware Virtualization",
    category: "IT Infrastructure",
    provider: "VMware by Broadcom",
    description: "Understand virtualization, virtual infrastructure, resource management and enterprise data centre technologies.",
    level: "Technical",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "ai-fundamentals",
    image: "assets/images/ai-computing.jpg",
    imageAlt: "Close-up of a processor and electronic components on a circuit board",
    title: "Artificial Intelligence Fundamentals",
    category: "Artificial Intelligence",
    provider: "TSN Technology Academy",
    description: "Discover artificial intelligence, machine learning concepts, practical AI applications and emerging technologies.",
    level: "Foundation",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "software-engineering",
    image: "assets/images/software-development.jpg",
    imageAlt: "Laptop displaying programming code",
    title: "Software Engineering",
    category: "Software Development",
    provider: "TSN Technology Academy",
    description: "Develop software engineering knowledge through programming concepts, application development, databases and software project practices.",
    level: "Foundation to intermediate",
    intake: "Contact us for the next intake",
    published: true
  },
  {
    id: "electronics-smart",
    image: "assets/images/electronics.jpg",
    imageAlt: "Raspberry Pi board with USB ports and electronic components",
    title: "Electronics and Smart Systems",
    category: "Electronics",
    provider: "TSN Technology Academy",
    description: "Explore electronics fundamentals, smart devices, sensors, embedded systems and practical technology applications.",
    level: "Technical foundation",
    intake: "Contact us for the next intake",
    published: true
  }
];
