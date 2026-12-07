import type { CSSProperties } from "react";
import { PORTFOLIO_IMAGES, type PortfolioImageKey } from "@/lib/portfolioImages.gen";

type PortfolioImageProps = {
  imageKey: PortfolioImageKey;
  alt: string;
  /** srcSet이 있는 이미지에서 브라우저가 폭을 고르는 기준 */
  sizes?: string;
  /** 첫 화면에 바로 보이는 이미지에만 켠다 */
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
};

// 매니페스트의 width/height를 그대로 넣어 이미지가 뜨기 전에도 자리가 잡히게 한다.
const PortfolioImage = ({ imageKey, alt, sizes, eager = false, className, style }: PortfolioImageProps) => {
  const image = PORTFOLIO_IMAGES[imageKey];
  const hasSrcSet = image.srcSet !== "";
  // React 18은 fetchPriority(camelCase)를 DOM 속성으로 인식하지 못해 경고를 낸다.
  // 소문자 속성을 스프레드로 넘겨 실제 HTML 속성으로 내보낸다.
  const priority = eager ? { fetchpriority: "high" } : {};

  return (
    <img
      src={image.src}
      srcSet={hasSrcSet ? image.srcSet : undefined}
      sizes={hasSrcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...priority}
      draggable={false}
      className={className}
      style={style}
    />
  );
};

export default PortfolioImage;
