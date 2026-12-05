export type CredentialKind = "certification" | "award";

export interface CredentialItem {
  kind: CredentialKind;
  title: string;
  issuer: string;
  year: string;
  description: string;
  link?: string;
  /** Optional issuer logo: absolute URL, or a path in /public such as "/logos/amikom.png". */
  logo?: string;
  /** Alt text for the logo. Leave empty when the issuer name already appears next to it. */
  logoAlt?: string;
}

export const credentialItems: CredentialItem[] = [
  {
    kind: "certification",
    title: "Micro1 AI Interview",
    issuer: " Micro1",
    year: "2026",
    logo: "/experience/micro1.png",
    description: "Micro1 AI interview with outstanding peformance",
    link: "https://micro1-portal-data.s3.amazonaws.com/engineer-certificates/m1-1794487223-38da803d-354f-45fb-bb33-af2123179611.jpg",
  },
  {
    kind: "certification",
    title: "Surat Pencatatan Penciptaan Linuxourse",
    issuer: "Republik Indonesia — Kementerian Hukum dan HAM",
    year: "2016",
    logo: "/awards/kemkumham.jpg",
    description: "Copyright record C222201600005, valid 12 January 2016 for the next 50 years.",
    link: "https://photos.google.com/share/AF1QipNzc8257LArpn0fjEer93Jblj896iiLyhaHvqn__d9nd5VcM2YMgPzH-s67eQ-0FA/photo/AF1QipO2eDBWsYsbkZsMp2SN87zLAgAMRf2DeiLzYycs?key=RHF3QmJwZS1QWmtLd2QyZ0tGQWJwSERydFE1dXF3",
  },
  {
    kind: "award",
    title: "Best Team Player & Collaborative Individual 2021",
    issuer: "LinkAja (PT Fintek Karya Nusantara)",
    year: "2021",
    logo: "/experience/linkaja.jpg",
    description:
      "Best Team Player & Collaborative Individual from LinkAja engineering team for the year 2021, awarded for outstanding collaboration and teamwork in delivering high-quality software solutions.",
    link: "https://www.instagram.com/p/CXdsPFZvGkT/",
  },
  {
    kind: "award",
    logo: "/awards/logo inaicta 2015.jpg",
    title: "INAICTA 2015 Nominee — Education & Culture",
    issuer: "Kementerian Komunikasi dan Informatika",
    year: "2015",
    description:
      "With the Idmore team we built Linuxourse, an online learning platform for Linux and the Linux shell, similar to Codecademy.",
    link: "https://tekno.kompas.com/read/2015/09/10/12440007/Ini.Dia.Pemenang.Lomba.Aplikasi.Inaicta.2015",
  },
  {
    kind: "award",
    title: "AMICTA 2015 Merit — Research & Development",
    issuer: "Universitas Amikom Yogyakarta",
    year: "2015",
    logo: "/experience/amikom.png",
    description:
      "Award 168/C/AMICTA-AMIKOM/VI/2015 for Linuxourse, an online platform for learning Linux and shell scripting.",
    link: "https://photos.app.goo.gl/jRJStvrbPstqa29w6",
  },
  {
    kind: "award",
    title: "Best Practicum Assistant — Operating Systems",
    issuer: "Universitas Amikom Yogyakarta",
    year: "2013",
    logo: "/experience/amikom.png",
    description: "0947/FA/TI/STMIK AMIKOM/VI/2012.2013 — even semester 2012/2013.",
    link: "https://photos.app.goo.gl/xsMfQgyZKULtMgYk6",
  },
  {
    kind: "award",
    title: "Best Practicum Assistant — Hardware & Software 1",
    issuer: "Universitas Amikom Yogyakarta",
    year: "2013",
    logo: "/experience/amikom.png",
    description: "0948/FA/TI/STMIK AMIKOM/VI/2012.2013 — even semester 2012/2013.",
    link: "https://photos.app.goo.gl/F97LwDvzz6QhA2dn6",
  },
  {
    kind: "award",
    title: "Certificate of Appreciation — Android Writing Competition",
    issuer: "BEM Universitas Amikom Yogyakarta",
    year: "2012",
    description: "Award 03/A/LKTA/BEM/3/2012 for the Android writing competition.",
    link: "https://amikom.ac.id",
  },
];
