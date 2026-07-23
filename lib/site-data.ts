import type {
  ExtraService,
  NavItem,
  Service,
  Slide,
  SocialLink,
  TeamMember,
  ValuePillar,
} from "./types";

export const SITE = {
  name: "SWITCH-AFRIKA",
  tagline:
    "Leading digital transformation across Africa by fostering innovation and connectivity.",
  footerBlurb:
    "Leading digital transformation across Africa by fostering innovation and connectivity. Together, we're building a more connected and secure digital future.",
  phoneDisplay: "+255 685 575 161",
  phoneHref: "tel:+255685575161",
  footerPhones: [{ display: "+255 685 575 161", href: "tel:+255685575161" }],
  address: "Plot449 BLOK F, Msasani Area,\nalong Makangira Street,\nDar es Salaam",
  email: "inquiries@switch-africa.co.tz",
  videoUrl: "https://www.youtube.com/embed/sS_QpY_m2TY",
  copyright: "© 2026 Switch-Afrika Company Limited. All rights reserved.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#our_team" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "facebook",
    href: "https://www.facebook.com/",
    icon: "fab fa-facebook-f",
  },
  {
    platform: "twitter",
    href: "https://twitter.com/",
    icon: "fab fa-twitter",
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/",
    icon: "fab fa-instagram",
  },
  {
    platform: "envelope",
    href: "mailto:inquiries@switch-africa.co.tz",
    icon: "far fa-envelope",
  },
];

export const FOOTER_SOCIALS = SOCIAL_LINKS.filter(
  (s) => s.platform !== "envelope",
);

export const HERO_SLIDES: Slide[] = [
  {
    image: "/img/slide01.jpg",
    eyebrow: "Africa Tech",
    title: "Where Ideas Spark",
    titleStrong: "and Innovation Ignites",
    description: SITE.tagline,
  },
  {
    image: "/img/slide02.jpg",
    eyebrow: "Africa Tech",
    title: "Where Ideas Spark",
    titleStrong: "and Innovation Ignites",
    description: SITE.tagline,
  },
  {
    image: "/img/slide03.jpg",
    eyebrow: "Africa Tech",
    title: "Where Ideas Spark",
    titleStrong: "and Innovation Ignites",
    description: SITE.tagline,
  },
  {
    image: "/img/slide04.jpg",
    eyebrow: "Africa Tech",
    title: "Where Ideas Spark",
    titleStrong: "and Innovation Ignites",
    description: SITE.tagline,
  },
];

export const ABOUT = {
  title: "About",
  titleStrong: "Switch-Afrika",
  text: "We are a forward-thinking technology company based in Tanzania, committed to delivering cutting-edge solutions that empower businesses and individuals across Africa.",
  image: "/img/Aboutus.jpg",
  popupExtraImage: "/img/Form.jpg",
  popupExtraText:
    "To lead digital transformation across Africa by fostering innovation and connectivity, creating a more inclusive and technologically advanced continent.",
  visionTitle: "Our Vision",
  vision:
    "To lead digital transformation across Africa by fostering innovation and connectivity, creating a more inclusive and technologically advanced continent.",
};

export const VALUE_PILLARS: ValuePillar[] = [
  {
    title: "Embracing Emerging Tech",
    text: "We constantly explore and implement cutting-edge technologies to deliver innovative solutions for a digital future.",
  },
  {
    title: "Customer-Centric Approach",
    text: "We work closely with our clients to understand their unique challenges and deliver tailored solutions that exceed expectations.",
  },
  {
    title: "Ethical Business Practices",
    text: "Integrity forms the foundation of our operations, ensuring transparent and trustworthy relationships with all stakeholders.",
  },
  {
    title: "Commitment to Excellence",
    text: "Quality is at the forefront of everything we do, from product development to ongoing client support and service delivery.",
  },
];

export const SERVICES_INTRO = {
  title: "Our Core",
  titleStrong: "Offerings",
  subtitle: "Empowering businesses through innovative technology solutions",
};

