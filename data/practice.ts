export type PracticeItem = {
  title: string;
  weeks: string;
  text: string;
  codeImage: string;
  previewImage: string;
};

// Screenshots live in public/practice/ — replace the placeholder PNGs with your own.
export const practice: PracticeItem[] = [
  {
    title: "Contact Form Page",
    weeks: "Weeks 2–4",
    text: "My first webpage: an HTML form, styled with CSS and made mobile-friendly.",
    codeImage: "/practice/contact-form-code.png",
    previewImage: "/practice/contact-form-preview.png",
  },
  {
    title: "Click Counter",
    weeks: "Week 7",
    text: "A button that adds 1 to a number, using a JavaScript event listener.",
    codeImage: "/practice/click-counter-code.png",
    previewImage: "/practice/click-counter-preview.png",
  },
  {
    title: "Product Card",
    weeks: "Week 10",
    text: "A React component that shows a product picture, name and price from props.",
    codeImage: "/practice/product-card-code.png",
    previewImage: "/practice/product-card-preview.png",
  },
  {
    title: "Pricing Card",
    weeks: "Weeks 15 & 17",
    text: "A plan card styled with Tailwind CSS and typed with TypeScript.",
    codeImage: "/practice/pricing-card-code.png",
    previewImage: "/practice/pricing-card-preview.png",
  },
];
