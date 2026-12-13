type Props = {
  bridge: string;
  career: string;
  texture: string;
  alt: string;
};

// 0-23-4: 손 섹션 오른쪽 사진 묶음 — 책상 위에 사진을 여러 장 포개 놓은 듯한 구성(CSS만, 합성 이미지 없음).
export default function HandsPhotoStack({ bridge, career, texture, alt }: Props) {
  const frame = "rounded-[12px] border-[8px] border-white bg-white shadow-[0_20px_45px_rgba(15,23,42,0.18)] md:border-[10px]";

  return (
    <div className="relative mx-auto h-[360px] w-full max-w-sm md:h-[420px] md:max-w-md">
      {/* 뒤 왼쪽 위: 이력 사진 */}
      <div className={`absolute left-0 top-0 w-[48%] -rotate-6 ${frame}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={career} alt={alt} className="aspect-[3/4] w-full rounded-[2px] object-cover" draggable={false} />
      </div>

      {/* 뒤 오른쪽 아래: 겹친 손 질감 */}
      <div className={`absolute bottom-0 right-0 w-[40%] rotate-[5deg] ${frame}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={texture} alt={alt} className="aspect-square w-full rounded-[2px] object-cover" draggable={false} />
      </div>

      {/* 맨 앞: 손 연결 컷(가장 크게) */}
      <div className={`absolute left-[16%] top-[10%] w-[62%] rotate-1 ${frame}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bridge} alt={alt} className="aspect-[4/5] w-full rounded-[2px] object-cover" draggable={false} />
      </div>
    </div>
  );
}
