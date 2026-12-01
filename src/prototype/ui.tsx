import {
  AnalyticsUpIcon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  ArrowUpDownIcon,
  Attachment01Icon,
  Calendar03Icon,
  Clock01Icon,
  Delete02Icon,
  Folder01Icon,
  Home01Icon,
  Image01Icon,
  LeftToRightListBulletIcon,
  MailReply01Icon,
  MoreHorizontalIcon,
  MusicNote01Icon,
  PlusSignIcon,
  Search01Icon,
  SmileIcon,
  StarIcon,
  TextAlignLeftIcon,
  TextBoldIcon,
  TextItalicIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  Tick02Icon,
  UserAdd01Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import type { CSSProperties, ReactNode } from "react";
import { IMG, type IconName, type ImgKey } from "./data.ts";

const FREE_ICONS: Record<IconName, IconSvgElement> = {
  search: Search01Icon,
  chevDown: ArrowDown01Icon,
  chevUp: ArrowUp01Icon,
  chev20: ArrowDown01Icon,
  home: Home01Icon,
  arrow: ArrowDown01Icon,
  navStudio: Home01Icon,
  navAnalytics: AnalyticsUpIcon,
  navFolder: Folder01Icon,
  sort: ArrowUpDownIcon,
  plus: PlusSignIcon,
  check: Tick02Icon,
  cal14: Calendar03Icon,
  clock14: Clock01Icon,
  eye14: ViewIcon,
  kCal: Calendar03Icon,
  kUser: UserAdd01Icon,
  kTrash: Delete02Icon,
  kStar: StarIcon,
  kMore: MoreHorizontalIcon,
  kUp: ThumbsUpIcon,
  kDown: ThumbsDownIcon,
  kReply: MailReply01Icon,
  kBold: TextBoldIcon,
  kItalic: TextItalicIcon,
  kAlign: TextAlignLeftIcon,
  kList: LeftToRightListBulletIcon,
  kAttach: Attachment01Icon,
  kImage: Image01Icon,
  kEmoji: SmileIcon,
};

export function Ic({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const style = { "--s": `${size}px` } as CSSProperties;
  return (
    <i className={`ic hi ${className}`} style={style} aria-hidden="true">
      <HugeiconsIcon icon={FREE_ICONS[name]} size={size} strokeWidth={1.5} color="currentColor" />
    </i>
  );
}

export function Chk({ on }: { on: boolean }) {
  return (
    <span className={`chk ${on ? "on" : ""}`} aria-hidden="true">
      {on ? <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={1.5} color="currentColor" /> : null}
    </span>
  );
}

export function cover(key: ImgKey | string) {
  if (key in IMG) return IMG[key as ImgKey];
  return IMG.c09;
}

export function Flag({ code }: { code: string }) {
  if (code === "us") {
    return (
      <div className="flag" style={{ position: "relative" }}>
        <img
          src={IMG.flagUS}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: "-2.07%",
            width: "189.31%",
            height: "99.7%",
            maxWidth: "none",
            borderRadius: 0,
          }}
        />
      </div>
    );
  }
  if (code === "uk") {
    return (
      <div className="flag h36" style={{ position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 5, overflow: "hidden" }}>
          <img
            src={IMG.flagUK}
            alt=""
            style={{
              position: "absolute",
              top: "-8.33%",
              left: "-60.53%",
              width: "221.05%",
              height: "116.67%",
              maxWidth: "none",
              borderRadius: 0,
            }}
          />
        </div>
      </div>
    );
  }
  const palette: Record<string, [string, string, string, "h" | "v"]> = {
    de: ["#000", "#dd0000", "#ffce00", "h"],
    fr: ["#0055a4", "#fff", "#ef4135", "v"],
    nl: ["#ae1c28", "#fff", "#21468b", "h"],
  };
  const c = palette[code];
  if (!c) return <div className="flag" />;
  const bands =
    c[3] === "h" ? (
      <>
        <rect width="38" height="12.67" fill={c[0]} />
        <rect y="12.67" width="38" height="12.67" fill={c[1]} />
        <rect y="25.33" width="38" height="12.67" fill={c[2]} />
      </>
    ) : (
      <>
        <rect width="12.67" height="38" fill={c[0]} />
        <rect x="12.67" width="12.67" height="38" fill={c[1]} />
        <rect x="25.33" width="12.67" height="38" fill={c[2]} />
      </>
    );
  return (
    <div className="flag">
      <svg viewBox="0 0 38 38" width="38" height="38" style={{ borderRadius: 7.6 }}>
        {bands}
      </svg>
    </div>
  );
}

export const YTM = (
  <svg className="ytm" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#FF0000" />
    <circle cx="20" cy="20" r="10.6" fill="none" stroke="#fff" strokeWidth="1.7" />
    <path d="M17.1 15.3v9.4l8-4.7z" fill="#fff" />
  </svg>
);

export const NOTE = (
  <HugeiconsIcon icon={MusicNote01Icon} size={24} strokeWidth={1.5} color="currentColor" />
);

export function PlatThumb({ kind }: { kind: string }) {
  if (kind === "spotify")
    return (
      <div className="thumb">
        <img className="spot" src="/icons/spotify-icon.svg" alt="" />
      </div>
    );
  if (kind === "apple")
    return (
      <div className="thumb">
        <img className="am" src={IMG.appleMusic} alt="" />
      </div>
    );
  if (kind === "youtube") return <div className="thumb">{YTM}</div>;
  return <div className="thumb other">{NOTE}</div>;
}

export function Crumbs({
  items,
  go,
}: {
  items: { label: string; to?: string }[];
  go: (to: string) => void;
}) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <button className="crumb" onClick={() => go("/")} aria-label="Home">
        <Ic name="home" size={17.5} />
      </button>
      {items.map((c, i) => (
        <span key={c.label} style={{ display: "contents" }}>
          <Ic name="arrow" size={17.5} className="crumb-sep" />
          <button
            className={`crumb ${i === items.length - 1 ? "cur" : ""}`}
            onClick={() => c.to && go(c.to)}
          >
            {c.label}
          </button>
        </span>
      ))}
    </nav>
  );
}

export function TitleRow({
  crumbs,
  title,
  actions,
  go,
}: {
  crumbs: { label: string; to?: string }[];
  title?: string;
  actions?: ReactNode;
  go: (to: string) => void;
}) {
  return (
    <div className="title-row">
      <div className="title-col">
        <Crumbs items={crumbs} go={go} />
        {title ? <p className="page-title">{title}</p> : null}
      </div>
      <div className="title-actions">{actions}</div>
    </div>
  );
}

export function Bars({ list }: { list: { l: string; v: number }[] }) {
  return (
    <div className="bars">
      {list.map((a) => (
        <div key={a.l} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <p className="s5">{a.l}</p>
            <p className="s5 num">{a.v}%</p>
          </div>
          <div className="hbar">
            <i style={{ width: `${a.v}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
