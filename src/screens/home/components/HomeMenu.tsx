import { ui } from "@/assets/images";
import React, { useRef } from "react";
import { useHideMenuLabels } from "./useHideMenuLabels";
import { useT } from "@/shared/i18n";


type HomeMenuItemProps = {
  icon: React.ReactNode;
  label: string;
  hideLabel?: boolean;
  onClick?: () => void;
};

function HomeMenuItem({
  icon,
  label,
  hideLabel = false,
  onClick,
}: HomeMenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex flex-col items-center justify-center",
        "gap-1", 
        "text-sm",
        "leading-none",
        "cursor-pointer",
      ].join(" ")}
    >
      {icon}
      <span
        id="home-menu-label"
        data-menu-label
        style={hideLabel ? { display: "none" } : undefined}
      >
        {label}
      </span>
    </button>
  );
}


const Icon = (file: string) => {
  return (
    <img
      id='home-menu-icon'
      src={file}
      alt={file}
      draggable={false}
    />
  )
}

type BottomNavigationProps = {
  onRecordClick?: () => void;
  onCollectionClick?: () => void;
  onSettingsClick?: () => void;
};

function HomeMenu({
  onRecordClick,
  onCollectionClick,
  onSettingsClick,
}: BottomNavigationProps) {
  const t = useT();
  const navRef = useRef<HTMLElement>(null);
  const hideLabels = useHideMenuLabels(navRef);

  return (
    <nav ref={navRef} className="flex justify-around items-center">
      <HomeMenuItem
        icon={Icon(ui("record_icon.webp"))}
        label={t.home.menu.record}
        hideLabel={hideLabels}
        onClick={onRecordClick}
      />
      <HomeMenuItem
        icon={Icon(ui("collection_icon.webp"))}
        label={t.home.menu.collection}
        hideLabel={hideLabels}
        onClick={onCollectionClick}
      />
      <HomeMenuItem
        icon={Icon(ui("setting_icon.webp"))}
        label={t.home.menu.settings}
        hideLabel={hideLabels}
        onClick={onSettingsClick}
      />
    </nav>
  );
}

export default HomeMenu;