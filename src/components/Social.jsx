import { config, ext } from "../config";
import Icon from "./Icon.jsx";

export default function Social() {
  return (
    <section
      id="content"
      className="scroll-mt-20 py-xl md:py-section bg-cream border-b border-border-hairline/70"
    >
      <div className="max-w-[760px] mx-auto px-md md:px-lg flex flex-col items-center">
        <article className="w-full max-w-[640px] p-lg rounded-lg bg-surface border border-border-hairline shadow-sm flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm">
              {config.profile ? (
                <img
                  src={config.profile}
                  alt=""
                  className="w-11 h-11 rounded-full object-cover border border-border-hairline shrink-0"
                />
              ) : (
                <span className="w-11 h-11 rounded-full bg-cream border border-border-hairline shrink-0 inline-flex items-center justify-center font-display text-orange-deep">
                  MI
                </span>
              )}
              <div className="flex flex-col">
                <div className="flex items-center gap-xs">
                  <span className="font-display text-body-md font-semibold text-ink">
                    Mansur Iman
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-ink-muted">
                  @{config.posts.x.handle || config.handle}
                  {config.posts.x.date && ` • ${config.posts.x.date}`}
                </span>
              </div>
            </div>
            <span
              className="w-9 h-9 rounded-full bg-cream border border-border-hairline inline-flex items-center justify-center text-ink shrink-0"
              aria-label="X"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </span>
          </div>
          <p className="font-body text-body-lg text-ink text-pretty">
            {config.posts.x.text}
          </p>
          <div className="pt-md border-t border-border-hairline/70 flex flex-wrap items-center justify-between gap-md">
            <div className="flex items-center gap-md font-mono text-mono-sm text-ink-muted tabular-nums">
              <span className="inline-flex items-center gap-xs">
                <Icon name="chat_bubble_outline" className="text-body-md" />
                <span>{config.posts.x.replies}</span>
              </span>
              <span className="inline-flex items-center gap-xs">
                <Icon name="repeat" className="text-body-md" />
                <span>{config.posts.x.reposts}</span>
              </span>
              <span className="inline-flex items-center gap-xs text-orange-deep">
                <Icon name="favorite" className="text-body-md" />
                <span>{config.posts.x.likes}</span>
              </span>
              <span className="inline-flex items-center gap-xs">
                <Icon name="bar_chart" className="text-body-md" />
                <span>{config.posts.x.views}</span>
              </span>
            </div>
            <a
              {...ext(config.posts.x.url)}
              className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cream/70 hover:bg-cream text-ink backdrop-blur-md border border-ink/70 font-display text-label-md transition-all"
            >
              <span>view all</span>
              <Icon name="arrow_outward" className="text-body-md" />
            </a>
          </div>
        </article>
        <div
          className="py-sm flex justify-center animate-float-arrow"
          aria-hidden="true"
        >
          <svg
            className="w-24 h-20 text-orange-accent"
            viewBox="0 0 110 88"
            fill="none"
          >
            <path
              d="M28 8 C 82 14, 92 48, 54 74"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="animate-dash-flow"
            />
            <path
              d="M64 76 L 52 76 L 56 64"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <article className="w-full max-w-[540px] p-lg rounded-lg bg-surface border border-border-hairline shadow-sm flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm">
              {config.profile ? (
                <img
                  src={config.profile}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover border border-border-hairline shrink-0"
                />
              ) : (
                <span className="w-10 h-10 rounded-full bg-cream border border-border-hairline shrink-0 inline-flex items-center justify-center font-display text-orange-deep">
                  MI
                </span>
              )}
              <div className="flex flex-col">
                <span className="font-display text-body-md font-semibold text-ink">
                  Mansur Iman
                </span>
                <span className="font-mono text-mono-sm text-ink-muted">
                  @{config.posts.tiktok.handle}
                </span>
              </div>
            </div>
            <span className="px-sm py-1 rounded-full bg-cream border border-border-hairline font-mono text-mono-sm uppercase text-orange-deep">
              60S CLIP
            </span>
          </div>
          <div className="flex items-stretch gap-md">
            <div className="flex-1 aspect-[4/5] rounded-md border border-border-hairline p-md flex flex-col justify-between relative overflow-hidden">
              <img
                src="/images/video-short.webp"
                alt="TikTok video thumbnail: Automating client invoicing via WhatsApp"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/70 to-ink/30"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-sm py-1 rounded-full bg-surface/85 backdrop-blur-md border border-border-hairline font-mono text-mono-sm text-ink">
                  {config.posts.tiktok.url ? "TIKTOK" : "COMING SOON"}
                </span>
              </div>
              <div className="relative z-10 flex flex-col items-center justify-center gap-xs text-center my-auto">
                <a
                  {...ext(config.posts.tiktok.video)}
                  aria-label="Watch this video on TikTok"
                  className="w-14 h-14 rounded-full bg-orange-deep/90 hover:bg-orange-deep text-on-orange backdrop-blur-md border border-surface/40 shadow-md inline-flex items-center justify-center"
                >
                  <Icon name="play_arrow" className="text-section-mobile" />
                </a>
              </div>
              <div className="relative z-10 flex flex-col gap-xs">
                <span className="font-display text-title-lg text-surface text-balance">
                  {config.posts.tiktok.title}
                </span>
                <p className="font-body text-label-md text-surface/85">
                  #aiengineering #automation #software
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-end gap-md py-xs font-mono text-mono-sm text-ink-muted tabular-nums">
              <div className="flex flex-col items-center gap-1">
                <span className="w-10 h-10 rounded-full bg-cream border border-border-hairline inline-flex items-center justify-center text-orange-deep">
                  <Icon name="favorite" className="text-body-lg" />
                  <span>{config.posts.tiktok.likes}</span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="w-10 h-10 rounded-full bg-cream border border-border-hairline inline-flex items-center justify-center text-ink">
                  <Icon name="chat_bubble" className="text-body-lg" />
                  <span>{config.posts.tiktok.comments}</span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="w-10 h-10 rounded-full bg-cream border border-border-hairline inline-flex items-center justify-center text-ink">
                  <Icon name="bookmark" className="text-body-lg" />
                  <span>{config.posts.tiktok.saves}</span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="w-10 h-10 rounded-full bg-cream border border-border-hairline inline-flex items-center justify-center text-ink">
                  <Icon name="share" className="text-body-lg" />
                  <span>{config.posts.tiktok.shares}</span>
                </span>
              </div>
            </div>
          </div>
          <div className="pt-md border-t border-border-hairline/70 flex items-center justify-between gap-sm">
            <span className="font-mono text-mono-sm text-ink-muted">
              SHORT-FORM BUILDS
            </span>
            <a
              {...ext(config.posts.tiktok.url)}
              className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cream/70 hover:bg-cream text-ink backdrop-blur-md border border-ink/70 font-display text-label-md transition-all"
            >
              <span>view all</span>
              <Icon name="arrow_outward" className="text-body-md" />
            </a>
          </div>
        </article>
        <div
          className="py-sm flex justify-center animate-float-arrow"
          aria-hidden="true"
        >
          <svg
            className="w-24 h-20 text-orange-accent"
            viewBox="0 0 110 88"
            fill="none"
          >
            <path
              d="M82 8 C 28 14, 18 48, 56 74"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="animate-dash-flow"
            />
            <path
              d="M46 76 L 58 76 L 54 64"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <article className="w-full max-w-[640px] p-lg rounded-lg bg-surface border border-border-hairline shadow-sm flex flex-col gap-md">
          <div className="aspect-[16/9] rounded-md border border-border-hairline p-md flex flex-col justify-between relative overflow-hidden">
            <img
              src="/images/video-long.webp"
              alt="YouTube video thumbnail: How I Build Custom AI & WhatsApp Automations for Teams"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
            <div className="relative z-10 flex items-center justify-between gap-sm">
              <span className="px-sm py-1 rounded-full bg-surface/85 backdrop-blur-md border border-border-hairline font-mono text-mono-sm uppercase text-orange-deep">
                YOUTUBE
              </span>
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center gap-xs text-center my-auto">
              <a
                {...ext(config.posts.youtube.video)}
                aria-label="Watch this video on YouTube"
                className="w-16 h-16 rounded-full bg-orange-deep/90 hover:bg-orange-deep text-on-orange backdrop-blur-md border border-surface/40 shadow-md inline-flex items-center justify-center"
              >
                <Icon name="play_arrow" className="text-section-lg" />
              </a>
            </div>
            <div
              className="relative z-10 h-1 w-full rounded-full bg-surface/40 overflow-hidden"
              aria-hidden="true"
            >
              <div className="h-full w-1/3 bg-orange-accent rounded-full" />
            </div>
          </div>
          <div className="flex flex-col gap-xs">
            <h3 className="font-display text-title-lg text-ink text-balance">
              {config.posts.youtube.title}
            </h3>
            <p className="font-body text-body-md text-ink-muted text-pretty">
              {config.posts.youtube.text}
            </p>
          </div>
          <div className="pt-md border-t border-border-hairline/70 flex flex-wrap items-center justify-between gap-md">
            <div className="flex items-center gap-md font-mono text-mono-sm text-ink-muted tabular-nums">
              <span className="inline-flex items-center gap-xs text-ink">
                <Icon name="thumb_up" className="text-body-md" />
                <span>{config.posts.youtube.likes}</span>
              </span>
              <span className="inline-flex items-center gap-xs">
                <Icon name="comment" className="text-body-md" />
                <span>{config.posts.youtube.comments}</span>
              </span>
            </div>
            <a
              {...ext(config.posts.youtube.url)}
              className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cream/70 hover:bg-cream text-ink backdrop-blur-md border border-ink/70 font-display text-label-md transition-all"
            >
              <span>view all</span>
              <Icon name="arrow_outward" className="text-body-md" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
