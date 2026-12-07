import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { trackCtaClick } from "@/lib/analytics";
import type { PortfolioProject } from "@/lib/portfolio";
import { cn } from "@/lib/utils";
import PortfolioImage from "./PortfolioImage";
import { ProjectLogo, StatusBadge } from "./ProjectBadges";

type ProjectCardProps = {
  project: PortfolioProject;
  /** 첫 화면에 보이는 카드의 커버만 먼저 받는다 */
  priority?: boolean;
};

const ProjectCard = ({ project, priority = false }: ProjectCardProps) => {
  const { cover } = project;
  const contain = cover?.fit === "contain";
  const coverImages = cover?.images ?? [];
  const multiCover = coverImages.length > 1;
  // 아직 보여 줄 화면이 없는 항목은 첫 섹션의 제목과 흐름을 커버 자리에 그린다
  const lead = project.sections[0];
  // 수치가 있으면 앞의 두 개를, 없으면 기술 태그를 보여 준다
  const metrics = project.metrics?.slice(0, 2) ?? [];

  return (
    <Link
      to={`/about/${project.slug}`}
      onClick={() =>
        trackCtaClick({
          cta_id: `about_project_${project.slug}`,
          cta_name: project.name,
          cta_location: "about_project_grid",
          cta_type: "internal_link",
        })
      }
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-[border-color,box-shadow,transform] duration-300 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:hover:-translate-y-0.5"
    >
      {cover && coverImages.length > 0 ? (
        <div
          className={cn(
            "aspect-[16/10] overflow-hidden border-b border-border",
            contain ? "bg-white p-5" : "bg-muted",
            multiCover && "flex items-center justify-center gap-3",
          )}
        >
          {coverImages.map((image, index) => (
            <PortfolioImage
              key={image.key}
              imageKey={image.key}
              alt={image.alt}
              sizes={
                multiCover
                  ? "(min-width: 768px) 280px, 45vw"
                  : "(min-width: 768px) 540px, 100vw"
              }
              eager={priority && index === 0}
              className={cn(
                "transition-transform duration-500 motion-safe:group-hover:scale-[1.02]",
                multiCover
                  ? cn("h-full w-auto min-w-0 object-contain", index === 0 ? "flex-[1.55]" : "flex-1")
                  : cn("h-full w-full", contain ? "object-contain" : "object-cover object-top"),
              )}
            />
          ))}
        </div>
      ) : (
        <div className="flex aspect-[16/10] flex-col items-center justify-center gap-4 border-b border-border bg-muted bg-[radial-gradient(hsl(var(--foreground)/0.09)_1px,transparent_1px)] p-6 text-center [background-size:18px_18px]">
          {lead && <p className="break-keep text-lg font-bold tracking-tight text-foreground">{lead.title}</p>}
          {lead?.flow && (
            <ol className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
              {lead.flow.map((stepLabel, index) => (
                <li key={stepLabel} className="flex items-center gap-1">
                  {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />}
                  <span className="rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground">
                    {stepLabel}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <ProjectLogo project={project} />
          <StatusBadge status={project.status} />
          {project.statusNote && <span className="text-xs text-muted-foreground">{project.statusNote}</span>}
        </div>

        <div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground">{project.name}</h3>
          <p className="mt-1.5 break-keep text-[15px] leading-relaxed text-muted-foreground">{project.tagline}</p>
        </div>

        {metrics.length > 0 ? (
          <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-0.5">
                <dt className="break-keep text-xs leading-snug text-muted-foreground">{metric.label}</dt>
                <dd className="text-xl font-semibold tabular-nums tracking-tight text-foreground">{metric.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="flex flex-wrap gap-1.5 border-t border-border pt-4">
            {project.stack.slice(0, 4).map((tag) => (
              <li key={tag} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <span className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-medium text-foreground">
          자세히 보기
          <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
};

export default ProjectCard;
