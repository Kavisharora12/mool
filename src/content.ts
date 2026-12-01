export const sections = {
    "dharma-civilisation": ["Dharma & Civilisation", "Traditions, texts and institutions that shape civilisational life."],
    "politics-governance": ["Politics & Governance", "Public institutions, accountability and the choices that shape civic life."],
    "society-knowledge": ["Society & Knowledge", "How communities learn, remember and pass on knowledge."],
    "sant-parampara": ["Sant Parampara", "The lives, teachings and living traditions of the sants."],
    "nari-shakti": ["Nari Shakti", "Women’s work, leadership and place in public memory."],
    "ideas-perspectives": ["Ideas & Perspectives", "Essays and debates that make room for different points of view."],
} as const;

export const desks = {
    investigates: ["MOOL Investigates", "◎"],
    dharma: ["The Dharma Desk", "☸"],
    policy: ["The Policy Desk", "⚖"],
    debate: ["The Debate", "◈"],
    explains: ["MOOL Explains", "▤"],
    archives: ["MOOL Archives", "▣"],
} as const;

export type SectionId = keyof typeof sections;
export type DeskId = keyof typeof desks;

export interface Article {
    id: string;
    section: SectionId;
    desk: DeskId;
    title: string;
    deck: string;
    image: string;
    date: string;
    featured?: boolean;
    pick?: boolean;
    paragraphs: string[];
}

export const articles: Article[] = [
    {
        id: "questions-that-shape-public-life", section: "politics-governance", desk: "policy",
        title: "The Questions That Shape Public Life",
        deck: "How institutions, ideas and civic participation shape the future of Bharat.",
        image: "policy", date: "2026-11-30", featured: true, pick: true,
        paragraphs: [
            "A public decision has a life before and after the announcement. A proposal is drafted, priorities are weighed, and someone is responsible for putting it into practice. Each stage opens a different set of questions for citizens and reporters.",
            "Start with the decision itself. Who had the authority to make it? What evidence was considered? What opportunity did people affected by it have to respond? The answers make it easier to distinguish a promise from a decision that can be tracked.",
            "The work continues after the headline fades. A useful follow-up asks whether the decision was implemented, how people experienced it and whether the results can be independently checked.",
        ],
    },
    {
        id: "who-guards-the-offerings", section: "dharma-civilisation", desk: "investigates",
        title: "Who Guards the Offerings?",
        deck: "Questions of transparency and stewardship in temple administration.",
        image: "investigates", date: "2026-11-29", featured: true, pick: true,
        paragraphs: [
            "Offerings express devotion and give temple institutions resources to care for spaces, practices and communities. That responsibility raises a practical question for anyone who gives. How can they learn where their contribution went?",
            "The records that would make for useful reporting include the rules that govern donations, published accounts, and a clear description of who can approve spending. A separate question concerns how worshippers, workers and administrators can raise concerns.",
            "Reporting on these questions calls for listening to the people who use and manage each institution and examining the records they point to. Different temples may operate under different arrangements, so each case deserves close attention.",
        ],
    },
    {
        id: "reading-the-question-of-dharma", section: "sant-parampara", desk: "dharma",
        title: "Reading the Question of Dharma",
        deck: "How to approach a tradition through its texts, teachers and living practices.",
        image: "dharma", date: "2026-11-28",
        paragraphs: [
            "The word dharma travels across languages and settings. In one passage it may be bound up with duty, while a speaker in another setting may use it to discuss a way of life. The first task for a reader is to notice where and how it is being used.",
            "Read a passage in the context of its chapter. Ask which edition or translation you are using and whether the translator explains key choices. Then bring a recorded teaching or local account into the conversation, attending to the differences in audience and purpose.",
        ],
    },
    {
        id: "who-defines-a-hindu", section: "ideas-perspectives", desk: "debate",
        title: "Who Defines a Hindu?",
        deck: "Identity, practice and representation in public debate.",
        image: "debate", date: "2026-11-27", featured: true, pick: true,
        paragraphs: [
            "Questions of identity often change with the setting in which they are asked. The terms a person chooses for themselves can differ from those used in a survey, a public debate or an institutional document.",
            "A careful discussion starts by naming the setting and purpose of the definition. It leaves room for people to describe their own practice and pays attention to who is speaking on behalf of whom.",
        ],
    },
    {
        id: "reading-temple-sculpture", section: "society-knowledge", desk: "explains",
        title: "Reading a Temple Through Its Sculpture",
        deck: "A way into the stories, materials and craft of carved stone.",
        image: "explains", date: "2026-11-26",
        paragraphs: [
            "Start with what you can see. Note where the carving sits, its scale, the material and the direction in which people pass it. The place of a figure can matter as much as the image itself.",
            "A second look can bring in an inscription, a trusted catalogue or a guide’s account. Keep a note of what you observed and what you learned from a source. That habit makes later comparisons easier and gives other readers a way to follow your interpretation.",
        ],
    },
    {
        id: "women-in-the-written-record", section: "nari-shakti", desk: "archives",
        title: "Women in the Written Record",
        deck: "What archives can tell us about women’s work, and where the record leaves gaps.",
        image: "archives", date: "2026-11-25",
        paragraphs: [
            "Archives preserve what someone chose or was able to record. A letter, a ledger and a public notice each capture a different part of a life. Reading them together can bring work and relationships into view.",
            "Pay attention to absences as well as entries. Whose name appears, who wrote the record, and how did the material reach its current collection? These questions help a reader decide how much a document can support.",
        ],
    },
];

export const publication: {
    hindi: string;
    contact: string;
    newsletter: string;
    socials: Record<string, string>;
} = {
    hindi: "",
    contact: "",
    newsletter: "",
    socials: {},
};

export const pages = {
    about: ["About MOOL", "MOOL is an independent digital publication covering public affairs, governance, society, civilisation and ideas. Our editorial approach makes space for careful reporting, informed debate and a close reading of the sources."],
    contact: ["Contact", "Editorial inquiries, story ideas and corrections are welcome. The official MOOL contact address will appear here when available."],
    editorial: ["Editorial Policy", "Draft for MOOL review. Editors verify factual claims, identify sources where appropriate, distinguish opinion from reporting and offer a right of reply for material allegations."],
    corrections: ["Corrections Policy", "Draft for MOOL review. When MOOL confirms a material error, we update the article and attach a dated note explaining the correction."],
    privacy: ["Privacy Policy", "Draft for MOOL review. This page will describe the services used by the publication, how personal data is handled and how readers can reach us about privacy."],
    terms: ["Terms", "Draft for MOOL review. MOOL will publish its terms of use and permissions information here."],
    sponsored: ["Sponsored Content", "Draft for MOOL review. MOOL identifies paid placements and sponsored articles with a visible label."],
    dispatch: ["MOOL Dispatch", "A briefing on dharma, society and governance. Newsletter registration will open when MOOL selects a provider."],
} as const;
