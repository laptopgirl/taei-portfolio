"use client";

import { useState } from "react";

const menu = ["Home", "Experience", "Projects", "Resume"] as const;
type Page = (typeof menu)[number];

const email = "yuna1863@gmail.com";
const github = "https://github.com/laptopgirl";
const education = "한양대학교 정보시스템학과 3학년";
const project = {
  name: "개인 포트폴리오",
  stack: "Next.js · TypeScript · Vercel",
  description: "자기소개와 작업물을 담는 사이트",
};

const featuredProjects = [
  { name: "개발 기록 블로그", mark: "dev.log", stack: "Next.js · Supabase", description: "개발하며 배운 내용을 Markdown으로 정리하고 발행하는 블로그." },
  { name: "캠퍼스 스터디 플래너", mark: "study", stack: "React · TypeScript", description: "과목별 일정과 진행 상황을 한눈에 보는 학습 플래너." },
  { name: "포켓몬 파티 메이커", mark: "party", stack: "Next.js · Tailwind CSS", description: "좋아하는 포켓몬을 골라 테마별 파티를 구성하는 웹 앱." },
];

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
      <path d="m140 79 10-4m20 8 10-4m-14-6-12 12" fill="none" stroke="#eee" strokeWidth="2" strokeLinecap="round" />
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

function ProjectCard() {
  return (
    <article className="project-card full-project">
      <div className="project-cover" aria-hidden="true">taei.</div>
      <div className="project-copy">
        <h2>{project.name}</h2>
        <p>{project.description}</p>
        <p><strong>내가 맡은 부분</strong> · 기획, Next.js 기본 세팅</p>
        <p className="muted">{project.stack}</p>
        <div className="project-links">
          <span className="placeholder">[배포 링크]</span>
          <a href={github + "/taei-portfolio"} target="_blank" rel="noopener noreferrer">GitHub 저장소</a>
        </div>
      </div>
    </article>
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
          <dl className="resume-details">
            <dt>이름</dt><dd>강태이 <span lang="en">Taei Kang</span></dd>
            <dt>학력</dt><dd>{education}</dd>
            <dt>이메일</dt><dd>{email}</dd>
          </dl>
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
              <div className="featured-list">
                {featuredProjects.map(({ name, mark, stack, description }) => (
                  <article className="project-card featured-card" key={name}>
                    <div className="project-cover" aria-hidden="true">{mark}</div>
                    <div className="project-copy">
                      <h3>[예시] {name}</h3>
                      <p>{description}</p>
                      <p className="muted">{stack}</p>
                    </div>
                  </article>
                ))}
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
              {["2024", "2025", "2026", "2027"].map((year) => (
                <li key={year}><time dateTime={year}>{year}</time></li>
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
        {page === "Resume" && <Resume />}
      </main>
    </div>
  );
}
