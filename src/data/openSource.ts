export interface OpenSourceItem {
  type: "npm" | "github" | "open-source";
  logo: string;
  logoAlt: string;
  title: string;
  description: string;
  link: string;
}

export const openSourceItems: OpenSourceItem[] = [
  {
    type: "npm",
    logo: "/npm-logo.png",
    logoAlt: "npm logo",
    title: "string-manager",
    description: "A lightweight npm dependency to manipulate and manage strings in JavaScript projects.",
    link: "https://www.npmjs.com/package/string-manager",
  },
  {
    type: "npm",
    logo: "/npm-logo.png",
    logoAlt: "npm logo",
    title: "seal-middleware",
    description: "Secure your API endpoint by limiting access over a period of time.",
    link: "https://www.npmjs.com/package/seal-middleware",
  },
  {
    type: "github",
    logo: "/github-logo.png",
    logoAlt: "GitHub logo",
    title: "grunt-pug-sass-boilerplate",
    description: "A boilerplate to build static sites using Grunt, Pug, and Sass.",
    link: "https://github.com/yussan/grunt-pug-sass-boilerplate",
  },
  {
    type: "github",
    logo: "/github-logo.png",
    logoAlt: "GitHub logo",
    title: "react-redux-isomorphic-boilerplate",
    description: "Server rendering and request handling using React, Redux, and Express.",
    link: "https://github.com/yussan/react-redux-isomorphic-boilerplate",
  },
];
