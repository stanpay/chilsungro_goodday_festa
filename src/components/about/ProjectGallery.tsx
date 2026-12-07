import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProjectImage } from "@/lib/portfolio";
import { PORTFOLIO_IMAGES } from "@/lib/portfolioImages.gen";
import { cn } from "@/lib/utils";
import PortfolioImage from "./PortfolioImage";

type ProjectGalleryProps = {
  images: ProjectImage[];
  /** 개발 중인 섹션의 화면에는 모든 이미지에 표시를 붙인다 */
  inDevelopment?: boolean;
};

type IndexedImage = { image: ProjectImage; index: number };

const isPortrait = (image: ProjectImage) => {
  const { width, height } = PORTFOLIO_IMAGES[image.key];
  return height > width;
};

const ARROW_CLASS = "hidden bg-background/95 shadow-md disabled:hidden md:inline-flex";
const LIGHTBOX_BUTTON_CLASS =
  "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

type StripProps = {
  items: IndexedImage[];
  portrait: boolean;
  inDevelopment: boolean;
  onOpen: (index: number) => void;
};

// 가로형과 세로형을 한 줄에 섞으면 모바일에서 둘 중 하나는 너무 작아진다.
// 방향별로 줄을 나누고, 줄 안에서는 높이를 맞춘 채 폭만 이미지 비율대로 둔다.
const Strip = ({ items, portrait, inDevelopment, onOpen }: StripProps) => (
  <Carousel
    opts={{ align: "start", dragFree: true }}
    className={portrait ? "[--strip-h:min(27rem,105vw)]" : "[--strip-h:min(26rem,52vw)]"}
  >
    <CarouselContent className="-ml-3">
      {items.map(({ image, index }) => {
        const meta = PORTFOLIO_IMAGES[image.key];
        const ratio = { "--ratio": String(meta.width / meta.height) } as CSSProperties;
        return (
          <CarouselItem key={image.key} className="basis-auto pl-3">
            <figure className="w-[calc(var(--strip-h)*var(--ratio))]" style={ratio}>
              <button
                type="button"
                onClick={() => onOpen(index)}
                aria-label={`${image.alt} 크게 보기`}
                className="relative block h-[var(--strip-h)] w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <PortfolioImage
                  imageKey={image.key}
                  alt={image.alt}
                  sizes={portrait ? "260px" : "(min-width: 768px) 760px, 92vw"}
                  className="h-full w-full object-cover"
                />
                {inDevelopment && (
                  <span className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-zinc-900/90 px-2 py-0.5 text-[11px] font-medium text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden />
                    개발 중
                  </span>
                )}
              </button>
              {image.caption && (
                <figcaption className="mt-2 break-keep text-xs leading-snug text-muted-foreground">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          </CarouselItem>
        );
      })}
    </CarouselContent>
    <CarouselPrevious className={cn(ARROW_CLASS, "left-2")} />
    <CarouselNext className={cn(ARROW_CLASS, "right-2")} />
  </Carousel>
);

const ProjectGallery = ({ images, inDevelopment = false }: ProjectGalleryProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // 확대 보기에서 넘기는 순서가 화면에 놓인 순서와 같도록, 가로형 → 세로형으로 다시 번호를 매긴다
  const ordered: IndexedImage[] = [
    ...images.filter((image) => !isPortrait(image)),
    ...images.filter(isPortrait),
  ].map((image, index) => ({ image, index }));
  const landscape = ordered.filter(({ image }) => !isPortrait(image));
  const portrait = ordered.filter(({ image }) => isPortrait(image));

  const current = openIndex === null ? null : ordered[openIndex].image;
  const step = (delta: number) =>
    setOpenIndex((value) => (value === null ? value : (value + delta + ordered.length) % ordered.length));

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  if (ordered.length === 0) return null;

  return (
    <div className="space-y-5">
      {landscape.length > 0 && (
        <Strip items={landscape} portrait={false} inDevelopment={inDevelopment} onOpen={setOpenIndex} />
      )}
      {portrait.length > 0 && (
        <Strip items={portrait} portrait inDevelopment={inDevelopment} onOpen={setOpenIndex} />
      )}

      <Dialog open={current !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent
          hideClose
          onKeyDown={handleKeyDown}
          className="w-auto max-w-[96vw] justify-items-center gap-3 border-0 bg-transparent p-0 shadow-none sm:rounded-none"
        >
          {current && (
            <>
              <DialogTitle className="sr-only">{current.alt}</DialogTitle>
              <DialogDescription className="sr-only">
                이미지 크게 보기. 좌우 화살표 키로 이전·다음 이미지를 볼 수 있습니다.
              </DialogDescription>
              <PortfolioImage
                key={current.key}
                imageKey={current.key}
                alt={current.alt}
                sizes="96vw"
                eager
                className="h-auto max-h-[80dvh] w-auto max-w-[96vw] rounded-lg bg-white object-contain"
              />
              <div className="flex w-full max-w-[96vw] items-center justify-between gap-3 px-1 text-white">
                <p className="min-w-0 break-keep text-sm">
                  <span className="mr-2 tabular-nums text-white/70">
                    {(openIndex ?? 0) + 1} / {ordered.length}
                  </span>
                  {current.caption ?? current.alt}
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  {ordered.length > 1 && (
                    <>
                      <button type="button" onClick={() => step(-1)} className={LIGHTBOX_BUTTON_CLASS}>
                        <ChevronLeft className="h-5 w-5" aria-hidden />
                        <span className="sr-only">이전 이미지</span>
                      </button>
                      <button type="button" onClick={() => step(1)} className={LIGHTBOX_BUTTON_CLASS}>
                        <ChevronRight className="h-5 w-5" aria-hidden />
                        <span className="sr-only">다음 이미지</span>
                      </button>
                    </>
                  )}
                  <button type="button" onClick={() => setOpenIndex(null)} className={LIGHTBOX_BUTTON_CLASS}>
                    <X className="h-5 w-5" aria-hidden />
                    <span className="sr-only">닫기</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProjectGallery;
