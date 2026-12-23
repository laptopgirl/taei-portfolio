"use client";

import { useState } from "react";

const menu = ["Home", "Experience", "Projects", "Resume"] as const;
type Page = (typeof menu)[number];

const email = "yuna1863@gmail.com";
const github = "https://github.com/laptopgirl";
const education = "한양대학교 정보시스템학과 3학년";
const featuredProjects = [
  { name: "개인 포트폴리오", artwork: "portfolio", stack: "Next.js · TypeScript · Vercel", description: "자기소개, 경험, 작업물을 정리하는 개인 웹사이트." },
  { name: "스터디 플래너", artwork: "planner", stack: "React · TypeScript", description: "주간 공부 계획을 세우고, 끝낸 할 일을 체크하는 페이지." },
  { name: "미니 포켓몬 도감", artwork: "dex", stack: "React · REST API", description: "이름으로 포켓몬을 검색하고 타입과 기본 정보를 보는 페이지." },
] as const;

function StackArtwork() {
  return (
    <svg className="hero-stack" viewBox="0 0 320 278" aria-hidden="true">
      <defs>
        <radialGradient id="stack-glow">
          <stop stopColor="#3a3a3a" stopOpacity=".65" />
          <stop offset="1" stopColor="#3a3a3a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stack-face" x2="1" y2="1">
          <stop stopColor="#686868" />
          <stop offset="1" stopColor="#242424" />
        </linearGradient>
        <linearGradient id="stack-edge" x2="0" y2="1">
          <stop stopColor="#363636" />
          <stop offset="1" stopColor="#141414" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="154" rx="158" ry="119" fill="url(#stack-glow)" />
      {[138, 100, 62, 24].map((offset) => (
        <g key={offset} transform={`translate(0 ${offset})`} strokeLinejoin="round">
          <path d="M42 55 160 99 278 55v20l-118 45L42 75Z" fill="url(#stack-edge)" stroke="#747474" />
          <path d="M160 99v21l118-45V55Z" fill="#292929" stroke="#747474" />
          <path d="M42 55 160 10l118 45-118 44Z" fill="url(#stack-face)" stroke="#c7c7c7" />
        </g>
      ))}
      <path d="m105 79 55-21 55 21-55 21Z" fill="none" stroke="#e2e2e2" strokeOpacity=".7" />
      <text x="0" y="0" transform="matrix(1 -.38 1 .38 160 81)" textAnchor="middle" dominantBaseline="central" fill="#fff" fontFamily="ui-monospace, monospace" fontSize="24" fontWeight="700">
        {"</>"}
      </text>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38l-.01-1.49c-2.23.48-2.7-.94-2.7-.94-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.32.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.01.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.11.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.55.73.55 1.48l-.01 2.19c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function LineIcon({ name }: { name: "atom" | "waves" | "mail" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "atom" && <>
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
        <circle cx="12" cy="12" r="1" />
      </>}
      {name === "waves" && <path d="M2 8c4 0 3-3 6-3s4 3 7 3 4-3 7-3M2 14c4 0 3-3 6-3s4 3 7 3 4-3 7-3M2 20c4 0 3-3 6-3s4 3 7 3 4-3 7-3" />}
      {name === "mail" && <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>}
    </svg>
  );
}

const stack = [
  { group: "프론트엔드", items: [
    { name: "Next.js", icon: "N" },
    { name: "React", icon: <LineIcon name="atom" /> },
    { name: "TypeScript", icon: "TS" },
  ] },
  { group: "스타일", items: [
    { name: "Tailwind CSS", icon: <LineIcon name="waves" /> },
  ] },
  { group: "배포", items: [
    { name: "GitHub", icon: <GitHubIcon /> },
    { name: "Vercel", icon: "▲" },
  ] },
];

function ProjectThumbnail({ artwork }: { artwork: (typeof featuredProjects)[number]["artwork"] }) {
  return (
    <div className="project-cover" aria-hidden="true">
      <svg viewBox="0 0 160 100" fill="none" stroke="#9c9c9c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="18" y="9" width="124" height="82" rx="7" fill="#171717" />
        <path d="M18 25h124M28 17h1m6 0h1m6 0h1" />
        {artwork === "portfolio" && <>
          <path d="M32 41h42m-42 9h30m-30 8h22" stroke="#e2e2e2" strokeWidth="2.5" />
          <path d="m99 46 11-5 11 5-11 5zm0 6 11 5 11-5m-22 6 11 5 11-5" />
          <path d="M32 73h96m-96 7h62" />
        </>}
        {artwork === "planner" && <>
          <rect x="31" y="36" width="48" height="42" rx="4" />
          <path d="M31 46h48m-40-13v6m32-6v6m-30 15h5m7 0h5m7 0h5m-29 9h5m7 0h5m7 0h5" />
          <path d="m88 43 3 3 5-6m-8 17 3 3 5-6m6-11h25m-25 14h19m-32 13h33" stroke="#e2e2e2" />
        </>}
        {artwork === "dex" && <>
          <rect x="31" y="34" width="98" height="12" rx="6" />
          <circle cx="40" cy="39" r="2" /><path d="m42 41 2 2m7-3h34" />
          {[47, 80, 113].map((x) => <g key={x}>
            <rect x={x - 13} y="52" width="26" height="28" rx="3" />
            <circle cx={x} cy="62" r="5" /><path d={`M${x - 5} 62h10 M${x - 6} 72h12`} />
          </g>)}
        </>}
      </svg>
    </div>
  );
}

function ProjectList({ heading = "h3" }: { heading?: "h2" | "h3" }) {
  const Heading = heading;

  return (
    <div className="featured-list">
      {featuredProjects.map(({ name, artwork, stack, description }) => (
        <article className="project-card featured-card" key={name}>
          <ProjectThumbnail artwork={artwork} />
          <div className="project-copy">
            <Heading>{name}</Heading>
            <p>{description}</p>
            <p className="muted">{stack}</p>
            {artwork === "portfolio" && (
              <p><a href={github + "/taei-portfolio"} target="_blank" rel="noopener noreferrer">GitHub 저장소</a></p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function Resume() {
  return (
    <div className="resume">
      <div className="section-heading resume-toolbar">
        <h1>Resume</h1>
        <button className="print-button" type="button" onClick={() => window.print()}>PDF로 저장</button>
      </div>
      <article className="resume-paper" aria-label="이력서">
        <h2>이력서</h2>
        <section>
          <h3>기본 정보</h3>
          <div className="resume-profile">
            <div className="resume-photo">증명사진</div>
            <dl className="resume-details">
              <dt>이름</dt><dd>강태이 <span lang="en">Taei Kang</span></dd>
              <dt>학력</dt><dd>{education}</dd>
              <dt>이메일</dt><dd>{email}</dd>
            </dl>
          </div>
        </section>
        {["경험", "프로젝트", "자격 사항"].map((title) => (
          <section className="resume-blank" key={title}><h3>{title}</h3></section>
        ))}
      </article>
    </div>
  );
}

export default function Portfolio() {
  const [page, setPage] = useState<Page>("Home");

  function openPage(nextPage: Page) {
    setPage(nextPage);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="portfolio">
      <header className="site-header">
        <nav aria-label="포트폴리오 메뉴">
          {menu.map((item) => (
            <button
              key={item}
              type="button"
              aria-current={page === item ? "page" : undefined}
              onClick={() => openPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {page === "Home" && (
          <>
            <section className="hero" aria-labelledby="portfolio-name">
              <div className="hero-copy">
                <h1 id="portfolio-name">
                  <span className="korean-name" lang="ko">강태이</span>
                  <span className="english-name" lang="en">Taei Kang</span>
                </h1>
                <p className="hero-education">{education}</p>
                <p>웹 개발 과정과 그 과정에서 알게 된 것을 기록합니다.</p>
              </div>
              <StackArtwork />
            </section>
            <section className="home-section card-section" aria-labelledby="tech-stack">
              <h2 id="tech-stack">Tech Stack</h2>
              <div className="stack-grid">
                {stack.map(({ group, items }) => (
                  <div className="panel" key={group}>
                    <h3>{group}</h3>
                    <ul>
                      {items.map(({ name, icon }) => (
                        <li key={name}><span className="round-icon" aria-hidden="true">{icon}</span>{name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
            <section className="home-section card-section" aria-labelledby="featured-projects">
              <div className="section-heading">
                <h2 id="featured-projects">Featured Projects</h2>
                <button className="text-button" type="button" onClick={() => openPage("Projects")}>
                  View all projects
                </button>
              </div>
              <ProjectList />
            </section>
            <section className="home-section contact" aria-labelledby="contact">
              <h2 id="contact">Contact</h2>
              <div className="contact-links">
                <a href={"mailto:" + email}>
                  <span className="round-icon"><LineIcon name="mail" /></span>
                  <span>{email}</span>
                </a>
                <a href={github} target="_blank" rel="noopener noreferrer">
                  <span className="round-icon github-icon"><GitHubIcon /></span>
                  <span>GitHub</span>
                </a>
              </div>
            </section>
          </>
        )}
        {page === "Experience" && (
          <section className="card-section">
            <h1>Experience</h1>
            <p className="experience-intro">활동과 경험을 연도별로 정리하고 있습니다.</p>
            <ol className="timeline">
              {["2025", "2026", "2027"].map((year) => (
                <li key={year}><time dateTime={year}>{year}</time></li>
              ))}
            </ol>
          </section>
        )}
        {page === "Projects" && (
          <section className="card-section">
            <h1>Projects</h1>
            <ProjectList heading="h2" />
          </section>
        )}
        {page === "Resume" && <Resume />}
      </main>
    </div>
  );
}
