export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  platform: "facebook" | "twitter" | "instagram" | "envelope";
  href: string;
  icon: string;
};

export type Slide = {
  image: string;
  eyebrow: string;
  title: string;
  titleStrong: string;
  description: string;
};

export type Service = {
  id: string;
  name: string;
  image: string;
  summary: string;
  features: string[];
  more: string;
  moreAdditional: string;
};

export type ExtraService = {
  id: string;
  name: string;
  summary: string;
};

export type ValuePillar = {
  title: string;
  text: string;
};

export type TeamMember = {
  name: string;
  role: string;
  email: string;
  image: string;
  socials: SocialLink[];
};

export type DetailContent = {
  title: string;
  image: string;
  more: string;
  moreAdditional: string;
};

export type ModalId =
  | "mobile_panel"
  | "call_back_form"
  | "call_back_form_free"
  | "about_us"
  | "our_blog"
  | "video"
  | null;
