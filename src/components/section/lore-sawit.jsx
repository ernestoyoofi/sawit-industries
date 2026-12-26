"use client";

import LabelContent from "../content/label";
import PalmFruit3D from "../content/palm-fruit-3d";

function Annotation({ className = "", lineClassName = "", children }) {
  return (
    <div className={`absolute z-10 hidden max-w-[240px] lg:block ${className}`}>
      <div className="pointer-events-none flex items-center">
        <span className="block h-px flex-1 bg-neutral-400" />
        <span className="block size-1.5 shrink-0 rounded-full bg-[#fffa00]" />
      </div>
      <div className={lineClassName}>{children}</div>
    </div>
  );
}

export default function LoreSawit() {
  return (
    <section id="lore" className="select-none w-full">
      <div className="w-full min-h-[600px] max-w-[1400px] m-auto py-20 px-5 md:flex items-stretch">
        <div className="w-full md:w-[390px] flex flex-col justify-between md:pr-4">
          <LabelContent title="Lore Sawit" color="white" />
          <span className="max-md:hidden font-mono text-neutral-300 text-sm uppercase">
            Log: Sawit_Lore
          </span>
        </div>
        <div className="w-full text-white">
          <h2 className="font-mono font-bold text-neutral-100 uppercase text-base md:text-2xl">
            {`SYLOGICAL_SAWIT // THE GOLDEN BUNCH`}
          </h2>

          <div className="relative mt-4 h-[420px] w-full bg-neutral-900/60 md:h-[500px]">
            <PalmFruit3D />
            <span className="absolute top-2 left-2 bg-[#fffa00] px-2 py-0.5 font-mono text-[11px] font-bold text-neutral-900 uppercase">
              {"Asset // Tandan-01"}
            </span>
            <span className="absolute bottom-2 left-2 font-mono text-[11px] text-neutral-400 uppercase">
              {"Drag up/down to tilt"}
            </span>

            {/* Desktop annotations pointing at the model */}
            <Annotation className="top-[6%] left-3 w-[230px]">
              <p className="mt-2 font-mono text-xs font-bold text-[#fffa00] uppercase">
                {"[ SYM-01 // Color Doctrine ]"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                The crimson-to-amber gradient is a charge indicator: ripe cells
                glow red-orange, ready for extraction.
              </p>
            </Annotation>
            <Annotation className="top-[30%] right-3 w-[230px]">
              <p className="mt-2 font-mono text-xs font-bold text-[#fffa00] uppercase">
                {"[ SYM-02 // The Throne ]"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                The dark core every drupe hangs from — the vault's center, never
                harvested, only guarded.
              </p>
            </Annotation>
            <Annotation className="bottom-[10%] left-3 w-[230px]">
              <p className="mt-2 font-mono text-xs font-bold text-[#fffa00] uppercase">
                {"[ SYM-03 // Undecoded Cells ]"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                Rare green-tipped drupes near the base are sealed cells,
                forbidden to cut before they ripen on their own.
              </p>
            </Annotation>
            <Annotation className="right-3 bottom-[34%] w-[230px]">
              <p className="mt-2 font-mono text-xs font-bold text-[#fffa00] uppercase">
                {"[ SYM-04 // Relic Protocol ]"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                The first bunch of Sector-A1 was never processed — it hangs
                preserved as the estate's founding relic.
              </p>
            </Annotation>
          </div>

          {/* Mobile / tablet: the meaning goes below the model */}
          <div className="lg:hidden">
            <small className="block w-full mt-8 font-semibold font-mono">{`[ TYPE: SYMBOLIC_CORE ]`}</small>
            <p className="mt-1.5 text-neutral-200">
              Estate doctrine says a sawit bunch is not a fruit — it is a{" "}
              <b>sealed vault grown by the plantation itself</b>. Each drupe is
              an independent energy cell packed around a dark core the old
              harvesters called the <i>Throne</i>: the bunch is the estate's
              battery, treasury, and founding charter in one structure.
            </p>
            <small className="block w-full mt-4.5 font-semibold font-mono">{`[ TYPE: COLOR_DOCTRINE ]`}</small>
            <p className="mt-1.5 text-neutral-200">
              The crimson-to-amber gradient is read as a{" "}
              <b>charge-level indicator</b> — crimson means fully charged, while
              rare green-tipped drupes are <i>undecoded cells</i> that must
              ripen on their own terms before harvest.
            </p>
            <small className="block w-full mt-4.5 font-semibold font-mono">{`[ TYPE: RELIC_PROTOCOL ]`}</small>
            <p className="mt-1.5 text-neutral-200">
              The first bunch ever harvested in Sector-A1 was never processed.
              It hangs preserved as the <b>Golden Bunch</b>, under the founding
              law:{" "}
              <i>
                everything the estate will ever become already hangs inside a
                single bunch.
              </i>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
