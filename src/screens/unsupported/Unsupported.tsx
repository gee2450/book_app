import NineSliceBox from "@/shared/NineSliceBox";
import { getAnimalIdle, ui } from "@/assets/images";
import { PaperTexture } from "@/shared";
import { useT } from "@/shared/i18n";

type Props = {
  widthTooSmall: boolean;
  heightTooSmall: boolean;
};

function UnsupportedScreen({
  widthTooSmall,
  heightTooSmall,
}: Props) {
  const t = useT();
  const isBothTooSmall = widthTooSmall && heightTooSmall;
  const [problem, fix] = isBothTooSmall
    ? t.unsupported.both
    : widthTooSmall
      ? t.unsupported.width
      : t.unsupported.height;

  return (
    <main className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#F5DCD9]">
      <PaperTexture />

      <NineSliceBox
        frameUrl={ui("popup.webp")}
        slice="100 64 100 64"
        borderWidth="14px 20px 30px 20px"
        imageWidth="50px 32px 60px 32px"
        fill
        className="
          relative
          box-border
          w-[min(400px,calc(100vw-40px))]
          max-h-[calc(var(--app-h)-40px)]
          overflow-hidden
          px-5
          pt-12
          pb-8
        "
      >
        {/* Header */}
        <div className="absolute left-0 top-0 w-full">
          <div className="flex h-8 items-center justify-center">
            <div className="text-[18px] font-extrabold text-[#584036]">
              {t.unsupported.title}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center">
          <img
            src={getAnimalIdle({ type: "fox", stage: 3 })}
            alt=""
            className="h-24 w-24 object-contain"
          />

          <h2 className="mt-2 mb-0 text-[17px] font-extrabold text-[#584036]">
            {t.unsupported.heading}
          </h2>

          <div className="mt-3 text-[14px] font-bold leading-6 text-[#584036]">
            {problem}
            <br />
            <span className="text-[#957361]">{fix}</span>
          </div>

          <p className="mt-5 mb-0 text-[11px] font-semibold leading-5 text-[#957361]">
            {t.unsupported.footer[0]}
            <br />
            {t.unsupported.footer[1]}
          </p>
        </div>
      </NineSliceBox>
    </main>
  );
}

export default UnsupportedScreen;