"use client";

import { BoxIcon, ExternalLinkIcon, LinkIcon } from "lucide-react";
import SawitIcon from "@/icon/sawit-icon";

const otherLinking = [
  {
    href: "https://endfield.gryphline.com/en-us",
    label: "Inspiration: Arknights Endfield",
  },
  {
    href: "https://www.facebook.com/groups/1827706187538082/permalink/3935902146718465/",
    label: "Motivation: Meme Post",
  },
  {
    href: "https://github.com/ernestoyoofi/sawit-industries",
    label: "Repositories Project",
  },
];
const resourceData = [
  { href: "https://www.infosawit.com", label: "News: Infosawit" },
  { href: "https://sawitindonesia.com", label: "News: Sawitindonesia" },
  { href: "https://petahutan.fwi.or.id", label: "Map: Peta Hutan - WFI" },
];

export default function FooterMeta() {
  return (
    <footer className="select-none w-full bg-neutral-900 text-white py-10">
      <div className="w-full max-w-[1400px] m-auto flex flex-wrap pb-7">
        <div className="w-full xl:w-[calc(100%-700px)] p-2 px-5">
          <SawitIcon width={70} height={70} />
          <h2 className="mt-2 text-xl font-semibold text-neutral-100">
            Sawit Industries: Endfield Estate
          </h2>
          <p className="text-neutral-200">
            Sector-A1: Operational Excellence in Palm Oil Industrialization &
            Downstream Synthesis.
          </p>
        </div>
        <div className="w-full max-xl:mt-3.5 md:w-1/2 xl:w-[350px] p-2 px-5">
          <LinkIcon size={24} />
          <h4 className="block w-full mt-2.5 text-xl font-bold">
            Other Linking
          </h4>
          <ul className="text-neutral-200 font-mono text-sm mt-3">
            {otherLinking.map((items, key) => (
              <li key={key} className="my-1.5">
                <a
                  href={items.href}
                  target="_blank"
                  className="flex items-center hover:underline"
                >
                  {items.label}{" "}
                  <ExternalLinkIcon size={12} className="ml-1.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full max-xl:mt-3.5 md:w-1/2 xl:w-[350px] p-2 px-5">
          <BoxIcon size={24} />
          <h4 className="block w-full mt-2.5 text-xl font-bold">
            Resource Data
          </h4>
          <ul className="text-neutral-200 font-mono text-sm mt-3">
            {resourceData.map((items, key) => (
              <li key={key} className="my-1.5">
                <a
                  href={items.href}
                  target="_blank"
                  className="flex items-center hover:underline"
                >
                  {items.label}{" "}
                  <ExternalLinkIcon size={12} className="ml-1.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-neutral-700 border-t" />
      <div className="w-full max-w-[1400px] m-auto pt-10 px-5 flex flex-wrap text-sm text-center justify-center text-neutral-200">
        <p className="mx-1.5">
          All interaction data comes from the original data collected, and the
          design of this website is inspired by Arknights Endfield.
        </p>
      </div>
    </footer>
  );
}
