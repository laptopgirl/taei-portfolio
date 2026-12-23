"use client";

import { useState } from "react";
import Image from "next/image";
import resumeAvatar from "../public/resume-avatar.jpg";

const menu = ["Home", "Experience", "Projects", "Resume"] as const;
type Page = (typeof menu)[number];

const email = "yuna1863@gmail.com";
const github = "https://github.com/laptopgirl";
const education = "한양대학교 정보시스템학과 3학년";
const plannedActivities = [
  "프로그래밍 동아리 FORIF SW부 임원진",
  "정보시스템학과 학생회 개발부 국장",
];
const featuredProjects = [
  {
    name: "학기 시간표 관리",
    artwork: "timetable",
    stack: "React · TypeScript",
    description: "수업 시간과 강의실을 등록하고, 겹치는 수업을 주간 시간표에서 확인하는 웹 앱.",
    details: "과목명, 요일, 시작·종료 시간, 강의실을 입력하면 주간 시간표에 표시합니다. 수업을 추가하거나 수정할 때 같은 요일에 시간이 겹치는 과목을 알려주는 구상입니다.",
  },
  {
    name: "스터디 플래너",
    artwork: "planner",
    stack: "React · TypeScript",
    description: "주간 공부 계획을 세우고, 끝낸 할 일을 체크하는 페이지.",
    details: "과목별 공부 목표를 할 일로 나누고 마감일을 지정합니다. 이번 주에 끝낸 일과 다음 주로 넘길 일을 구분해 계획을 다시 짤 수 있도록 구상했습니다.",
  },
  {
    name: "교내 공지 모아보기",
    artwork: "notices",
    stack: "Next.js · TypeScript",
    description: "학사 일정과 장학금 공지를 분류해서 보고, 관심 공지의 마감일을 확인하는 페이지.",
    details: "공지를 학사, 장학, 교내 활동으로 분류하고 마감일순으로 정렬합니다. 관심 있는 공지는 모아 두고, 신청할 때 원문 공지로 이동하는 흐름을 구상했습니다.",
  },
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
      <text x="160" y="79" textAnchor="middle" dominantBaseline="central" fill="#fff" fontFamily="ui-monospace, monospace" fontSize="24" fontWeight="700">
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
        {artwork === "timetable" && <>
          <rect x="32" y="34" width="96" height="46" rx="3" />
          <path d="M32 45h96M32 57h96M32 69h96M47 34v46m20-46v46m20-46v46m20-46v46" strokeOpacity=".65" />
          <rect x="50" y="48" width="14" height="18" rx="2" fill="#c8c8c8" />
          <rect x="70" y="60" width="14" height="16" rx="2" fill="#666" />
          <rect x="90" y="48" width="14" height="9" rx="2" fill="#a6a6a6" />
        </>}
        {artwork === "planner" && <>
          <rect x="31" y="36" width="48" height="42" rx="4" />
          <path d="M31 46h48m-40-13v6m32-6v6m-30 15h5m7 0h5m7 0h5m-29 9h5m7 0h5m7 0h5" />
          <path d="m88 43 3 3 5-6m-8 17 3 3 5-6m6-11h25m-25 14h19m-32 13h33" stroke="#e2e2e2" />
        </>}
        {artwork === "notices" && <>
          <rect x="32" y="34" width="23" height="7" rx="2" />
          <rect x="60" y="34" width="23" height="7" rx="2" />
          {[47, 60, 73].map((y) => <g key={y}>
            <rect x="32" y={y} width="96" height="10" rx="2" />
            <path d={`M39 ${y + 5}h39m28 0h15`} />
          </g>)}
        </>}
      </svg>
    </div>
  );
}

function ProjectList({ showDetails = false }: { showDetails?: boolean }) {
  const Heading = showDetails ? "h2" : "h3";

  return (
    <div className={showDetails ? "featured-list detailed-list" : "featured-list"}>
      {featuredProjects.map(({ name, artwork, stack, description, details }) => (
        <article className="project-card featured-card" key={name}>
          <ProjectThumbnail artwork={artwork} />
          <div className="project-copy">
            <Heading>[예시] {name}</Heading>
            <p>{description}</p>
            <p className="muted">{stack}</p>
            {showDetails && (
              <details className="project-details">
                <summary><span className="details-closed">View details</span><span className="details-open">Hide details</span></summary>
                <p>{details}</p>
              </details>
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
            <Image className="resume-photo" src={resumeAvatar} alt="똥머리를 하고 맥북 화면을 보는 개발자 캐릭터" loading="eager" unoptimized />
            <dl className="resume-details">
              <dt>이름</dt><dd>강태이 <span lang="en">Taei Kang</span></dd>
              <dt>학력</dt><dd>{education}</dd>
              <dt>이메일</dt><dd>{email}</dd>
            </dl>
          </div>
        </section>
        <section>
          <h3>학력</h3>
          <ul className="resume-rows">
            <li>정화여자고등학교 졸업</li>
            <li>
              한양대학교 정보시스템학과 재학
              <br />
              제2전공 데이터사이언스전공
              <br />
              제3전공 컴퓨터소프트웨어학부
            </li>
          </ul>
        </section>
        <section>
          <h3>경험</h3>
          <ul className="resume-rows">
            {plannedActivities.map((activity) => (
              <li key={activity}>
                {activity} <span className="resume-note">2027 · 1학기 · 활동 예정</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3>프로젝트</h3>
          <ul className="resume-rows">
            {featuredProjects.map(({ name, description }) => (
              <li key={name}>
                <strong>[예시] {name}</strong>
                <p className="resume-note">{description}</p>
              </li>
            ))}
          </ul>
        </section>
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
            <ol className="timeline">
              <li>
                <span className="timeline-date"><time dateTime="2024">2024</time> · 1학기</span>
                <div className="timeline-entries"><p>한양대학교 중어중문학과 입학</p></div>
              </li>
              <li>
                <span className="timeline-date"><time dateTime="2026">2026</time> · 1학기</span>
                <div className="timeline-entries"><p>한양대학교 정보시스템학과로 전과</p></div>
              </li>
              <li>
                <span className="timeline-date"><time dateTime="2027">2027</time> · 1학기</span>
                <div className="timeline-entries">
                  {plannedActivities.map((activity) => (
                    <p key={activity}>{activity} <span className="muted">활동 예정</span></p>
                  ))}
                </div>
              </li>
            </ol>
          </section>
        )}
        {page === "Projects" && (
          <section className="card-section">
            <h1>Projects</h1>
            <ProjectList showDetails />
          </section>
        )}
        {page === "Resume" && <Resume />}
      </main>
    </div>
  );
}
