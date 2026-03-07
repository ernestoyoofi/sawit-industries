"use client";

import { useEffect, useState } from "react";

export default function AdsBlockerDetector() {
  const [adBlockDetected, setAdBlockDetected] = useState(false);

  useEffect(() => {
    const detectAdBlock = async () => {
      const adScriptUrl = "https://cloud.umami.is/script.js";
      try {
        await fetch(adScriptUrl, { method: "HEAD", cache: "no-store" });
        setAdBlockDetected(false);
      } catch (error) {
        setAdBlockDetected(true);
      }
    };
    detectAdBlock();
  }, []);

  return (
    <>
      {adBlockDetected && (
        <div className="fixed top-0 left-0 w-full h-dvh flex flex-col items-center justify-center z-200 bg-white">
          <div className="w-[200px] h-[200px]">
            <img
              src="https://media.tenor.com/Qegac-A_mqsAAAAM/perlica-endfield.gif"
              width={200}
              height={200}
              className="w-full h-full object-cover block"
              alt=""
            />
          </div>
          <div className="w-full max-w-[390px] p-4 mt-2">
            <p>
              Please note that{" "}
              <b>
                this project does not contain any advertisements or anything
                else
              </b>
              , and it{" "}
              <b>
                only requests metrics from your visits for tracking purposes
              </b>
              , pleaseww~ disable your ad blocker...
            </p>
            <p className="mt-2">
              Don't enable ad blocker?, try refresh your browser...
            </p>
          </div>
        </div>
      )}
    </>
  );
}
