import type { ProjectItem } from "../types";

const dBank: ProjectItem = {
    number: "05",
    slug: "d-bank",
    title: "D-Bank",
    subtitle: "Blockchain × Dev",
    description:
      "A decentralized banking app built with Motoko and deployed on the DFINITY Internet Computer.",
    tags: ["Motoko", "ICP", "DFX", "React"],
    media: "/images/dapp.png",
    mediaAlt: "D-Bank decentralized banking application on Internet Computer",
    color: "#c084fc",
    link: "https://github.com/divyanshu3020/Web3-blockchain-banking-DApp",
    linkLabel: "GitHub Repository",
    span: "third",
    caseStudy: {
      overview:
        "A decentralized banking dApp exploring on-chain balance management and smart-contract execution using Motoko on the DFINITY Internet Computer (ICP).",
      focus: [
        "On-chain banking logic written as Motoko canisters.",
        "Local and canister deployment workflows managed with DFX.",
        "React frontend interacting directly with deployed ICP canisters.",
      ],
      architecture: [
        "Motoko canister smart contract storing account state.",
        "DFINITY Internet Computer (ICP) runtime and DFX toolchain.",
        "React web UI for user actions and balance updates.",
      ],
      role: "Blockchain & Frontend Developer",
      category: "Web3",
    },
  };

export default dBank;