export const SERVICES: Service[] = [
  {
    id: "computer-systems",
    name: "Computer Systems",
    image: "/img/services/Service01.jpg",
    summary:
      "Streamline your operations with our expertise in system integration, hardware/software management, and network infrastructure.",
    features: [
      "System Integration",
      "Hardware Management",
      "Software Solutions",
      "Network Setup",
    ],
    more: "Streamline your operations with our expertise in system integration, hardware/software management, and network infrastructure.",
    moreAdditional:
      "We design, deploy, and support reliable computer systems that keep your business running - from hardware and software management to full network setup and ongoing optimization.",
  },
  {
    id: "iot-solutions",
    name: "IoT Solutions",
    image: "/img/services/Service02.jpg",
    summary:
      "Unlock the potential of connected devices to revolutionize industries such as smart cities, agriculture, and healthcare.",
    features: [
      "Smart City Solutions",
      "Agricultural IoT",
      "Industrial Automation",
      "Healthcare Systems",
    ],
    more: "Unlock the potential of connected devices to revolutionize industries such as smart cities, agriculture, and healthcare.",
    moreAdditional:
      "From sensors to platforms, we help organizations capture real-time data and turn connected devices into practical outcomes across cities, farms, factories, and clinics.",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    image: "/img/services/Service03.jpg",
    summary:
      "Safeguard your organization with our comprehensive security services, including threat assessment, intrusion detection, and data protection.",
    features: [
      "Threat Assessment",
      "Intrusion Detection",
      "Data Protection",
      "Security Training",
    ],
    more: "Safeguard your organization with our comprehensive security services, including threat assessment, intrusion detection, and data protection.",
    moreAdditional:
      "Our security practice helps you identify risks early, detect threats in real time, protect sensitive data, and build a security-aware culture across your teams.",
  },
];

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    summary:
      "Implement intelligent solutions that learn and adapt to your business needs.",
  },
  {
    id: "network-solutions",
    name: "Network Solutions",
    summary:
      "Build robust and scalable network infrastructure for your organization.",
  },
  {
    id: "data-protection",
    name: "Data Protection",
    summary:
      "Ensure your sensitive data is protected with state-of-the-art security measures.",
  },
];

export const TEAM: TeamMember[] = [
  {
    name: "Raymond Odamo",
    role: "Managing Director",
    email: "rayodamo@switch-africa.co.tz",
    image: "/img/team/Our-Team01.jpg",
    socials: [
      {
        platform: "envelope",
        href: "mailto:rayodamo@switch-africa.co.tz",
        icon: "far fa-envelope",
      },
    ],
  },
  {
    name: "Prisca Gerald",
    role: "Sales",
    email: "prisca@switch-africa.co.tz",
    image: "/img/team/Our-Team02.jpg",
    socials: [
      {
        platform: "envelope",
        href: "mailto:prisca@switch-africa.co.tz",
        icon: "far fa-envelope",
      },
    ],
  },
  {
    name: "Chrispin Silvano",
    role: "IoT Engineer",
    email: "chrispin@switch-africa.co.tz",
    image: "/img/team/Our-Team03.jpg",
    socials: [
      {
        platform: "envelope",
        href: "mailto:chrispin@switch-africa.co.tz",
        icon: "far fa-envelope",
      },
    ],
  },
  {
    name: "Adam Reuben",
    role: "Cybersecurity Specialist",
    email: "adam@switch-africa.co.tz",
    image: "/img/team/Our-Team04.jpg",
    socials: [
      {
        platform: "envelope",
        href: "mailto:adam@switch-africa.co.tz",
        icon: "far fa-envelope",
      },
    ],
  },
];

export const CONTACT = {
  title: "Get in",
  titleStrong: "Touch",
  subtitle: "Let's discuss how we can help transform your business",
  visitLabel: "Visit Us",
  callLabel: "Call Us",
  emailLabel: "Email Us",
  formTitle: "Send us a Message",
};

export const PRESENTATION = {
  title: "Our",
  titleStrong: "Vision",
  background: "/img/background/VideoPreview-BG.jpg",
  preview: "/img/VideoPreview.jpg",
  text: ABOUT.vision,
};

/** Kept for footer gallery placeholders */
export const FOOTER_INSTAGRAM = [
  "/img/cases/Case01.jpg",
  "/img/cases/Case02.jpg",
  "/img/cases/Case03.jpg",
  "/img/cases/Case04.jpg",
  "/img/cases/Case05.jpg",
  "/img/cases/Case06.jpg",
];
