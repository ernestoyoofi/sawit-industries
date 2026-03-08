"use client";

import LabelContent from "../content/label";

export default function LoreSawit() {
  return (
    <section className="select-none w-full">
      <div className="w-full min-h-[600px] max-w-[1400px] m-auto py-20 px-5 md:flex items-stretch">
        <div className="w-full md:w-[390px] flex flex-col justify-between md:pr-4">
          <LabelContent title="Lore Sawit" color="white" />
          <span className="max-md:hidden font-mono text-neutral-300 text-sm uppercase">Log: Sawit_Lore</span>
        </div>
        <div className="w-full text-white flex items-center justify-center">
          <p className="text-center font-mono text-red-500">{`// 3D Model Not Found!`}</p>
        </div>
      </div>
    </section>
  );
}