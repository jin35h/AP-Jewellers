/**
 * A P JEWELLERS — OFFERS / FESTIVAL CAMPAIGN DATA
 * ------------------------------------------------
 * This is the ONLY file you edit to run a Rakhi Offer, Diwali Offer,
 * Akshaya Tritiya Offer, wedding-season promotion, etc.
 *
 * To add a new offer: copy one object below, edit the fields, save.
 * To remove/pause an offer: delete its object or set `active: false`.
 * Cards render automatically on the homepage — no HTML editing needed.
 *
 * FIELD GUIDE
 * -----------
 * id            - short unique slug, no spaces (used internally)
 * active        - true/false — false hides the card without deleting it
 * ribbon        - small badge text on the card, e.g. "RAKHI SPECIAL"
 * title         - offer headline, keep under ~40 characters
 * description   - 1-2 sentences, keep under ~110 characters
 * validity      - e.g. "Valid 1–19 August" or "While stocks last"
 * imageAlt      - REQUIRED. Real photo alt text once you add a photo.
 * imageBrief    - what the photo should show. Used as placeholder text
 *                 until you supply the actual photograph. Delete this
 *                 field once `image` is filled in.
 * image         - path to the real offer image, e.g. "assets/img/offers/rakhi-2026.jpg"
 *                 Leave empty ("") to show the styled placeholder + imageBrief instead.
 * ctaLabel      - button text, e.g. "View Rakhi Collection"
 * ctaLink       - where the button goes, e.g. "collections.html#rakhi" or "tel:+919825925718"
 *
 * IMPORTANT: Every price, discount %, or "starting at ₹" figure must be
 * something the business has actually confirmed. Do not write "50% OFF"
 * or a specific rupee price here unless it is real and currently valid —
 * incorrect pricing claims are a legal/consumer-trust problem for a
 * jewellery business, not just a copywriting detail.
 */

const OFFERS_DATA = [
  {
    id: "rakhi-2026",
    active: true,
    ribbon: "Rakhi Special",
    title: "Rakhi Gifting Edit",
    description: "Gold and silver pieces sized for gifting — bracelets, pendants and coin sets for the sisters and brothers in your life.",
    validity: "Valid through Raksha Bandhan week",
    imageAlt: "A P Jewellers Rakhi Gold and Silver Gifting Collection",
    imageBrief: "",
    image: "assets/img/offers/rakhi-gifting.jpg",
    ctaLabel: "Enquire About This Offer",
    ctaLink: "contact.html?offer=rakhi-2026"
  },
  {
    id: "festive-diwali-2026",
    active: true,
    ribbon: "Diwali Collection",
    title: "Diwali Festive Collection",
    description: "New-season necklace sets and earrings for Diwali visiting and celebration, designed and made in Prantij.",
    validity: "Valid through Dhanteras & Diwali",
    imageAlt: "A P Jewellers Diwali Festive Gold Necklace Set",
    imageBrief: "",
    image: "assets/img/offers/diwali-festive.jpg",
    ctaLabel: "Enquire About This Offer",
    ctaLink: "contact.html?offer=festive-diwali-2026"
  },
  {
    id: "wedding-season",
    active: true,
    ribbon: "Wedding Season",
    title: "Bridal & Wedding Consultation",
    description: "Book a one-to-one consultation for bridal sets and custom wedding orders with our design team.",
    validity: "Open year-round — book in advance during peak wedding months",
    imageAlt: "A P Jewellers Bridal and Wedding Jewellery Consultation",
    imageBrief: "",
    image: "assets/img/offers/wedding-consultation.jpg",
    ctaLabel: "Book a Consultation",
    ctaLink: "contact.html?offer=wedding-season"
  }
];
