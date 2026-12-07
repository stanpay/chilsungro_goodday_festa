import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, Mail } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { KindBadge, ProjectLogo, StatusBadge } from "@/components/about/ProjectBadges";
import ProjectGallery from "@/components/about/ProjectGallery";
import { Button } from "@/components/ui/button";
import { trackCtaClick } from "@/lib/analytics";
import {
  COMPANY,
  getAdjacentProjects,
  getProject,
  type PortfolioProject,
  type ProjectLink,
  type ProjectSection,
} from "@/lib/portfolio";
import { ABOUT_CONTAINER } from "./AboutLayout";
import { useDocumentTitle } from "./useDocumentTitle";

const trackLink = (link: ProjectLink) =>
  trackCtaClick({
    cta_id: link.id,
    cta_name: link.label,
    cta_location: "about_project_detail",
    cta_type: link.internal ? "internal_link" : "external_link",
  });

const ProjectLinkButton = ({ link, primary }: { link: ProjectLink; primary: boolean }) => (
  <Button asChild variant={primary ? "default" : "outline"} className="rounded-full px-5">
    {link.internal ? (
      <Link to={link.href} onClick={() => trackLink(link)}>
        {link.label}
        <ArrowRight aria-hidden />
      </Link>
    ) : (
      <a href={link.href} target="_blank" rel="noopener noreferrer" onClick={() => trackLink(link)}>
        {link.label}
        <ArrowUpRight aria-hidden />
      </a>
    )}
  </Button>
);

const MetaItem = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
    <dd className="mt-1.5 break-keep text-[15px] leading-relaxed text-foreground">{children}</dd>
  </div>
);

