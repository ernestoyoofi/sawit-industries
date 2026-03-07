import LoadingContent from "../content/loading";
import AdsBlockerDetector from "./ads-blocker-detected";

export default function Root({ children }) {
  return (
    <>
      <AdsBlockerDetector />
      <LoadingContent />
      {children}
    </>
  );
}
