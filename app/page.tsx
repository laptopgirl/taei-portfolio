"use client";

import { useState } from "react";

const menu = ["Home", "Experience", "Projects", "Resume"] as const;
type Page = (typeof menu)[number];

const email = "yuna1863@gmail.com";
const github = "https://github.com/laptopgirl";
const project = {
  name: "개인 포트폴리오",
  stack: "Next.js · TypeScript · Vercel",
  description: "자기소개와 작업물을 담는 사이트",
};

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

function ProjectCard({ featured = false }: { featured?: boolean }) {
  const Title = featured ? "h3" : "h2";

  return (
    <article className={featured ? "project-card featured-card" : "project-card full-project"}>
      <div className="project-cover" aria-hidden="true">taei.</div>
      <div className="project-copy">
        <Title>{project.name}</Title>
        {!featured && <>
          <p>{project.description}</p>
          <p><strong>내가 맡은 부분</strong> · 기획, Next.js 기본 세팅</p>
        </>}
        <p className="muted">{project.stack}</p>
        {!featured && (
          <div className="project-links">
            <span className="placeholder">[배포 링크]</span>
            <a href={github + "/taei-portfolio"} target="_blank" rel="noopener noreferrer">GitHub 저장소</a>
          </div>
        )}
      </div>
    </article>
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
                <p>웹 개발 과정과 그 과정에서 알게 된 것을 기록합니다.</p>
              </div>
              <div className="code-mark" aria-hidden="true"><span>{"{"}</span><span>{"}"}</span></div>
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
              <div className="featured-list">
                <ProjectCard featured />
                <div className="project-slot">[대표 프로젝트 2]</div>
                <div className="project-slot">[대표 프로젝트 3]</div>
              </div>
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
          <>
            <h1>Experience</h1>
            <ol className="timeline">
              {["[최근 연도]", "[이전 연도]"].map((year) => (
                <li key={year}>
                  <h2>{year}</h2>
                  <article className="panel">
                    <h3>[활동명]</h3>
                    <p className="muted">[기간] · [역할]</p>
                    <p>[맡은 일과 배운 점]</p>
                  </article>
                </li>
              ))}
            </ol>
          </>
        )}
        {page === "Projects" && (
          <>
            <h1>Projects</h1>
            <ProjectCard />
          </>
        )}
        {page === "Resume" && (
          <>
            <div className="section-heading">
              <h1>Resume</h1>
              <span className="placeholder">[Download PDF]</span>
            </div>
            <div className="resume-list">
              <section className="panel"><h2>학력</h2><p>[학교 · 전공 · 재학 기간]</p></section>
              <section className="panel"><h2>주요 경험</h2><p>[활동 · 역할 · 기간]</p></section>
              <section className="panel"><h2>프로젝트</h2><p>[프로젝트명 · 기여 내용]</p></section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
