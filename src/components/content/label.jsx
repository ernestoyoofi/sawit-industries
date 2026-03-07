import LabelContentIcon from "@/icon/label-content";

export default function LabelContent({ title }) {
  return (
    <div>
      <LabelContentIcon width={80} height={30} />
      <h3 className="text-3xl font-bold mt-1.5 uppercase">{title}</h3>
    </div>
  );
}
