import "@/app/studio-motion.css";

const layers = { hero: 3, build: 3, train: 7, manage: 3 };

export default function StudioModel({ name }: { name: keyof typeof layers }) {
  return (
    <span className="rf-model" aria-hidden>
      {Array.from({ length: layers[name] }, (_, i) => (
        <img
          key={i}
          className={`rf-${name}${i}`}
          src={`/studio/${name}${i}.webp`}
          loading={name === "hero" ? "eager" : "lazy"}
          fetchPriority={name === "hero" ? "high" : "auto"}
          width={name === "hero" ? 1080 : 620}
          height={name === "hero" ? 1080 : 620}
          alt=""
        />
      ))}
    </span>
  );
}
