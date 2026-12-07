import { cn } from "@/lib/utils";
import {
  KIND_LABEL,
  STATUS_LABEL,
  type PortfolioProject,
  type ProjectKind,
  type ProjectStatus,
} from "@/lib/portfolio";
import { PORTFOLIO_IMAGES } from "@/lib/portfolioImages.gen";
import PortfolioImage from "./PortfolioImage";

// 상태는 글자색이 아니라 작은 점의 색으로만 구분한다
const STATUS_DOT: Record<ProjectStatus, string> = {
  live: "bg-emerald-500",
  "in-development": "bg-amber-500",
  delivered: "bg-foreground/40",
};

const BADGE_BASE =
  "inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground";

export const StatusBadge = ({ status, className }: { status: ProjectStatus; className?: string }) => (
  <span className={cn(BADGE_BASE, className)}>
    <span className={cn("h-1.5 w-1.5 rounded-full", STATUS_DOT[status])} aria-hidden />
    {STATUS_LABEL[status]}
  </span>
);

export const KindBadge = ({ kind, className }: { kind: ProjectKind; className?: string }) => (
  <span className={cn(BADGE_BASE, "border-transparent bg-muted", className)}>{KIND_LABEL[kind]}</span>
);

const LOGO_MAX_WIDTH = 150;
const LOGO_MAX_HEIGHT = 28;

// 로고 원본마다 배경이 다르다(투명, 흰색에 가까운 불투명 등).
// 옅은 회색 타일 위에 multiply로 얹어 배경 차이가 드러나지 않게 한다.
export const ProjectLogo = ({ project, className }: { project: PortfolioProject; className?: string }) => {
  // viewBox만 있는 SVG는 고유 크기가 없어 auto 크기에서 0으로 접힌다. 비율로 크기를 직접 정한다.
  const { width, height } = PORTFOLIO_IMAGES[project.logo];
  const scale = Math.min(LOGO_MAX_WIDTH / width, LOGO_MAX_HEIGHT / height);

  return (
    <span className={cn("inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-muted px-3", className)}>
      <PortfolioImage
        imageKey={project.logo}
        alt={`${project.name} 로고`}
        className="max-w-none object-contain mix-blend-multiply"
        style={{ width: Math.round(width * scale), height: Math.round(height * scale) }}
      />
    </span>
  );
};
