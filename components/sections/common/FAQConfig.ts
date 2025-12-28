export type FaqItem = {
  title: string;
  description: string;
};

export const forSeller: FaqItem[] = [
  {
    title: "How does MRP Shop help my business?",
    description:
      "MRP Shop helps you increase repeat sales with loyalty/cashback, WhatsApp marketing, and automated customer engagement.",
  },
  {
    title: "How quickly can I get started?",
    description:
      "Setup is quick. Once your account is created, you can start collecting customers and running campaigns immediately.",
  },
];

export const forCustomer: FaqItem[] = [
  {
    title: "How do I redeem cashback/points?",
    description:
      "You can redeem your cashback/points at the store during your next purchase, as per the retailer’s rules.",
  },
  {
    title: "Will I get spammed on WhatsApp?",
    description:
      "No. Businesses should send relevant updates and offers. You can opt out anytime.",
  },
];

export const otherPartner: FaqItem[] = [
  {
    title: "Can agencies/partners collaborate with MRP Shop?",
    description:
      "Yes. Partners can work with retailers to onboard them and help run marketing campaigns.",
  },
  {
    title: "How can I contact the team?",
    description:
      "Use the Request Demo button or WhatsApp chat option to connect with the team.",
  },
];
