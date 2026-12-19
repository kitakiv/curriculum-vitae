const footer = {
    text: "Fullstack Developer passionate about creating beautiful digital experiences. Let's build something amazing together!",
    contactsText: "Get in touch with me",
    contacts: [
        {
            name: 'location',
            contact: "Kyiv, Ukraine",
            svg: '/svg/location.svg',
            href: "https://www.google.com/maps/place/Kyiv,+Ukraine",
        },
        {
            name: 'phone',
            contact: "+380 93 123 45 67",
            svg: '/svg/phone.svg',
            href: "tel:0000000000000",
        },
        {
            name: 'email',
            contact: "kit@gmail.com",
            svg: '/svg/email.svg',
            href: "mailto:kit@gmail.com",
        },
    ],
    id: "footer",
    linksText: "Follow Me",
    links: [
        {
            name: 'github',
            link: "https://github.com/",
            svg: '/svg/github.svg',
        },
        {
            name: 'linkedin',
            link: "https://www.linkedin.com/",
            svg: '',
        },
    ]
    ,
    year: "© 2025",
    rights: "All rights reserved.",
    endTextSmall: "Available for freelance work",
    endTextRight: "Built with ❤️ and lots of coffee",
    name: "Contacts"
}


export const contactsDefault: {
  contactLink: string;
  contactName: string;
  contactSvg?: string | null;
  id: string;
}[] = [
  {
    id: "telegram",
    contactName: "Telegram",
    contactLink: "https://t.me/kitakiv",
    contactSvg: "/svg/telegram.svg",
  },
  {
    id: "instagram",
    contactName: "Instagram",
    contactLink: "https://www.instagram.com/vika_nykytenko?avpt=MTljMTN0MnJicWRxMg%3D%3D&utm_source=qr",
    contactSvg: "/svg/instagram.svg",
  },
  {
    id: "github",
    contactName: "GitHub",
    contactLink: "https://github.com/kitakiv",
    contactSvg: "/svg/github.svg",
  },
];


export default footer;