"use client";

import { useState } from "react";
import type { DinosaurPageDictionary } from "@/i18n/types";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SauropodIllustration } from "@/components/ui/SauropodIllustration";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface SkeletonExplorerSectionProps {
  content: DinosaurPageDictionary["skeleton"];
}

export function SkeletonExplorerSection({
  content,
}: SkeletonExplorerSectionProps) {
  const [viewMode, setViewMode] = useState(1); // 0: Skeleton, 1: Life Model, 2: Overlay
  const [showFoundOnly, setShowFoundOnly] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [selectedBoneId, setSelectedBoneId] = useState(
    content.bones[2]?.id ?? content.bones[0].id
  );
  const [activeThumb, setActiveThumb] = useState(0);

  const selectedIndex = content.bones.findIndex((b) => b.id === selectedBoneId);
  const activeBone = content.bones[selectedIndex] ?? content.bones[0];

  const handleNext = () => {
    const nextIdx = (selectedIndex + 1) % content.bones.length;
    setSelectedBoneId(content.bones[nextIdx].id);
    setActiveThumb(0);
  };

  const imageFilterClass =
    viewMode === 0
      ? "grayscale contrast-125 opacity-80"
      : viewMode === 2
        ? "sepia-[.35] contrast-110"
        : "";

  return (
    <section
      id="skeleton"
      className="border-b border-cm-border bg-cm-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index={content.index}
          title={content.title}
          rightSlot={
            <p className="max-w-xs text-xs leading-relaxed text-cm-text-muted sm:text-right">
              {content.instruction}
            </p>
          }
        />

        {/* Controls Bar */}
        <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* View Mode Segmented Pills */}
          <div
            role="tablist"
            aria-label="View mode"
            className="inline-flex w-fit rounded-full border border-cm-border bg-cm-surface-alt/70 p-1 text-xs font-semibold"
          >
            {content.viewModes.map((mode, idx) => (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={viewMode === idx}
                onClick={() => setViewMode(idx)}
                className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                  viewMode === idx
                    ? "bg-white text-cm-text shadow-xs"
                    : "text-cm-text-muted hover:text-cm-text"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Toggle Switches */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-cm-text-muted">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showFoundOnly}
                onChange={(e) => setShowFoundOnly(e.target.checked)}
                className="h-3.5 w-3.5 accent-cm-accent"
              />
              <span>{content.toggleFoundOnly}</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="h-3.5 w-3.5 accent-cm-accent"
              />
              <span>{content.toggleGrid}</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showPins}
                onChange={(e) => setShowPins(e.target.checked)}
                className="h-3.5 w-3.5 accent-cm-accent"
              />
              <span>{content.togglePins}</span>
            </label>
          </div>
        </div>

        {/* Main Interactive Stage Card */}
        <div className="mt-5 grid gap-6 rounded-2xl border border-cm-border bg-white p-4 shadow-xs sm:p-6 lg:grid-cols-12">
          {/* Left Interactive Dinosaur Canvas */}
          <div
            className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-cm-border/60 bg-cm-bg/60 p-4 sm:p-6 lg:col-span-8 ${
              showGrid ? "bg-journal-grid" : ""
            }`}
          >
            <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-cm-text-muted">
              <span>SPECIMEN PY01 · {activeBone.code}</span>
              <span>{content.viewModes[viewMode]}</span>
            </div>

            <div className="relative my-6 w-full">
              <SauropodIllustration
                imageClassName={`transition-all duration-300 ${imageFilterClass}`}
              />

              {/* Clickable Anatomical Hotspot Pins */}
              {showPins
                ? content.bones.map((bone) => {
                    const isSelected = bone.id === activeBone.id;
                    return (
                      <button
                        key={bone.id}
                        type="button"
                        onClick={() => {
                          setSelectedBoneId(bone.id);
                          setActiveThumb(0);
                        }}
                        aria-label={`${bone.number} ${bone.title}`}
                        style={{
                          left: `${bone.xPercent}%`,
                          top: `${bone.yPercent}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] font-bold transition-transform cursor-pointer sm:h-7 sm:w-7 ${
                          isSelected
                            ? "z-20 scale-115 bg-cm-accent text-white ring-4 ring-cm-accent/25"
                            : "z-10 border border-cm-text/40 bg-white/95 text-cm-text hover:scale-110 hover:border-cm-accent hover:text-cm-accent"
                        }`}
                      >
                        {Number(bone.number)}
                      </button>
                    );
                  })
                : null}
            </div>

            {/* Bottom scale bar */}
            <div className="flex items-center gap-2 font-mono text-[10px] text-cm-text-muted">
              <span className="block h-px w-12 bg-cm-text/60" />
              <span>1 m</span>
            </div>
          </div>

          {/* Right Bone Detail Inspector Panel */}
          <aside className="flex flex-col justify-between rounded-xl border border-cm-border bg-cm-bg/50 p-4 sm:p-5 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] text-cm-text-muted">
                <span>
                  {activeBone.number} /{" "}
                  {String(content.bones.length).padStart(2, "0")}
                </span>
                <span className="font-semibold text-cm-accent">
                  {activeBone.code}
                </span>
              </div>

              <h3 className="mt-2 text-xl leading-snug font-extrabold text-cm-text">
                {activeBone.title}
              </h3>
              <p className="font-mono text-[10px] tracking-wider text-cm-text-muted uppercase">
                {activeBone.scientificName}
              </p>

              {/* Main Bone Photo */}
              <div className="mt-4">
                <MediaPlaceholder
                  aspectClass="aspect-[16/10]"
                  caption={`${content.photoCaption} (${activeBone.code})`}
                />
              </div>

              {/* 4 Mini Thumbnail Selectors */}
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((thumbIdx) => (
                  <button
                    key={thumbIdx}
                    type="button"
                    onClick={() => setActiveThumb(thumbIdx)}
                    aria-label={`View angle ${thumbIdx + 1}`}
                    className={`aspect-square rounded-lg border bg-cm-surface-alt/70 font-mono text-[9px] text-cm-text-muted transition-colors cursor-pointer ${
                      activeThumb === thumbIdx
                        ? "border-cm-accent ring-1 ring-cm-accent"
                        : "border-cm-border hover:border-cm-accent/60"
                    }`}
                  >
                    {thumbIdx + 1}
                  </button>
                ))}
              </div>

              {/* Metadata Rows */}
              <dl className="mt-4 divide-y divide-cm-border/80 border-y border-cm-border/80 text-xs">
                <div className="flex items-center justify-between py-2">
                  <dt className="text-cm-text-muted">{content.countLabel}</dt>
                  <dd className="font-mono font-semibold text-cm-text">
                    {activeBone.count}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2">
                  <dt className="text-cm-text-muted">{content.codeLabel}</dt>
                  <dd className="font-mono font-semibold text-cm-text">
                    {activeBone.code}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2">
                  <dt className="text-cm-text-muted">{content.statusLabel}</dt>
                  <dd className="font-semibold text-cm-accent">
                    {activeBone.status}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setViewMode((prev) => (prev + 1) % 3)}
                className="flex-1 rounded-full border border-cm-text/30 bg-white px-4 py-2 text-xs font-semibold text-cm-text transition-colors hover:border-cm-accent hover:text-cm-accent cursor-pointer"
              >
                {content.cta3d}
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 rounded-full bg-cm-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cm-accent-hover cursor-pointer"
              >
                {content.ctaNext}
              </button>
            </div>
          </aside>
        </div>

        {/* Bottom Quick-Select Bone Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
          <span className="mr-1 text-cm-text-muted">{content.filterLabel}</span>
          {content.bones.map((bone) => {
            const isSelected = bone.id === activeBone.id;
            return (
              <button
                key={bone.id}
                type="button"
                onClick={() => {
                  setSelectedBoneId(bone.id);
                  setActiveThumb(0);
                }}
                className={`rounded-full px-3 py-1 font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-cm-dark text-white"
                    : "border border-cm-border bg-white text-cm-text-muted hover:border-cm-accent hover:text-cm-text"
                }`}
              >
                {bone.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
