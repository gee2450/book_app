import React from "react";

export type NineSliceBoxProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 9-slice 프레임 이미지 URL */
  frameUrl: string;
  /**
   * border-image-slice 값
   * ex: "150" / "27" / "0 500" / "30 30 120 30"
   *
   * 원본 이미지에서 9-slice 영역을 어디까지 자를지 결정합니다.
   */
  slice: string;
  /**
   * 실제 DOM border-width (CSS border-width)
   * 예: "16px" / "30px 30px 120px 30px"
   */
  borderWidth: string;
  /**
   * border-image-width 값
   *
   * 지정하지 않으면 slice 값을 px 단위로 변환하여 사용합니다.
   * 즉, 기본적으로 원본에서 잘라낸 프레임 영역을 원본 크기 그대로 유지합니다.
   *
   * 원본 이미지보다 프레임을 더 얇게/두껍게 렌더링해야 하는 경우에만
   * 별도로 지정합니다.
   *
   * 얇게 렌더링 하는 예:
   * slice="70 70 110 70"
   * → imageWidth="20px 20px 30px 20px"
   */
  imageWidth?: string;
  /** border-image-slice에 fill을 붙일지 여부 (기본 true) */
  fill?: boolean;
  /** border-image-outset (기본 0) */
  outset?: string;
  /** 배경색/배경이미지 등을 내부(content)에 줄 때 사용 */
  backgroundColor?: string;
};

export function NineSliceBox({
  frameUrl,
  slice,
  borderWidth,
  imageWidth,
  fill = true,
  outset = "0px",
  backgroundColor,
  style,
  children,
  ...rest
}: NineSliceBoxProps) {
  const borderImageSlice = fill ? `${slice} fill` : slice;

  const defaultImageWidth = slice
    .split(/\s+/)
    .map((value) => `${value}px`)
    .join(" ");

  return (
    <div
      {...rest}
      style={{
        borderStyle: "solid",
        borderWidth,
        borderImageSource: `url(${frameUrl})`,
        borderImageSlice,
        borderImageWidth: imageWidth ?? defaultImageWidth,
        borderImageOutset: outset,
        borderImageRepeat: "stretch",
        boxSizing: "border-box",
        backgroundColor,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default NineSliceBox;
