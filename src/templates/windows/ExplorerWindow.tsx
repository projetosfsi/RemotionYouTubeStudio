import React from "react";
import { FONT_UI, WinTheme, palette } from "./theme";
import { Window } from "./Window";
import { Chevron, DriveIcon, ExplorerIcon, FileIcon, FolderIcon, PcIcon, SearchIcon } from "./icons";

export type ExplorerItem = {
  name: string;
  kind: "folder" | "file" | "drive";
  date?: string;
  type?: string;
  size?: string;
  /** file badge, e.g. "PDF", "MP4" */
  ext?: string;
  color?: string;
  /** rename mode: name is shown inside an input box (name = text typed so far) */
  editing?: boolean;
};

export const DEFAULT_SIDEBAR = ["Página Inicial", "Área de Trabalho", "Downloads", "Documentos", "Imagens", "Músicas", "Vídeos"];

export const DEFAULT_ITEMS: ExplorerItem[] = [
  { name: "Documentos", kind: "folder", date: "05/12/2026 10:21", type: "Pasta de arquivos" },
  { name: "Imagens", kind: "folder", date: "04/12/2026 18:02", type: "Pasta de arquivos" },
  { name: "Projetos", kind: "folder", date: "01/12/2026 09:40", type: "Pasta de arquivos" },
  { name: "relatorio.pdf", kind: "file", ext: "PDF", color: "#d93025", date: "03/12/2026 16:11", type: "Documento PDF", size: "2.480 KB" },
  { name: "video-final.mp4", kind: "file", ext: "MP4", color: "#8b5cf6", date: "02/12/2026 21:30", type: "Arquivo MP4", size: "184.320 KB" },
  { name: "notas.txt", kind: "file", ext: "TXT", color: "#6b7280", date: "30/11/2026 08:15", type: "Documento de texto", size: "3 KB" },
];

/** Windows 11 File Explorer. `path` is the breadcrumb, `selected` the highlighted row name,
 *  `sidebarActive` the highlighted nav entry. */
export const ExplorerWindow: React.FC<{
  x?: number; y?: number; w?: number; h?: number;
  path?: string[];
  items?: ExplorerItem[];
  selected?: string;
  sidebar?: string[];
  sidebarActive?: string;
  theme?: WinTheme;
  openAt?: number;
  closeAt?: number;
  /** Content zoom (1.15 = slightly larger text/icons for readability). */
  zoom?: number;
}> = ({
  x = 120, y = 40, w = 1296, h = 740, path = ["Este Computador", "Disco Local (C:)", "Usuários"],
  items = DEFAULT_ITEMS, selected, sidebar = DEFAULT_SIDEBAR, sidebarActive, theme = "dark", openAt, closeAt, zoom = 1.15,
}) => {
  const p = palette(theme);
  const icon = (it: ExplorerItem) =>
    it.kind === "folder" ? <FolderIcon size={22} /> :
    it.kind === "drive" ? <DriveIcon size={22} /> :
    <FileIcon size={22} label={it.ext} color={it.color} />;
  const cols = "2fr 1.2fr 1.2fr 0.8fr";
  return (
    <Window x={x} y={y} w={w} h={h} title={path[path.length - 1]} icon={<ExplorerIcon size={16} />}
      theme={theme} openAt={openAt} closeAt={closeAt} zoom={zoom}>
      <div style={{ fontFamily: FONT_UI, color: p.text, height: "100%", display: "flex", flexDirection: "column" }}>
        {/* address bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: p.panel }}>
          <div style={{ display: "flex", gap: 14, color: p.dim, fontSize: 16, padding: "0 6px" }}>
            <Chevron dir="left" size={16} /><Chevron size={16} /><Chevron dir="up" size={16} />
          </div>
          <div style={{ flex: 1, height: 34, borderRadius: 5, background: p.window, border: `1px solid ${p.line}`,
            display: "flex", alignItems: "center", gap: 8, padding: "0 12px", fontSize: 13 }}>
            <PcIcon size={16} />
            {path.map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && <Chevron size={11} color={p.dim} />}
                <span>{s}</span>
              </React.Fragment>
            ))}
          </div>
          <div style={{ width: 280, height: 34, borderRadius: 5, background: p.window, border: `1px solid ${p.line}`,
            display: "flex", alignItems: "center", gap: 8, padding: "0 12px", fontSize: 13, color: p.dim }}>
            <SearchIcon size={14} /> Pesquisar em {path[path.length - 1]}
          </div>
        </div>
        {/* command bar */}
        <div style={{ display: "flex", gap: 22, padding: "8px 18px", fontSize: 13, background: p.panel,
          borderBottom: `1px solid ${p.line}`, color: p.text }}>
          {["＋ Novo", "Recortar", "Copiar", "Colar", "Renomear", "Compartilhar", "Excluir", "↕ Classificar", "☰ Exibir"].map((c) => (
            <span key={c} style={{ opacity: 0.9 }}>{c}</span>
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          {/* sidebar */}
          <div style={{ width: 240, padding: "10px 8px", borderRight: `1px solid ${p.line}`, fontSize: 13 }}>
            {sidebar.map((s) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, height: 34, padding: "0 12px",
                borderRadius: 5, background: sidebarActive === s ? p.select : "transparent", position: "relative" }}>
                {sidebarActive === s && <div style={{ position: "absolute", left: 0, top: 9, width: 3, height: 16, borderRadius: 2, background: p.accent }} />}
                <FolderIcon size={18} />{s}
              </div>
            ))}
            <div style={{ height: 1, background: p.line, margin: "10px 6px" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 10, height: 34, padding: "0 12px" }}>
              <PcIcon size={18} />Este Computador
            </div>
          </div>
          {/* list */}
          <div style={{ flex: 1, padding: "6px 10px", fontSize: 13 }}>
            <div style={{ display: "grid", gridTemplateColumns: cols, padding: "8px 12px", color: p.dim,
              borderBottom: `1px solid ${p.line}`, fontSize: 12 }}>
              <span>Nome</span><span>Data de modificação</span><span>Tipo</span><span>Tamanho</span>
            </div>
            {items.map((it) => (
              <div key={it.name} style={{ display: "grid", gridTemplateColumns: cols, alignItems: "center", height: 38,
                padding: "0 12px", borderRadius: 5, marginTop: 2,
                background: selected === it.name ? p.select : "transparent" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>{icon(it)}
                  {it.editing ? <span style={{ background: p.window, border: `1.5px solid ${p.accent}`, padding: "1px 6px", minWidth: 60 }}>{it.name}<span style={{ opacity: 0.8 }}>|</span></span> : it.name}</span>
                <span style={{ color: p.dim }}>{it.date}</span>
                <span style={{ color: p.dim }}>{it.type}</span>
                <span style={{ color: p.dim }}>{it.size}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 28, padding: "0 16px", display: "flex", alignItems: "center", fontSize: 12,
          color: p.dim, borderTop: `1px solid ${p.line}` }}>
          {items.length} itens{selected ? "  |  1 item selecionado" : ""}
        </div>
      </div>
    </Window>
  );
};
