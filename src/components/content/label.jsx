import LabelContentIcon from "@/icon/label-content";

export default function LabelContent({ title, color = "black" }) {
  return (
    <div>
      <LabelContentIcon width={80} height={30} />
      <h3 className="text-2xl font-bold mt-1.5 uppercase" style={{ color: color }}>{title}</h3>
    </div>
  );
}
