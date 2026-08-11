import Breadcrumbs, { type Crumb } from "@/components/ui/Breadcrumbs";
import { cx } from "@/lib/utils";

type Props = {
  /** the page H1 */
  title: string;
  /** one short supporting sentence — optional */
  body?: string;
  /** 3:1 banner image shown from `lg` up (desktop) */
  image: string;
  /** portrait-cropped banner shown below `lg`; falls back to `image` if omitted */
  mobileImage?: string;
  breadcrumbs: Crumb[];
  className?: string;
};

/**
 * Inner-page banner: a 3:1 image ground under the brand gradient, with the
 * breadcrumb trail, H1 and one line of copy. No eyebrow — that pattern is
 * reserved for sections inside the page.
 *
 * The 3:1 ratio is expressed as a clamped *minimum* height (33.33vw) rather
 * than a hard aspect box, matching the Hero: identical geometry whenever the
 * copy fits, but the banner grows instead of clipping a long heading. Below
 * 960px a true 3:1 would be ~130px tall, so the mobile band gets its own
 * height.
 */
export default function PageHero({
  title,
  body,
  image,
  mobileImage,
  breadcrumbs,
  className,
}: Props) {
  return (
    <section id="top" className={cx("-mt-21", className)}>
      <div className="relative isolate flex min-h-[clamp(380px,78vw,460px)] flex-col overflow-hidden bg-secondary-700 lg:min-h-[clamp(360px,33.33vw,520px)]">
        {/* parallax lives on the wrapper — ScrollFx writes an inline transform,
            which would otherwise wipe the image's own scale */}
        <span
          aria-hidden
          data-parallax="0.08"
          className="absolute inset-0 -z-10 block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mobileImage ?? image}
            alt=""
            className={cx(
              "size-full scale-110 object-cover",
              mobileImage && "lg:hidden",
            )}
          />
          {mobileImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt=""
              className="hidden size-full scale-110 object-cover lg:block"
            />
          )}
        </span>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-b from-secondary-700/95 via-secondary-700/80 to-secondary-700/70 lg:bg-linear-to-r lg:from-secondary-700/96 lg:via-secondary-700/80 lg:to-primary-700/45"
        />
        <div aria-hidden className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <span
            data-parallax="0.16"
            className="absolute -top-32 -right-16 size-[420px] rounded-full bg-primary opacity-35 blur-[80px]"
          />
          <span
            data-parallax="0.24"
            className="absolute -bottom-40 left-[6%] size-[340px] rounded-full bg-glow-mint opacity-20 blur-[80px]"
          />
        </div>

        <div className="container-x relative flex grow flex-col justify-end pt-28 pb-12 lg:justify-center lg:pt-24 lg:pb-16">
          <div className="hero-stagger max-w-[720px]">
            <Breadcrumbs items={breadcrumbs} className="mb-5" />
            <h1 className="text-[clamp(2.1rem,4.3vw,3.4rem)] text-white">
              {title}
            </h1>
            {body && (
              <p className="mt-4 max-w-[58ch] text-[1.02rem] leading-[1.7] text-white/80 lg:text-[1.08rem]">
                {body}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
