import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { COMPANY } from "@/lib/portfolio";

/** 회사 페이지 공통 본문 폭 */
export const ABOUT_CONTAINER = "mx-auto w-full max-w-6xl px-5 md:px-8";

// 헤더에는 회사 페이지 안의 이동만 둔다. 개별 서비스로 가는 링크는 각 프로젝트 상세에 있다.
const NAV_LINK_CLASS =
  "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

const AboutLayout = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef<string | null>(null);

  // 제품 앱용 전역 규칙(텍스트 선택 금지, 스크롤바 숨김, 채팅 버블)을
  // 회사 페이지에서만 되돌린다. 실제 규칙은 index.css의 html.about-page 블록.
  useEffect(() => {
    document.documentElement.classList.add("about-page");
    return () => {
      document.documentElement.classList.remove("about-page");
    };
  }, []);

  // BrowserRouter는 스크롤 위치를 관리하지 않는다.
  // 새 화면으로 이동하면 맨 위로, 뒤로 가기(POP)는 브라우저가 복원한 위치를 그대로 둔다.
  // key를 의존성에 넣어 같은 앵커 링크를 다시 눌러도 그 위치로 돌아가게 한다.
  useEffect(() => {
    const samePage = previousPathname.current === pathname;
    previousPathname.current = pathname;

    if (hash) {
      // 부드러운 이동은 같은 화면 안에서 앵커를 눌렀을 때만. 주소로 바로 들어왔거나
      // 다른 화면에서 넘어온 경우에는 곧장 그 위치를 보여 준다.
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ behavior: samePage && !reduceMotion ? "smooth" : "auto" });
      return;
    }
    if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key, navigationType]);

  return (
    // 앱 로케일이 <html lang>을 방문자 언어로 바꾸지만 이 페이지 문구는 한국어뿐이다
    <div lang="ko" className="about-theme flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className={`${ABOUT_CONTAINER} flex h-14 items-center justify-between gap-3`}>
          <Link to="/about" className="text-base font-bold tracking-tight text-foreground">
            {COMPANY.name}
          </Link>
          <nav className="flex items-center gap-1" aria-label="회사 페이지 메뉴">
            <Link to="/about#projects" className={NAV_LINK_CLASS}>
              포트폴리오
            </Link>
            <Link to="/about#contact" className={NAV_LINK_CLASS}>
              문의
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border py-8">
        <div
          className={`${ABOUT_CONTAINER} flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>
            <span className="font-semibold text-foreground">{COMPANY.name}</span>
            <span className="mx-2" aria-hidden>
              ·
            </span>
            대표 {COMPANY.representative}
            <span className="mx-2" aria-hidden>
              ·
            </span>
            <a href={`mailto:${COMPANY.email}`} className="underline-offset-4 hover:underline">
              {COMPANY.email}
            </a>
          </p>
          <p>
            © {new Date().getFullYear()} {COMPANY.nameEn}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AboutLayout;
