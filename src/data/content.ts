export type ChannelType = "youtube" | "blog";

export interface ContentChannel {
  type: ChannelType;
  channel: string;
  title: string;
  description: string;
  link: string; 
  logo ?: string;
}

export const contentChannels: ContentChannel[] = [
  {
    type: "youtube",
    channel: "MauCoding",
    title: "YouTube Host — MauCoding",
    description:
      "As a host on Youtube MauCoding, he brings content about the world of programming, from tutorials, new tech updates to tips & tricks about the world of programming.",
    link: "https://www.youtube.com/playlist?list=PLS4ZGsbwdrggZojXH5OcR5raLtCq2vMUD",
  },
  {
    type: "blog",
    channel: "MauCoding Web",
    title: "Author — MauCoding Web",
    description:
      "Writing about software engineering, from the world of web and mobile programming to new tech updates.",
    link: "https://maucoding.com/author/yussan#google_vignette",
    logo: "/actions/MauCoding v3 - square.png"
  },
  {
    type: "youtube",
    channel: "MauGowes",
    title: "YouTube Host — MauGowes",
    description:
      "As a host on Youtube MauGowes, a bicycle portal, discussing the latest bicycle releases, bicycle tech, bicycle reviews and accessories, as well as bike checks for cyclists.",
    link: "https://www.youtube.com/watch?v=P7u173lqZeA&list=PLS4ZGsbwdrgihC7DJiKNlXcYDlMSlj5Ex",
  },
  {
    type: "blog",
    channel: "MauGowes Online Cycling Portal",
    title: "Author — MauGowes",
    description:
      "As a writer on maugowes.com, a bicycle portal, discussing the latest bicycle releases, bicycle tech, bicycle reviews and accessories, as well as bike checks for cyclists.",
    link: "https://maugowes.com/author/yussan",
    logo: "/actions/MauGowes - Square.jpg"
  },
  {
    type: "blog",
    channel: "Personal Blog",
    title: "Author — Personal Blog",
    description:
      "This is my personal blog, discussing anything I want to write about, from personal experiences, opinions, to interesting things to share.",
    link: "https://yussanid.blogspot.com",
    logo: "/actions/blogger logo.png"
  },
];
