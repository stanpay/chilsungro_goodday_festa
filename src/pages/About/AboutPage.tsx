import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectCard from "@/components/about/ProjectCard";
import { Button } from "@/components/ui/button";
import { trackCtaClick } from "@/lib/analytics";
import {
  COMPANY,
  COMPANY_HIGHLIGHTS,
  KIND_LABEL,
  getProjects,
  type ProjectKind,
  type ProjectLink,
} from "@/lib/portfolio";
import { ABOUT_CONTAINER } from "./AboutLayout";
import { useDocumentTitle } from "./useDocumentTitle";

const GROUPS: { kind: ProjectKind; description: string }[] = [
  { kind: "own-service", description: "직접 기획하고 만드는 서비스입니다." },
  { kind: "client-work", description: "의뢰를 받아 개발한 프로젝트입니다." },
];

const EYEBROW_CLASS = "font-mono text-xs uppercase tracking-[0.24em]";

const trackContact = (location: string) =>
  trackCtaClick({
    cta_id: "about_contact_email",
    cta_name: "이메일 문의",
    cta_location: location,
    cta_type: "mailto",
  });

// 굵은 밑줄 하나로 구역을 나눈다. 배경색이나 그라데이션은 쓰지 않는다.
const SectionHeading = ({ title, aside }: { title: string; aside?: string }) => (
  <div className="flex items-end justify-between gap-4 border-b border-foreground pb-4">
    <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
    {aside && <p className="pb-1 text-sm text-muted-foreground">{aside}</p>}
  </div>
);

const HighlightLink = ({ link }: { link: ProjectLink }) => (
  <a
    href={link.href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() =>
      trackCtaClick({
        cta_id: link.id,
        cta_name: link.label,
        cta_location: "about_highlights",
        cta_type: "external_link",
      })
    }
    className="ml-2 inline-flex items-center gap-0.5 whitespace-nowrap text-sm font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
  >
    {link.label}
    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
  </a>
);

const AboutPage = () => {
  useDocumentTitle(`${COMPANY.name} | ${COMPANY.slogan}`);
  const projects = getProjects();
  const countOf = (kind: ProjectKind) => projects.filter((project) => project.kind === kind).length;
  const facts = [
    { value: COMPANY.foundedShort, label: "창업" },
    { value: String(countOf("own-service")), label: KIND_LABEL["own-service"] },
    { value: String(countOf("client-work")), label: KIND_LABEL["client-work"] },
  ];

  return (
    <>
      <section className="border-b border-border">
        <div className={`${ABOUT_CONTAINER} pb-12 pt-16 md:pb-16 md:pt-28`}>
          <div className="animate-fade-in">
            <p className={`${EYEBROW_CLASS} text-muted-foreground`}>{COMPANY.nameEn}</p>
            <h1 className="mt-5 text-5xl font-bold leading-none tracking-tighter text-foreground sm:text-6xl md:text-8xl">
              {COMPANY.name}
            </h1>
            <p className="mt-6 max-w-3xl break-keep text-xl font-medium leading-snug text-foreground md:mt-8 md:text-3xl">
              {COMPANY.slogan}
            </p>
            <p className="mt-5 max-w-2xl break-keep text-base leading-relaxed text-muted-foreground md:text-lg">
              {COMPANY.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <Link to="/about#projects">
                  포트폴리오 보기
                  <ArrowDown aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <a href={`mailto:${COMPANY.email}`} onClick={() => trackContact("about_hero")}>
                  <Mail aria-hidden />
                  문의하기
                </a>
              </Button>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-border pt-6 md:mt-20 md:max-w-2xl">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="break-keep text-xs text-muted-foreground md:text-sm">{fact.label}</dt>
                <dd className="text-2xl font-bold tabular-nums tracking-tight text-foreground md:text-3xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="projects" className="scroll-mt-14 py-16 md:py-24">
        <div className={ABOUT_CONTAINER}>
          <SectionHeading title="포트폴리오" aside={`${projects.length}개 프로젝트`} />
          <div className="mt-10 space-y-16">
            {GROUPS.map((group, groupIndex) => {
              const items = projects.filter((project) => project.kind === group.kind);
              if (items.length === 0) return null;
              return (
                <div key={group.kind}>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">{KIND_LABEL[group.kind]}</h3>
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">
                      {String(items.length).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-muted-foreground">{group.description}</p>
                  </div>
                  <div className="mt-5 grid gap-6 md:grid-cols-2">
                    {items.map((project, index) => (
                      <ProjectCard
                        key={project.slug}
                        project={project}
                        priority={groupIndex === 0 && index === 0}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className={ABOUT_CONTAINER}>
          <SectionHeading title="주요 이력" aside={COMPANY.founded} />
          <ul className="grid gap-x-12 md:grid-cols-2">
            {COMPANY_HIGHLIGHTS.map((item) => (
              <li key={item.text} className="flex gap-5 border-b border-border py-4">
                <span className="w-16 shrink-0 pt-0.5 font-mono text-sm tabular-nums text-muted-foreground">
                  {item.date}
                </span>
                <span className="break-keep text-[15px] leading-relaxed text-foreground">
                  {item.text}
                  {item.link && <HighlightLink link={item.link} />}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 pb-16 md:pb-24">
        <div className={ABOUT_CONTAINER}>
          <div className="rounded-3xl bg-foreground px-6 py-12 text-background md:px-14 md:py-20">
            <p className={`${EYEBROW_CLASS} text-background/60`}>Contact</p>
            <h2 className="mt-4 max-w-2xl break-keep text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              함께 풀 문제가 있다면 이야기해 주세요
            </h2>
            <p className="mt-4 max-w-xl break-keep text-base leading-relaxed text-background/70 md:text-lg">
              서비스 도입이나 개발 의뢰, 협업 제안은 이메일로 보내 주세요.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full bg-background text-foreground hover:bg-background/90">
              <a href={`mailto:${COMPANY.email}`} onClick={() => trackContact("about_contact")}>
                <Mail aria-hidden />
                {COMPANY.email}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
