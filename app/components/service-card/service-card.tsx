type Props = {
  title: string;
  description: string;
  highlighted?: boolean;
};

export default function ServiceCard({
  title,
  description,
  highlighted,
}: Props) {
  return (
    <div
      className={`rounded-2xl p-8 ${
        highlighted
          ? "border border-primary"
          : "bg-muted"
      }`}
    >
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
