import { useEffect } from "react";

// index.html의 제목은 제품(스탠) 기준으로 고정되어 있다.
// 회사 페이지에 머무는 동안만 제목을 바꾸고, 떠날 때 원래 값으로 되돌린다.
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
