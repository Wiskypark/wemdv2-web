import FadeBlock from "./FadeBlock";
import { HAND_STORY_PARAGRAPHS } from "@/config/brandCopy";

type Props = {
  leadLarge?: boolean; // 0-15: 첫 줄은 제목급으로 크게
};

// 0-13-2, 0-15-2: 손 문안 A안. 문구는 src/config/brandCopy.ts 한 곳에서만 관리.
export default function HandCopy({ leadLarge = false }: Props) {
  return (
    <div className="mx-auto max-w-xl text-center">
      {HAND_STORY_PARAGRAPHS.map((block, i) => {
        const isLead = leadLarge && i === 0;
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
                  {line}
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
