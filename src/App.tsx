import logo from "./media/mool-logo.png";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { articles, desks, pages, publication, sections } from "./content";
import type { Article } from "./content";

const route = (key: string, value: string) => "?" + new URLSearchParams({ [key]: value });
const sectionLink = (id: string) => route("section", id);
const articleLink = (story: Article) => route("article", story.id);
const pageLink = (id: string) => route("page", id);
const authorLink = route("author", "mool");
const image = (name: string) => import.meta.env.BASE_URL + "assets/" + name + ".jpg";
const dateFormat = new Intl.DateTimeFormat("en-IN", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});
const date = (story: Article) => dateFormat.format(new Date(story.date));
const minutes = (story: Article) => Math.max(1, Math.ceil(story.paragraphs.join(" ").split(/\s+/).length / 220)) + " min read";
const sectionName = (story: Article) => sections[story.section][0];

function lookup<T extends object>(values: T, key: string | null): T[keyof T] | undefined {
    if (key === null || !Object.hasOwn(values, key)) return undefined;
    return values[key as keyof T];
}

function Logo() {
    return <img src={logo} alt="MOOL. Back to the Roots. Forward to the Future." />;
}

function SearchForm({ query = "" }: { query?: string }) {
    return (
        <form className="search-form" method="get" role="search">
            <label>
                <span className="screen-reader-text">Search MOOL</span>
                <input className="search-field" type="search" name="q" defaultValue={query} placeholder="Search articles" required />
            </label>
            <button className="search-submit" type="submit">Search</button>
        </form>
    );
}

const infoLinks = () => Object.entries(pages).map(([id, [title]]) => (
    <a key={id} href={pageLink(id)}>{title}</a>
));

function Masthead({ activeSection }: { activeSection: string | null }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const search = useRef<HTMLDivElement>(null);
    const menu = useRef<HTMLElement>(null);
    const searchButton = useRef<HTMLButtonElement>(null);
    const menuButton = useRef<HTMLButtonElement>(null);
    useEffect(() => { if (searchOpen) search.current?.querySelector("input")?.focus(); }, [searchOpen]);
    useEffect(() => { if (menuOpen) menu.current?.querySelector("a")?.focus(); }, [menuOpen]);
    const sectionAnchors = () => Object.entries(sections).map(([id, [title]]) => (
        <a key={id} href={sectionLink(id)} aria-current={activeSection === id ? "page" : undefined}>{title}</a>
    ));
    const socials = Object.entries(publication.socials);
    return (
        <header className="masthead">
            <div className="masthead-inner wrap">
                <a className="brand" href="./"><Logo /></a>
                <div className="masthead-tools">
                    <div className="tools-top">
                        <a className="language active" href="./" lang="en">EN</a>
                        {publication.hindi ? <a className="language" href={publication.hindi} lang="hi">हिंदी</a>
                            : <span className="language inactive" lang="hi" title="Hindi edition is planned">हिंदी</span>}
                        <button ref={searchButton} className="search-toggle" type="button" aria-label="Search articles"
                            aria-controls="masthead-search" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>
                            <span className="search-icon" aria-hidden="true" />
                        </button>
                    </div>
                    {socials.length > 0 && <div className="social">{socials.map(([name, href]) => <a key={name} href={href}>{name}</a>)}</div>}
                </div>
            </div>
            <div ref={search} id="masthead-search" className="search-panel wrap" hidden={!searchOpen}
                onKeyDown={(event) => { if (event.key === "Escape") { setSearchOpen(false); searchButton.current?.focus(); } }}>
                <SearchForm />
            </div>
            <div className="nav-bar">
                <nav className="nav-inner wrap" aria-label="Editorial sections">
                    <button ref={menuButton} className="menu-toggle" type="button" aria-label="Menu"
                        aria-controls="site-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
                        <span aria-hidden="true">☰</span>
                    </button>
                    <ul className="nav-links">{sectionAnchors().map((anchor) => <li key={anchor.key}>{anchor}</li>)}</ul>
                </nav>
                <nav ref={menu} id="site-menu" className="site-menu wrap" aria-label="All MOOL pages" hidden={!menuOpen}
                    onKeyDown={(event) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } }}>
                    {sectionAnchors()}{infoLinks()}
                </nav>
            </div>
        </header>
    );
}

function Footer({ showDispatch }: { showDispatch: boolean }) {
    return (
        <footer className="footer">
            <div className="wrap footer-inner">
                <a className="footer-brand" href="./"><Logo /></a>
                <nav aria-label="Publication information">{infoLinks()}</nav>
            </div>
            {showDispatch && <a className="dispatch" href={pageLink("dispatch")}>
                <span className="dispatch-icon" aria-hidden="true">✉</span>
                <strong>MOOL Dispatch</strong>
                <span className="dispatch-description">Your briefing on Dharma, Society &amp; Governance</span>
                <span className="dispatch-arrow" aria-hidden="true">→</span>
            </a>}
        </footer>
    );
}

