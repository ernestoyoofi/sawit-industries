"use client";

import LabelContent from "@/components/content/label";
import Indonesia from "@react-map/indonesia";
import { useEffect, useRef, useState } from "react";
import BlinkingEffect from "../effect/blinking";
import axios from "axios";
import playingEffect from "@/lib/browser/effect";

export default function MapOfSawitDistribution() {
  const [selected, setSelected] = useState(null);
  const idRequest = useRef();
  const [showCompany, setShowCompany] = useState({
    loading: true,
    err: null,
    data: {},
  });

  const handleSelect = (regional) => {
    playingEffect("/assets/audio/clicked.mp3");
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

  const requestAPI = async ({ page = 1 } = {}) => {
    if (!selected) return;
    // URL Build
    const urlEndpoint = new URL("/api/get-company", location.origin)
    urlEndpoint.searchParams.set("location", String(selected.query || ""))
    urlEndpoint.searchParams.set("page", String(page || ""))
    // Request
    const requestID = crypto.randomUUID()
    try {
      idRequest.current = requestID
      setShowCompany({
        loading: true,
        err: null,
        data: {}
      })
      const fetching = await axios.get(urlEndpoint)
      if (idRequest.current === requestID) {
        setShowCompany({
          err: null,
          loading: false,
          data: {
            list: fetching.data.data,
            is_next: fetching.data.is_next,
            query: fetching.data.query
          }
        })
      }
    } catch (e) {
      if (idRequest.current === requestID) {
        setShowCompany({
          loading: false,
          err: String(e.message || "Unknowing"),
          data: {}
        })
      }
    }
  }

  useEffect(() => {
    requestAPI();
  }, [selected, idRequest])

  return (
    <section id="map" className="w-full select-none">
      <div className="w-full max-w-[1400px] m-auto px-5 py-10">
        <LabelContent title="Map of Sawit Distribution" />
        <p className="mt-1 text-neutral-500 text-sm">Interaction section!</p>
        <Indonesia
          className="w-full mt-10"
          size="auto"
          type="select-single"
          strokeColor="#adadad"
          mapColor="#ededed"
          hoverColor="#fffc52"
          selectColor="#fffa00"
          onSelect={handleSelect}
        />
      </div>
      <div className="w-full max-w-[1400px] m-auto px-5 py-10 pt-2">
        {!selected && (
          <div className="w-full md:flex">
            <div className="w-[390px] max-md:w-full flex flex-col justify-between pb-2">
              <div className="w-full md:pr-4">
                <LabelContent title={
                  <BlinkingEffect>
                    {"Select Area!"}
                  </BlinkingEffect>
                } />
                <p className="mt-1 text-neutral-500 text-sm">The data comes from <b>petahutan.fwi.or.id</b></p>
              </div>
            </div>
            <div className="w-full mt-5 flex py-20 px-5 items-center justify-center bg-neutral-100 text-neutral-600">
              <p className="text-center">
                Select an area by clicking on the map to see which companies are
                located there.
              </p>
            </div>
          </div>
        )}
        {selected && (
          <div className="w-full md:flex">
            <div className="w-[390px] max-md:w-full flex flex-col justify-between pb-2 md:pr-4">
              <div className="w-full">
                <LabelContent title={
                  <BlinkingEffect updateTrigger={selected.query}>
                    {`Area ${selected.query}`}
                  </BlinkingEffect>
                } />
                <p className="mt-1 text-neutral-500 text-sm">The data comes from <b>petahutan.fwi.or.id</b></p>
              </div>
              <span className="max-md:hidden font-mono text-neutral-600 text-sm uppercase">Location: LHN-02 / Company_Area</span>
            </div>
            <div className="relative w-full min-h-[490px] max-md:mt-5 flex items-stretch justify-center">
              <div className="flex-1 flex items-start bg-neutral-100 p-4">
                {/* Loading */}
                {showCompany.loading && (
                  <div className="w-full h-[490px] flex py-10 px-3.5 items-center justify-center font-bold text-neutral-700">
                    <p className="text-center">Loading...</p>
                  </div>
                )}
                {/* Error */}
                {showCompany.err && (
                  <div className="w-full h-[490px] flex py-10 px-3.5 items-center justify-center font-bold text-red-500">
                    <p className="text-center">{`// Error: ${showCompany.err}`}</p>
                  </div>
                )}
                {/* No Data */}
                {(!showCompany.loading && !showCompany.err && !showCompany?.data?.list?.[0]) && (
                  <div className="w-full h-[490px] flex py-10 px-3.5 items-center justify-center font-bold text-red-500">
                    <p className="text-center">{`// No Company Found`}</p>
                  </div>
                )}
                {/* Card Data */}
                {(!showCompany.loading && !showCompany.err && showCompany?.data?.list?.[0]) && (
                  <div className="w-full h-auto flex flex-wrap">
                    {showCompany.data.list.map((item, index) => (
                      <div key={index} className="w-full md:w-1/2 p-2 px-3.5">
                        <p className="font-bold w-full flex items-start justify-between">{item.company} <span className="text-xs text-neutral-700 mt-1 pl-2">{`#${item.id}`}</span></p>
                        <p className="text-xs text-neutral-700">{item.group ? `From group: ${item.group}` : "No group"}</p>
                        <div className="w-full mt-2 flex gap-2 justify-start items-center">
                          <a href={item.read} target="_blank" rel="noopener noreferrer" className="text-center text-xs text-yellow-500 underline">More Intel</a>
                          <a href={`https://www.google.com/search?q=${item.company}%20Perkebunan%20Sawit`} target="_blank" rel="noopener noreferrer" className="text-center text-xs text-yellow-500 underline">Search On Google</a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="bg-[#fffa00] w-[60px] md:w-[90px] flex items-start justify-start p-3">
                <p
                  className="absolute text-base md:text-2xl font-bold uppercase"
                  style={{ writingMode: "vertical-rl" }}
                >Companies with sawit areas</p>
                <div className="w-[8px] md:w-[13px] h-full bg-white" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
