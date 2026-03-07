"use client";

import ContureIcon from "@/icon/conture";
import LabelContent from "./label";

export default function WaitingProject() {
  return (
    <div className="relative w-full h-dvh overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-dvh flex items-center justify-center duration-800 ease-in-out">
        <div className="relative w-full flex justify-center items-center">
          <ContureIcon className="max-md:hidden w-full h-full object-cover block opacity-40" />
          <div className="absolute w-full h-full bg-linear-65 from-45% from-white to-transparent" />
        </div>
        <div className="absolute top-0 left-0 w-full h-dvh flex items-center justify-center">
          <div className="flex max-md:flex-col items-center justify-center w-full max-w-[890px] px-3.5">
            <div className="max-md:hidden w-[300px] h-[500px] overflow-hidden flex bg-[#fffa00]">
              <div className="w-[50px] p-3.5">
                <p
                  className="text-[12px] font-bold uppercase"
                  style={{ writingMode: "vertical-rl" }}
                >
                  CEO of Palm Oil Industry in Indonesia
                </p>
              </div>
              <img
                src={"https://i.imgur.com/yD16n3N.gif"}
                alt="Prabowo walking"
                width={300}
                height={400}
                className="w-full h-full object-cover block"
                loading="eager"
              />
            </div>
            <div className="max-md:w-full w-[calc(100%-300px)] pl-4">
              <LabelContent
                title={
                  <>
                    This project is
                    <b className="bg-[#fffa00] px-1.5">still ongoing!</b>
                  </>
                }
              />
              <p className="text-neutral-700 mt-7">
                Keep in mind, this is <b>not a serious project</b>. It is simply
                creating <b>a UI/UX design about palm oil (sawit)</b> and
                providing <b>information about what palm oil</b> is and{" "}
                <b>
                  related news from the infosawit.com and sawitindonesia.com
                  websites
                </b>
                .
              </p>
              <p className="text-neutral-700 mt-2">
                This project is intended as <b>a joke</b>, not a serious endeavor.
                The primary <b>design inspiration</b> comes from the game{" "}
                <a
                  href="https://endfield.gryphline.com/en-us"
                  target="_blank"
                  className="cursor-pointer underline"
                >
                  <b>Arknight Endfield</b>
                </a>
                , which is set in an <b>industrial context</b>. This project is a
                playful take on that game's theme,{" "}
                <b>applied to the palm oil industry in Indonesia</b>.
              </p>
              <p className="text-neutral-700 mt-2">
                <b>Thanks for visiting! :3</b>, Stay tuned for further updates
                from the project owner, and{" "}
                <b>
                  this project repository will be made public once the project is
                  completed.
                </b>
              </p>
              <div className="mt-2">
                <a href="https://trakteer.id/ernestoyoofi" target="_blank">
                  <img
                    id="wse-buttons-preview"
                    src="https://edge-cdn.trakteer.id/images/embed/trbtn-red-5.png?v=14-05-2025"
                    height="30"
                    style={{ border: "0px", height: "30px" }}
                    alt="Trakteer Saya"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
