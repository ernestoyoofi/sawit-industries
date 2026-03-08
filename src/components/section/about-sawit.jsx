"use client";

import LabelContent from "../content/label";

export default function AboutSawit() {
  return (
    <section className="select-none w-full">
      <div className="w-full min-h-[600px] max-w-[1400px] m-auto py-20 px-5 md:flex flex-row-reverse items-stretch">
        <div className="w-full md:w-[390px] flex flex-col justify-between md:pl-4">
          <LabelContent title="About Sawit" color="white" />
          <span className="max-md:hidden font-mono text-neutral-300 text-sm uppercase">LOG: BIOLOGICAL_ANALYSIS</span>
        </div>
        <div className="w-full h-full text-white">
          <h2 className="font-mono font-bold text-neutral-100 uppercase text-base md:text-2xl">{`DATA_LOG // BIOLOGICAL_ASSET_ANALYSIS`}</h2>
          <small className="block w-full mt-4.5 font-semibold font-mono">{`[ TYPE: RESOURCE_INFO ]`}</small>
          <p className="mt-1.5 text-neutral-200">Elaeis Guineensis, operationally classified within the <b>Sawit Industries framework as a High-Yield Energy Resource</b>, serves as the primary biological backbone of Sector-A1's economic stability. Beyond its status as a mere agricultural commodity, this asset represents a pinnacle of natural efficiency, capable of converting solar intake into high-density lipid compounds with unparalleled precision. In our integrated ecosystem, it is the <b>fundamental driver of national resource security</b>.</p>
          <small className="block w-full mt-4.5 font-semibold font-mono">{`[ TYPE: SPATIAL_METRICS ]`}</small>
          <p className="mt-1.5 text-neutral-200">From a spatial optimization perspective, the oil palm stands as the most land-efficient vegetable oil unit currently deployed globally. Compared to alternative lipid sources such as soybean or rapeseed, an operational hectare within the <b>Endfield Estate</b> produces up to five times the output while maintaining a significantly smaller territorial footprint. This high-density yield protocol ensures maximum resource extraction with minimal environmental displacement, aligning with our core mission of strategic industrialization.</p>
          <small className="block w-full mt-4.5 font-semibold font-mono">{`[ TYPE: SYNTHESIS_LOG ]`}</small>
          <p className="mt-1.5 text-neutral-200">The transition from raw Fresh Fruit Bunches (FFB) to refined output marks the critical phase of <b>Downstream Synthesis</b>. Through advanced processing protocols, these biological assets are synthesized into diverse derivatives, ranging from Crude Palm Oil (CPO) for global food chains to high-grade Biofuels for renewable energy infrastructure. By maintaining a closed-loop system, we ensure that every byproduct is re-integrated into the production cycle, securing the future of the archipelago's "Green Gold" through total operational excellence.</p>
          <small className="block w-full mt-4.5 font-semibold font-mono">{`[ TYPE: MISSION_DIRECTIVE ]`}</small>
          <p className="mt-1.5 text-neutral-200">As the cornerstone of national industrial evolution, the management of this asset under the <b>Sawit Industries</b> banner prioritizes data transparency and long-term sustainability. Through precision mapping and rigorous sector monitoring, we ensure that the sovereignty of our natural resources remains uncompromised. This is a strategic mission to secure global supply chains while accelerating the next generation of downstream innovation within the <b>Endfield</b> operational theater.</p>
        </div>
      </div>
    </section>
  );
}