const SectionBlock = ({ section }: { section: ProjectSection }) => (
  <section className="border-t border-border py-14 md:py-20">
    <div className={ABOUT_CONTAINER}>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-4xl">{section.title}</h2>
        {section.status && <StatusBadge status={section.status} />}
      </div>
      <p className="mt-4 max-w-3xl break-keep text-base leading-relaxed text-muted-foreground md:text-lg">
        {section.summary}
      </p>

      {section.flow && (
        <ol className="mt-7 flex flex-wrap items-center gap-x-1 gap-y-2">
          {section.flow.map((stepLabel, index) => (
            <li key={stepLabel} className="flex items-center gap-1">
              {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />}
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground">
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {stepLabel}
              </span>
            </li>
          ))}
        </ol>
      )}

      {section.features && (
        <ul className="mt-7 grid gap-x-12 gap-y-3 md:grid-cols-2">
          {section.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 break-keep text-[15px] leading-relaxed text-foreground">
              <Check className="mt-1 h-4 w-4 shrink-0 text-foreground" aria-hidden />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {section.images && section.images.length > 0 && (
        <div className="mt-9">
          <ProjectGallery images={section.images} inDevelopment={section.status === "in-development"} />
        </div>
      )}
    </div>
  </section>
);

const AdjacentLink = ({ project, direction }: { project: PortfolioProject; direction: "prev" | "next" }) => (
  <Link
    to={`/about/${project.slug}`}
    onClick={() =>
      trackCtaClick({
        cta_id: `about_project_${project.slug}`,
        cta_name: project.name,
        cta_location: "about_project_nav",
        cta_type: "internal_link",
      })
    }
    className={`group flex flex-col gap-1 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
      direction === "next" ? "items-end text-right" : ""
    }`}
  >
    <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
      {direction === "prev" && (
        <ArrowLeft className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:-translate-x-0.5" aria-hidden />
      )}
      {direction === "prev" ? "이전 프로젝트" : "다음 프로젝트"}
      {direction === "next" && (
        <ArrowRight className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden />
      )}
    </span>
    <span className="text-lg font-semibold tracking-tight text-foreground">{project.name}</span>
    <span className="break-keep text-sm text-muted-foreground">{project.tagline}</span>
  </Link>
);

const ProjectDetail = ({ project }: { project: PortfolioProject }) => {
  useDocumentTitle(`${project.name} | ${COMPANY.name}`);
  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article>
      <header>
        <div className={`${ABOUT_CONTAINER} pb-12 pt-8 md:pb-16 md:pt-12`}>
          <Link
            to="/about#projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            포트폴리오
          </Link>

          <div className="mt-9 flex flex-wrap items-center gap-2">
            <ProjectLogo project={project} />
            <KindBadge kind={project.kind} />
            <StatusBadge status={project.status} />
            {project.statusNote && <span className="text-sm text-muted-foreground">{project.statusNote}</span>}
          </div>

          <h1 className="mt-6 break-keep text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-6xl">
            {project.name}
          </h1>
          <p className="mt-4 break-keep text-lg font-medium leading-snug text-foreground/70 md:text-2xl">
            {project.tagline}
          </p>
          <p className="mt-6 max-w-3xl break-keep text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.summary}
          </p>

          <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {project.period && <MetaItem label="기간">{project.period}</MetaItem>}
            {project.client && <MetaItem label="고객사">{project.client}</MetaItem>}
            {project.partners && <MetaItem label="협력 기관">{project.partners.join(", ")}</MetaItem>}
            <MetaItem label="맡은 일">{project.role.join(" · ")}</MetaItem>
          </dl>

          {project.links && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((link, index) => (
                <ProjectLinkButton key={link.id} link={link} primary={index === 0} />
              ))}
            </div>
          )}
        </div>
      </header>

      {project.metrics && (
        <section className="pb-14 md:pb-20">
          <div className={ABOUT_CONTAINER}>
            <h2 className="sr-only">주요 수치</h2>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse justify-end gap-2 border-t border-foreground pt-4">
                  <dt className="break-keep text-sm leading-snug text-muted-foreground">{metric.label}</dt>
                  <dd className="break-keep text-3xl font-bold tabular-nums leading-tight tracking-tight text-foreground md:text-4xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
            {project.metricsNote && (
              <p className="mt-4 break-keep text-xs text-muted-foreground">{project.metricsNote}</p>
            )}
          </div>
        </section>
      )}

      {project.sections.map((section) => (
        <SectionBlock key={section.id} section={section} />
      ))}

      <section className="border-t border-border py-14 md:py-20">
        <div className={`${ABOUT_CONTAINER} grid gap-10 md:grid-cols-2`}>
          {project.highlights && (
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground">이력</h2>
              <ul className="mt-4 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 break-keep text-[15px] leading-relaxed text-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-foreground" aria-hidden />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">기술 · 연동</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-14 md:py-20">
        <div className={ABOUT_CONTAINER}>
          <nav className="grid gap-4 sm:grid-cols-2" aria-label="다른 프로젝트">
            <AdjacentLink project={prev} direction="prev" />
            <AdjacentLink project={next} direction="next" />
          </nav>
          <div className="mt-10 flex flex-col items-start gap-5 rounded-3xl bg-foreground px-6 py-9 text-background md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
            <p className="break-keep text-xl font-semibold tracking-tight md:text-2xl">
              비슷한 문제를 풀고 있다면 이야기를 들려주세요.
            </p>
            <Button asChild className="shrink-0 rounded-full bg-background px-5 text-foreground hover:bg-background/90">
              <a
                href={`mailto:${COMPANY.email}`}
                onClick={() =>
                  trackCtaClick({
                    cta_id: "about_contact_email",
                    cta_name: "이메일 문의",
                    cta_location: "about_project_detail",
                    cta_type: "mailto",
                  })
                }
              >
                <Mail aria-hidden />
                {COMPANY.email}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
};

const ProjectPage = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  // 잘못된 주소로 들어와도 목록은 보여 준다 (지원서 등에 적힌 링크의 오타 대비)
  if (!project) {
    return <Navigate to="/about" replace />;
  }

  // slug가 바뀌면 상세 화면을 새로 만든다 (갤러리의 열림 상태가 다음 프로젝트로 넘어가지 않게)
  return <ProjectDetail key={project.slug} project={project} />;
};

export default ProjectPage;
