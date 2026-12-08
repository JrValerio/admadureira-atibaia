import type { ReactNode } from "react";
import Image from "next/image";
import type { ClasseEBDInfo, LicaoEBD } from "@/data/ebd";
import { formatEbdDate } from "@/lib/ebd-utils";
import { EBD_PRINT_BRANDING } from "@/lib/ebd-print";
import EbdPrintControls from "./EbdPrintControls";

type EbdPrintDocumentLayoutProps = {
  title: string;
  backHref: string;
  alternateHref: string;
  alternateLabel: string;
  children: ReactNode;
};

type EbdPrintSheetProps = {
  modeLabel: string;
  classeInfo: ClasseEBDInfo;
  trimestreLabel: string;
  licao: LicaoEBD;
  children: ReactNode;
};

export function EbdPrintDocumentLayout({
  title,
  backHref,
  alternateHref,
  alternateLabel,
  children,
}: EbdPrintDocumentLayoutProps) {
  const printFooter = [
    EBD_PRINT_BRANDING.officialName,
    EBD_PRINT_BRANDING.addressLine,
    EBD_PRINT_BRANDING.phone,
  ]
    .map((line) => JSON.stringify(line).slice(1, -1))
    .join("\\A ");
  const printStyles = `
    @page {
      size: A4 portrait;
      margin: 12mm 12mm 14mm;

      @bottom-left {
        content: "${printFooter}";
        white-space: pre;
        color: #4b4b4b;
        font: 7pt / 1.14 system-ui, sans-serif;
      }

      @bottom-right {
        content: "Página " counter(page) " de " counter(pages);
        color: #4b4b4b;
        font: 8.5pt system-ui, sans-serif;
      }
    }

    body.ebd-print-mode,
    body:has(.ebd-print-root) {
      background: #efeae2;
    }

    body.ebd-print-mode > header,
    body.ebd-print-mode > footer,
    body.ebd-print-mode > a[aria-label*="WhatsApp"],
    body:has(.ebd-print-root) > header,
    body:has(.ebd-print-root) > footer,
    body:has(.ebd-print-root) > a[aria-label*="WhatsApp"] {
      display: none !important;
    }

    @media print {
      html, body, .ebd-print-root {
        margin: 0 !important;
        padding: 0 !important;
        min-height: 0 !important;
        background: #fff !important;
      }

      .ebd-print-controls, .ebd-print-footer {
        display: none !important;
      }

      /* Leave the whole article in normal flow: no forced breaks or clipping. */
      .ebd-print-sheet {
        display: block;
        width: auto;
        max-width: none;
        margin: 0;
        padding: 0;
        box-shadow: none;
        overflow: visible;
      }

      .ebd-print-brand-row {
        flex-direction: row;
        align-items: flex-start;
        justify-content: space-between;
      }

      .ebd-print-lesson-row {
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: end;
      }

      .ebd-print-header {
        break-inside: avoid;
      }

      .ebd-print-header, .ebd-print-flow h3, .ebd-print-subheading {
        break-after: avoid;
      }

      .ebd-print-watermark {
        position: fixed;
      }

      .ebd-print-flow {
        overflow-wrap: anywhere;
      }

      .ebd-print-flow > section {
        margin-block-end: 2.6mm;
      }

      .ebd-print-flow > section:last-child {
        margin-block-end: 0;
      }

      .ebd-print-flow > section:has(> div:empty) {
        display: none;
      }

      .ebd-print-flow > section > div > :not(:last-child) {
        margin-block-end: 2.5px;
      }

      .ebd-print-flow li:not(:last-child) {
        margin-block-end: 0.5px;
      }

      .ebd-print-flow h3 {
        font-size: 12.5pt;
        line-height: 1.2;
      }

      .ebd-print-flow p, .ebd-print-flow li {
        font-size: 10.25pt;
        line-height: 1.245;
        orphans: 2;
        widows: 2;
      }

      .ebd-print-flow .ebd-print-subheading {
        font-size: 8.5pt;
      }

      .ebd-print-flow a {
        color: inherit;
        text-decoration: none;
      }
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: printStyles }} />

      <main className="ebd-print-root min-h-screen bg-[#efeae2] px-4 py-6 md:px-6 md:py-10">
        <EbdPrintControls
          title={title}
          backHref={backHref}
          alternateHref={alternateHref}
          alternateLabel={alternateLabel}
        />
        {children}
      </main>
    </>
  );
}

export function EbdPrintSheet({
  modeLabel,
  classeInfo,
  trimestreLabel,
  licao,
  children,
}: EbdPrintSheetProps) {
  return (
    <article className="ebd-print-sheet relative mx-auto max-w-[190mm] bg-white px-5 py-5 text-[#333] shadow-[0_18px_48px_rgba(0,0,0,0.08)]">
      <div className="ebd-print-watermark pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]">
        <Image
          src={EBD_PRINT_BRANDING.logoSrc}
          alt=""
          width={220}
          height={220}
          aria-hidden="true"
          style={{ width: 220, height: 220 }}
        />
      </div>

      <div className="relative z-[1]">
        <header className="ebd-print-header border-b border-black/10 pb-2.5">
          <div className="ebd-print-brand-row flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-2.5">
              <Image
                src={EBD_PRINT_BRANDING.logoSrc}
                alt="Logo da igreja"
                width={42}
                height={42}
                style={{ width: 42, height: 42 }}
              />
              <div>
                <p className="font-script text-[1.42rem] leading-none text-[#212121]">
                  {EBD_PRINT_BRANDING.scriptName}
                </p>
                <p className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-text-accent">
                  {EBD_PRINT_BRANDING.subtitle}
                </p>
              </div>
            </div>

            <div className="self-start text-[8.5px] font-bold uppercase tracking-[0.22em] text-[#ef5350]">
              {modeLabel}
            </div>
          </div>

          <div className="ebd-print-lesson-row mt-2.5 grid gap-2 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-[8.5px] font-bold uppercase tracking-[0.24em] text-[#ef5350]">
                {classeInfo.label} · {trimestreLabel}
              </p>
              <h2 className="mt-1 font-acme text-[1.32rem] leading-tight tracking-wide text-[#212121]">
                Lição {licao.numero} · {licao.titulo}
              </h2>
            </div>

            <div className="text-right">
              <p className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-text-accent">
                Data da lição
              </p>
              <p className="mt-0.5 text-[10px] font-semibold text-[#212121]">
                {formatEbdDate(licao.data)}
              </p>
            </div>
          </div>
        </header>

        <div className="ebd-print-flow mt-3">
          {children}
        </div>

        <footer className="ebd-print-footer mt-5 border-t border-black/10 pt-2 text-[8px] leading-relaxed text-[#666]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p>{EBD_PRINT_BRANDING.officialName}</p>
              <p>{EBD_PRINT_BRANDING.addressLine}</p>
              <p>{EBD_PRINT_BRANDING.phone}</p>
            </div>

            <div className="text-right">
              <p className="font-semibold uppercase tracking-[0.18em] text-text-accent">
                Material da lição
              </p>
            </div>
          </div>
        </footer>
      </div>
    </article>
  );
}
