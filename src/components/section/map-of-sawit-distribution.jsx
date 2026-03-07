"use client";

import LabelContent from "@/components/content/label";
import Indonesia from "@react-map/indonesia";
import { useState } from "react";
import BlinkingEffect from "../effect/blinking";

export default function MapOfSawitDistribution() {
  const [selected, setSelected] = useState(null);
  const [showCompany, setShowCompany] = useState({
    loading: true,
    data: {},
  });

  const handleSelect = (regional) => {
    const mapCollectionArea = {
      context_include: ["utara", "selatan", "barat", "timur", "tengah"],
      label: {
        utara: "north",
        selatan: "south",
        barat: "west",
        timur: "east",
        tengah: "center",
      },
    };

    if (!regional) {
      setSelected(null);
      return;
    }

    // Lowercase Regional
    const regionalStr = regional?.toLowerCase();

    // Reverse Result Map Area
    console.log("Region:", regionalStr);
    if (
      mapCollectionArea.context_include.some((key) => regionalStr.includes(key))
    ) {
      const matchCompass =
        mapCollectionArea.context_include.find((key) =>
          regionalStr.toLowerCase().includes(key.toLowerCase()),
        ) || "";
      const querySearch =
        `${mapCollectionArea.label[matchCompass]} ${regionalStr.replace(matchCompass, "")}`.trim();
      setSelected({
        hit_api_data: `/api/get-company?${new URLSearchParams({
          location: querySearch,
        }).toString()}`,
        query: querySearch,
        heading: regional,
      });
    } else {
      setSelected({
        hit_api_data: `/api/get-company?${new URLSearchParams({
          location: regionalStr,
        }).toString()}`,
        query: regionalStr,
        heading: regional,
      });
    }
  };

  console.log("Result:", selected);

  return (
    <section className="w-full select-none">
      <div className="w-full max-w-7xl m-auto px-5 py-10">
        <LabelContent title="Map of Sawit Distribution" />
        <Indonesia
          className="w-full mt-10"
          size="auto"
          type="select-single"
          strokeColor="#adadad"
          mapColor="#ededed"
          hoverColor="#fffa00"
          selectColor="#e8d500"
          onSelect={handleSelect}
        />
      </div>
      <div className="w-full max-w-7xl m-auto px-5 py-10 pt-2">
        {!selected && (
          <div className="w-full flex items-center justify-center text-neutral-600">
            <p className="text-center">
              Select an area by clicking on the map to see which companies are
              located there.
            </p>
          </div>
        )}
        {selected && (
          <div className="w-full">
            <BlinkingEffect updateTrigger={selected.query}>
              <h2 className="text-2xl font-bold">
                {`Area ${selected.heading}`}
              </h2>
            </BlinkingEffect>
          </div>
        )}
      </div>
    </section>
  );
}