function StoryGrid({ stories }: { stories: Article[] }) {
    return <div className="story-grid">{stories.map((story) => (
        <article className="story" key={story.id}>
            <a className="story-image" href={articleLink(story)} tabIndex={-1} aria-hidden="true">
                <img src={image(story.image)} loading="lazy" alt="" />
            </a>
            <div className="story-copy">
                <span className="eyebrow">{sectionName(story)}</span>
                <h3><a href={articleLink(story)}>{story.title}</a></h3>
                <small><time dateTime={story.date}>{date(story)}</time> · {minutes(story)}</small>
            </div>
        </article>
    ))}</div>;
}

function StorySection({ title, stories }: { title: string; stories: Article[] }) {
    if (!stories.length) return null;
    return <section className="wrap listing">
        <SectionHeading>{title}</SectionHeading>
        <StoryGrid stories={stories} />
    </section>;
}

function SectionHeading({ children }: { children: string }) {
    return <div className="section-heading"><h2>{children}</h2><span /></div>;
}

function FeaturedCarousel({ stories }: { stories: Article[] }) {
    const [current, select] = useState(0);
    if (!stories.length) return null;
    const move = (step: number) => select((index) => (index + step + stories.length) % stories.length);
    return <section className="hero" aria-label="Featured stories">
        {stories.map((story, index) => (
            <article className="hero-slide" key={story.id} hidden={index !== current}>
                <img className="hero-image" src={image(story.image)} alt="" loading={index ? "lazy" : "eager"} fetchPriority={index ? "auto" : "high"} />
                <div className="hero-shade" />
                <div className="hero-inner wrap"><div className="hero-copy">
                    <a className="pill" href={sectionLink(story.section)}>{sectionName(story)}</a>
                    <h2>{story.title}</h2>
                    <p>{story.deck}</p>
                    <div className="hero-meta"><time dateTime={story.date}>{date(story)}</time><span>{minutes(story)}</span><a href={authorLink}>MOOL Editorial</a></div>
                    <a className="button" href={articleLink(story)}>Read full story <span aria-hidden="true">→</span></a>
                </div></div>
            </article>
        ))}
        {stories.length > 1 && <div className="hero-controls">
            {stories.map((story, index) => <button key={story.id} className="dot" type="button" aria-label={`Show featured story ${index + 1}`} aria-pressed={index === current} onClick={() => select(index)} />)}
            <button className="arrow" type="button" aria-label="Previous featured story" onClick={() => move(-1)}>‹</button>
            <button className="arrow" type="button" aria-label="Next featured story" onClick={() => move(1)}>›</button>
        </div>}
    </section>;
}

function Home() {
    return <>
        <h1 className="screen-reader-text">MOOL</h1>
        <FeaturedCarousel stories={articles.filter((story) => story.featured)} />
        <section className="wrap desk-section">
            <SectionHeading>The Editorial Desks</SectionHeading>
            <div className="desk-grid">{Object.entries(desks).map(([id, [title, icon]]) => {
                const story = articles.find((entry) => entry.desk === id);
                return <article className="desk" key={id}>
                    <h3><a href={route("desk", id)}><span aria-hidden="true">{icon}</span>{title}</a></h3>
                    {story ? <>
                        <a className="desk-image" href={articleLink(story)} tabIndex={-1} aria-hidden="true"><img src={image(story.image)} loading="lazy" alt="" /></a>
                        <div className="desk-copy"><h4><a href={articleLink(story)}>{story.title}</a></h4><a className="read-link" href={articleLink(story)}>Read story →</a></div>
                    </> : <div className="desk-copy">New stories coming soon.</div>}
                </article>;
            })}</div>
        </section>
        <StorySection title="Editor’s Picks" stories={articles.filter((story) => story.pick)} />
        <StorySection title="Latest Articles" stories={articles} />
    </>;
}

interface ListingProps {
    title: string;
    stories: Article[];
    description?: string;
    href: string;
    requestedPage: number;
    children?: ReactNode;
}

function Listing({ title, stories, description, href, requestedPage, children }: ListingProps) {
    const pageSize = 6;
    const pageCount = Math.max(1, Math.ceil(stories.length / pageSize));
    const current = Math.min(pageCount, Math.max(1, requestedPage));
    return <section className="wrap listing archive">
        <h1>{title}</h1>{description && <p>{description}</p>}{children}
        {stories.length ? <StoryGrid stories={stories.slice((current - 1) * pageSize, current * pageSize)} /> : <p>No articles matched.</p>}
        {pageCount > 1 && <nav className="pagination" aria-label="Results pages">
            {Array.from({ length: pageCount }, (_, index) => {
                const number = index + 1;
                return current === number
                    ? <span key={number} className="page-numbers current" aria-current="page">{number}</span>
                    : <a key={number} className="page-numbers" href={href + "&p=" + number}>{number}</a>;
            })}
        </nav>}
    </section>;
}

