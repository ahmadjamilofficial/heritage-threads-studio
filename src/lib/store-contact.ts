/** Single source of truth for storefront contact details */
export const STORE_CONTACT = {
  address: "GT road, gondawala chowk, Gujranwala",
  phone: "+92 322 3213800",
  phoneHref: "tel:+923223213800",
  hours: "12:00 PM to 10:00 PM",
  email: "Janjuatailorss@gmail.com",
  emailHref: "mailto:Janjuatailorss@gmail.com",
} as const;

export type StoreContactRow = { label: string; value: string; href?: string };

export const STORE_CONTACT_ROWS: StoreContactRow[] = [
  { label: "Address", value: STORE_CONTACT.address },
  { label: "Phone", value: STORE_CONTACT.phone, href: STORE_CONTACT.phoneHref },
  { label: "Hours", value: STORE_CONTACT.hours },
  { label: "Email", value: STORE_CONTACT.email, href: STORE_CONTACT.emailHref },
];
