import { ExperienceCard } from "@/types/index"

const experiences = {
    id: "experience",
    heading: "My Experience",
    text: "A collection of professional certifications and achievements that showcase my expertise across various technologies and platforms.",
    githubButton: "View on GitHub",
    githubSvg: "/svg/github.svg",
    demoButton: "View Deploy",
    defaultImage: "/svg/image-broken.svg",
    name: "Certificates",
    arrowSvg: "/svg/ok.svg",
    companySvg: "/svg/company.svg",
    periodSvg: "/svg/period.svg",
    doneSvg: "/svg/done.svg",
    redirectQuery: "link",
    portfolio: "Professional Journey",
}



export const certificatesDefault: {
  certificateDescription: string;
  certificateImage?: string | null;
  certificateLink?: string | null;
  certificatePeriodEnd: any;
  certificatePeriodStart: any;
  certificateTitle: string;
  certificateCompany?: string | null;
  id: string;
}[] = [
  {
    id: "certificate-1",
    certificateTitle: "AWS Challenge. Competition: AWS AI/ML",
    certificateDescription: "The AWS Challenge is a series of competitions that will help you gain a real experience working with AWS.",
    certificateImage: "/image/certificates/epam-3.png",
    certificateLink: "https://syndicate.education/certificates/BFDA25A05050",
    certificatePeriodStart: "June 2, 2026",
    certificatePeriodEnd: "June 11, 2026",
    certificateCompany: "EPAM",
  },
  {
    id: "certificate-2",
    certificateTitle: "AWS Challenge. Competition: AWS CI/CD",
    certificateDescription: "The AWS Challenge is a series of competitions that will help you gain a real experience working with AWS.",
    certificateImage: "/image/certificates/epam-2.png",
    certificateLink: "https://syndicate.education/certificates/8E871B842E11",
    certificatePeriodStart: "September 15, 2026",
    certificatePeriodEnd: "September 23, 2026",
    certificateCompany: "EPAM",
  },
  {
    id: "certificate-3",
    certificateTitle: "AWS Challenge. Competition: IaC with Terraform",
    certificateDescription: "The AWS Challenge is a series of competitions that will help you gain a real experience working with AWS.",
    certificateImage: "/image/certificates/epam-1.png",
    certificateLink: "https://syndicate.education/certificates/237304DE1DAD",
    certificatePeriodStart: "December 8, 2026",
    certificatePeriodEnd: "December 16, 2026",
    certificateCompany: "EPAM",
  },
  {
    id: "certificate-4",
    certificateTitle: "English B2 Level Certificate",
    certificateDescription: "This certificate confirms that the holder has achieved a B2 level of proficiency in the English language, demonstrating the ability to understand and communicate effectively in various contexts.",
    certificateImage: "/image/certificates/english.jpg",
    certificateLink: null,
    certificatePeriodStart: "February 8, 2026",
    certificatePeriodEnd: "June 8, 2026",
    certificateCompany: "Kiev National Taras Shevchenko University",
  }
];

export default experiences