function ArticlePage({ story, shareUrl }: { story: Article; shareUrl: string }) {
    const [copyLabel, setCopyLabel] = useState("Copy article link");
    const related = articles.filter((other) => other !== story)
        .sort((first, second) => Number(second.section === story.section) - Number(first.section === story.section)).slice(0, 3);
    const mail = new URLSearchParams({ subject: story.title, body: shareUrl });
    async function copyLink() {
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopyLabel("Link copied");
        } catch {
            setCopyLabel("Copy from the address bar");
        }
    }
    return <>
        <article className="reading">
            <div className="article-categories"><a href={sectionLink(story.section)}>{sectionName(story)}</a></div>
            <h1>{story.title}</h1><p className="deck">{story.deck}</p>
            <div className="article-meta"><a href={authorLink}>MOOL Editorial</a><time dateTime={story.date}>{date(story)}</time><span>{minutes(story)}</span></div>
            <figure className="article-image"><img src={image(story.image)} alt="" /><figcaption>Illustrative image from the MOOL design reference.</figcaption></figure>
            <div className="article-body"><p className="preview-label">Sample editorial</p>
                {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {shareUrl && <div className="share">
                <a href={"https://wa.me/?text=" + encodeURIComponent(story.title + " " + shareUrl)}>Share on WhatsApp</a>
                <a href={"mailto:?" + mail}>Share by email</a>
                <button className="copy-link" type="button" onClick={copyLink}>{copyLabel}</button>
            </div>}
        </article>
        <StorySection title="Related Stories" stories={related} />
    </>;
}

export function App({ address = window.location.href }: { address?: string }) {
    const location = new URL(address);
    const params = location.searchParams;
    const requestedPage = Number.parseInt(params.get("p") ?? "", 10) || 1;
    const story = articles.find((article) => article.id === params.get("article"));
    const sectionId = params.get("section");
    const section = lookup(sections, sectionId);
    const deskId = params.get("desk");
    const desk = lookup(desks, deskId);
    const pageId = params.get("page");
    const page = lookup(pages, pageId);
    let title = "MOOL | Back to the Roots. Forward to the Future.";
    let description = "MOOL is an independent editorial publication covering dharma, society, governance, and ideas.";
    let content: ReactNode;

    if (params.has("q")) {
        const query = (params.get("q") ?? "").trim();
        const words = query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
        const results = words.length ? articles.filter((entry) => {
            const searchable = [entry.title, entry.deck, sectionName(entry), ...entry.paragraphs].join(" ").toLocaleLowerCase();
            return words.every((word) => searchable.includes(word));
        }) : [];
        title = "Search | MOOL";
        content = <Listing title={query ? `Search results for “${query}”` : "Search MOOL"} stories={results} href={route("q", query)} requestedPage={requestedPage}>
            <SearchForm query={query} />
        </Listing>;
    } else if (story) {
        title = story.title + " | MOOL";
        description = story.deck;
        location.hash = "";
        content = <ArticlePage story={story} shareUrl={location.protocol === "file:" ? "" : location.href} />;
    } else if (section && sectionId) {
        title = section[0] + " | MOOL";
        content = <Listing title={section[0]} description={section[1]} stories={articles.filter((entry) => entry.section === sectionId)} href={sectionLink(sectionId)} requestedPage={requestedPage} />;
    } else if (desk && deskId) {
        title = desk[0] + " | MOOL";
        content = <Listing title={desk[0]} stories={articles.filter((entry) => entry.desk === deskId)} href={route("desk", deskId)} requestedPage={requestedPage} />;
    } else if (params.get("author") === "mool") {
        title = "MOOL Editorial";
        content = <Listing title={title} description="The MOOL editorial team develops coverage across the publication’s desks." stories={articles} href={authorLink} requestedPage={requestedPage} />;
    } else if (page) {
        title = page[0] + " | MOOL";
        content = <article className="reading"><h1>{page[0]}</h1>
            <p>{pageId === "dispatch" && publication.newsletter ? "A briefing on dharma, society and governance." : page[1]}</p>
            {pageId === "dispatch" && publication.newsletter && <a className="button" href={publication.newsletter}>Subscribe to MOOL Dispatch →</a>}
            {pageId === "contact" && publication.contact && <p><a href={"mailto:" + publication.contact}>{publication.contact}</a></p>}
        </article>;
    } else if (["article", "desk", "section", "author", "page"].some((key) => params.has(key))) {
        title = "Page not found | MOOL";
        content = <article className="reading"><h1>Page not found</h1><p><a href="./">Return to the MOOL homepage</a></p></article>;
    } else {
        content = <Home />;
    }

    useEffect(() => {
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }, [title, description]);

    return <>
        <a className="skip" href="#content">Skip to content</a>
        <Masthead activeSection={sectionId} />
        <main id="content" tabIndex={-1}>{content}</main>
        <Footer showDispatch={pageId !== "dispatch"} />
    </>;
}
