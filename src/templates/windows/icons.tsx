import React from "react";
import { Img, staticFile } from "remotion";

const Official: React.FC<{ file: string; size?: number }> = ({ file, size = 24 }) => (
  <Img src={staticFile(`icons/${file}`)} style={{ width: size, height: size, objectFit: "contain" }} />
);


type P = { size?: number };


export const FolderIcon: React.FC<P> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path fill="#e8a317" d="M2 7a2 2 0 0 1 2-2h7l3 3h14a2 2 0 0 1 2 2v1H2z" />
    <path fill="#ffca3a" d="M2 11h28v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
  </svg>
);

export const FileIcon: React.FC<P & { color?: string; label?: string }> = ({ size = 24, color = "#7aa7ff", label }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path fill="#f5f5f5" d="M7 2h12l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
    <path fill="#cfcfcf" d="M19 2v7h7z" />
    <rect x="5" y="17" width="21" height="9" rx="1.5" fill={color} />
    {label && (
      <text x="15.5" y="24.2" fontSize="7" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="Segoe UI, sans-serif">
        {label}
      </text>
    )}
  </svg>
);

export const DriveIcon: React.FC<P> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <rect x="3" y="10" width="26" height="12" rx="2" fill="#bfc7d1" />
    <rect x="3" y="18" width="26" height="4" rx="1" fill="#8e98a6" />
    <circle cx="25" cy="20" r="1.2" fill="#4ade80" />
  </svg>
);








export const RecycleIcon: React.FC<P> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path d="M8 9h16l-1.6 18a2 2 0 0 1-2 1.8h-8.8a2 2 0 0 1-2-1.8z" fill="#dbeafe" stroke="#93c5fd" />
    <rect x="6" y="6" width="20" height="3" rx="1.5" fill="#93c5fd" />
    <path d="M13 14v10M16 14v10M19 14v10" stroke="#60a5fa" strokeWidth="1.2" />
  </svg>
);

export const PcIcon: React.FC<P> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <rect x="3" y="5" width="26" height="17" rx="2" fill="#3b82f6" />
    <rect x="5" y="7" width="22" height="13" fill="#93c5fd" />
    <rect x="12" y="24" width="8" height="2" fill="#9aa4b2" />
    <rect x="9" y="26" width="14" height="2" rx="1" fill="#9aa4b2" />
  </svg>
);

export const SearchIcon: React.FC<P & { color?: string }> = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <circle cx="10" cy="10" r="6.5" />
    <path d="M15 15l6 6" />
  </svg>
);

export const Chevron: React.FC<P & { color?: string; dir?: "right" | "down" | "left" | "up" }> = ({ size = 14, color = "currentColor", dir = "right" }) => {
  const rot = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
};

export const PowerIcon: React.FC<P & { color?: string }> = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <path d="M12 3v9" />
    <path d="M6.5 6.5a8 8 0 1 0 11 0" />
  </svg>
);





export const GearIcon: React.FC<P & { color?: string }> = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2l1.6 2.6 3-.6.8 3 2.8 1.3-1 2.9 1 2.9-2.8 1.3-.8 3-3-.6L12 22l-1.6-2.6-3 .6-.8-3-2.8-1.3 1-2.9-1-2.9 2.8-1.3.8-3 3 .6z" />
  </svg>
);

// Official icons (SVG/PNG from Wikimedia Commons, stored in public/icons)
export const EdgeIcon: React.FC<P> = ({ size = 24 }) => <Official file="edge.svg" size={size} />;
export const NotepadIcon: React.FC<P> = ({ size = 24 }) => <Official file="notepad.svg" size={size} />;
export const SettingsIcon: React.FC<P> = ({ size = 24 }) => <Official file="settings.svg" size={size} />;
export const TerminalIcon: React.FC<P> = ({ size = 24 }) => <Official file="terminal.svg" size={size} />;
export const CalcIcon: React.FC<P> = ({ size = 24 }) => <Official file="calc.svg" size={size} />;
export const TaskViewIcon: React.FC<P> = ({ size = 24 }) => <Official file="taskview.png" size={size} />;
export const CopilotIcon: React.FC<P> = ({ size = 24 }) => <Official file="copilot.svg" size={size} />;
export const ChromeIcon: React.FC<P> = ({ size = 24 }) => <Official file="chrome.svg" size={size} />;
export const VsCodeIcon: React.FC<P> = ({ size = 24 }) => <Official file="vscode.svg" size={size} />;
export const WinLogo: React.FC<P & { color?: string }> = ({ size = 24 }) => <Official file="start.svg" size={size} />;
export const ExplorerIcon: React.FC<P> = ({ size = 24 }) => <Official file="explorer.svg" size={size} />;
export const StoreIcon: React.FC<P> = ({ size = 24 }) => <Official file="store.svg" size={size} />;
export const PowerShellIcon: React.FC<P> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <rect x="2" y="5" width="28" height="22" rx="3" fill="#2671be" />
    <path d="M8 11l7 5-7 5" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="16" y="19" width="8" height="2.6" rx="1" fill="#fff" />
  </svg>
);
