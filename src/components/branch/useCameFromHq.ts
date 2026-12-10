"use client";

import { useEffect, useState } from "react";

// 0-12-2: 네이버·검색·직접 입력으로 들어온 사람에게는 "위엠디 본사로" 버튼을 보이지 않게 하고,
// 본사 사이트 안에서 링크를 눌러 들어온 경우에만 보여준다.
// 1) 같은 도메인에서 왔고 그 경로가 /branches/ 가 아니면(referrer) 2) ?from=hq 쿼리가 있으면 true.
export function useCameFromHq() {
  const [cameFromHq, setCameFromHq] = useState(false);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("from") === "hq") {
        setCameFromHq(true);
        return;
      }

      const ref = document.referrer;
      if (!ref) return;

      const refUrl = new URL(ref);
      if (refUrl.hostname !== window.location.hostname) return;
      if (refUrl.pathname.startsWith("/branches/")) return;

      setCameFromHq(true);
    } catch {
      // referrer/URL 파싱 실패 시 기본값(false) 유지
    }
  }, []);

  return cameFromHq;
}
