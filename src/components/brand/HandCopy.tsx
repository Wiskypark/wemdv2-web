"use client";

import { useMessages } from "next-intl";
import FadeBlock from "./FadeBlock";

type Props = {
  leadLarge?: boolean; // 0-15: 첫 줄은 제목급으로 크게
};

function renderLine(line: string, emphasisClass: string, emphasis: string[]) {
  const phrase = emphasis.find((p) => line.includes(p));
  if (!phrase) return line;

  const idx = line.indexOf(phrase);
  return (
    <>
      {line.slice(0, idx)}
      <strong className={emphasisClass}>{phrase}</strong>
      {line.slice(idx + phrase.length)}
    </>
  );
}

// 0-13-2, 0-15-2: 손 문안 A안. 문구는 src/config/brandCopy.ts 한 곳에서만 관리.
// 0-15-2 보강: 지정된 두 구절만 굵게+한 단계 크게, 전체를 둥근 아이보리 박스에.
export default function HandCopy({ leadLarge = false }: Props) {
  const messages = useMessages() as unknown as {
    HandStory: { paragraphs: string[][]; emphasis: string[] };
  };
  const { paragraphs, emphasis } = messages.HandStory;

  return (
    <div
      className="mx-auto max-w-[760px] rounded-[30px] px-7 py-10 text-center md:px-16 md:py-16"
      style={{ backgroundColor: "#FAF6EE" }}
    >
      {paragraphs.map((block, i) => {
        const isLead = leadLarge && i === 0;
        const emphasisClass = isLead
          ? "font-bold text-[30px] md:text-[38px]"
          : "font-bold text-[19px] md:text-[22px]";
        return (
          <FadeBlock key={i} delay={i * 80}>
            <p
              className={
                isLead
                  ? "mt-6 text-[26px] font-semibold leading-snug text-zinc-900 md:text-[34px]"
                  : "mt-6 text-[16px] leading-relaxed text-zinc-800 md:text-[18px]"
              }
            >
              {block.map((line, j) => (
                <span key={j}>
                  {renderLine(line, emphasisClass, emphasis)}
                  {j < block.length - 1 ? <br /> : null}
                </span>
              ))}
            </p>
          </FadeBlock>
        );
      })}
    </div>
  );
}
