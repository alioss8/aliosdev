export interface ContactLink {
  href: string;
  label: string;
}

/** CV'de (ve PDF çıktısında) görünen iletişim bilgileri. */
export const contactLinks: ContactLink[] = [
  { href: "mailto:aliosmanilik8@gmail.com", label: "aliosmanilik8@gmail.com" },
  { href: "https://www.aliosmanilik.dev", label: "aliosmanilik.dev" },
  { href: "https://github.com/alioss8", label: "github.com/alioss8" },
  {
    href: "https://www.linkedin.com/in/aliosmanilik8",
    label: "linkedin.com/in/aliosmanilik8",
  },
];
