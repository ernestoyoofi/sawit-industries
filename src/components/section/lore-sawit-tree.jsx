"use client";

import LabelContent from "../content/label";

export default function LoreSawitTree() {
  return (
    <section className="w-full">
      <div className="w-full min-h-[600px] max-w-[1400px] m-auto py-20 px-5 md:flex items-stretch">
        <div className="w-[390px] flex flex-col justify-between md:pr-4">
          <LabelContent title="Lore Sawit Tree" color="white" />
          <span className="max-md:hidden font-mono text-neutral-300 text-sm uppercase">Log: Sawit_Lore</span>
        </div>
        <div className="w-full h-full text-white">
          <p>No Info Lore Right Now..., Just Waiting New Update</p>
        </div>
      </div>
    </section>
  );
}