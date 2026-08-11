import { cx } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHead({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "dark",
  className,
}: Props) {
  const light = tone === "light";
  return (
    <Reveal
      variant="fade"
      className={cx(
        "mx-auto max-w-[640px] text-center",
        align === "left" && "lg:mx-0 lg:text-left",
        className,
      )}
    >
      <p className={cx("eyebrow mb-4", light && "text-glow-ice")}>{eyebrow}</p>
      <h2
        className={cx(
          "text-[clamp(1.9rem,3vw,2.6rem)]",
          light ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {body && (
        <p
          className={cx(
            "mt-4 text-[1.05rem] leading-[1.7]",
            light ? "text-white/80" : "text-ink-2",
          )}
        >
          {body}
        </p>
      )}
    </Reveal>
  );
}
