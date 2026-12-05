export type ChannelType = "youtube" | "blog";

export interface ContentChannel {
  type: ChannelType;
  channel: string;
  title: string;
  description: string;
  link: string;
}

export const contentChannels: ContentChannel[] = [
  {
    type: "youtube",
    channel: "MauCoding",
    title: "YouTube Host — Dev Insight",
    description:
      "Hosting on the MauCoding Channel, Dev Insight and Dev Code Channel, discussing updates on the world of software engineering.",
    link: "https://www.youtube.com/playlist?list=PLS4ZGsbwdrggZojXH5OcR5raLtCq2vMUD",
  },
  {
    type: "blog",
    channel: "Medium",
    title: "Blog — Engineering Notes",
    description:
      "Written notes from the field: scaling systems, design systems that ship, and practical lessons from debugging production.",
    link: "https://medium.com/@yussan",
  },
];
