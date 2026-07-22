import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Flame, Play, Sun, Moon, X, Lock, ShieldAlert, Send } from "lucide-react";
import heroImage from "../assests/hero.png";
import livePoster from "../assests/liveposter.png";
import clipVideo1 from "../assests/featuredclip1.mp4";
import clipVideo2 from "../assests/featuredclip2.mp4";
import clipVideo3 from "../assests/featuredclip3.mp4";
import clipVideo4 from "../assests/featuredclip4.mp4";
import clipVideo5 from "../assests/featuredclip5.mp4";
import clipVideo6 from "../assests/featuredclip6.mp4";
import featuredClipPoster1 from "../assests/featuredclipposter1.png";
import featuredClipPoster2 from "../assests/featuredclipposter2.png";
import featuredClipPoster3 from "../assests/featuredclipposter3.png";
import featuredClipPoster4 from "../assests/featuredclipposter4.png";
import featuredClipPoster5 from "../assests/featuredclipposter5.png";
import featuredClipPoster6 from "../assests/featuredclipposter6.png";
import trendingVideo1 from "../assests/trendingnow1.mp4";
import trendingVideo2 from "../assests/trendingnow2.mp4";
import trendingVideo3 from "../assests/trendingnow3.mp4";
import trendingVideo4 from "../assests/trendingnow4.mp4";
import trendingPoster1 from "../assests/trendingnowposter1.png";
import trendingPoster2 from "../assests/trendingnowposter2.png";
import trendingPoster3 from "../assests/trendingnowposter3.png";
import trendingPoster4 from "../assests/trendingnowposter4.png";

export const Route = createFileRoute("/")({
  component: Index,
});

type Clip = { id: number; title: string; tag: string; views: string; duration: string; video: string; poster: string };

type TrendingClip = { kind: "clip"; title: string; tag: string; views: string; duration: string; video: string; poster: string };
type TrendingItem =
  | TrendingClip
  | {
      kind: "ad";
      adKey: string;
      external?: boolean;
      scriptSrc?: string;
      containerId?: string;
    };

const CLIPS: Clip[] = [
  { id: 1, title: "Underground Fight #42", tag: "KNOCKOUT", views: "1.2M", duration: "3:14", video: clipVideo1, poster: featuredClipPoster1 },
  { id: 2, title: "Street Brawl — Raw Cut", tag: "RAW", views: "842K", duration: "2:08", video: clipVideo2, poster: featuredClipPoster2 },
  { id: 3, title: "Main Event KO", tag: "MAIN EVENT", views: "3.4M", duration: "5:22", video: clipVideo3, poster: featuredClipPoster3 },
  { id: 4, title: "Backyard Bareknuckle", tag: "BAREKNUCKLE", views: "610K", duration: "4:47", video: clipVideo4, poster: featuredClipPoster4 },
  { id: 5, title: "One Punch Finish", tag: "1-PUNCH KO", views: "2.1M", duration: "0:48", video: clipVideo5, poster: featuredClipPoster5 },
  { id: 6, title: "Ring Chaos — Full Uncut", tag: "UNCUT", views: "978K", duration: "7:12", video: clipVideo6, poster: featuredClipPoster6 },
];

const TRENDING: TrendingItem[] = [
  { kind: "clip", title: "Rooftop Showdown", tag: "LIVE", views: "412K", duration: "3:28", video: trendingVideo1, poster: trendingPoster1 },
  { kind: "ad", adKey: "2cab4602ec04a6c0921e218cb0ea62cc" },
  { kind: "clip", title: "Alley KO of the Week", tag: "RAW", views: "889K", duration: "2:11", video: trendingVideo2, poster: trendingPoster2 },
  {
    kind: "ad",
    adKey: "add5ed6814d1cb12b5b5cc4933dcc27e",
    external: true,
    scriptSrc: "https://pl29786100.effectivecpmnetwork.com/7d51d72e5c329b69928a15c5f0b41428/invoke.js",
    containerId: "container-7d51d72e5c329b69928a15c5f0b41428",
  },
  { kind: "clip", title: "Champion vs. Challenger", tag: "MAIN EVENT", views: "1.6M", duration: "4:02", video: trendingVideo3, poster: trendingPoster3 },
  { kind: "ad", adKey: "add5ed6814d1cb12b5b5cc4933dcc27e" },
];

function Index() {
  const [dark, setDark] = useState(true);
  const [openClip, setOpenClip] = useState<Clip | TrendingClip | null>(null);
  const [modalCountdown, setModalCountdown] = useState(5);
  const [closeRedirected, setCloseRedirected] = useState(false);
  const [playRedirected, setPlayRedirected] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [stickyClosed, setStickyClosed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Persist theme
  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("fch-theme") : null;
    if (saved) setDark(saved === "dark");
  }, []);
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("fch-theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  // Modal countdown
  useEffect(() => {
    if (!openClip) {
      setPlayRedirected(false);
      setVideoPlaying(false);
      return;
    }
    setModalCountdown(5);
    setCloseRedirected(false);
    setPlayRedirected(false);
    setVideoPlaying(false);
    const t = setInterval(() => setModalCountdown((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [openClip]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:flex sm:justify-between">
          <a href="#top" className="flex min-w-0 items-center gap-2">
            <Flame className="flame h-7 w-7 shrink-0" strokeWidth={2.5} />
            <span className="truncate font-display text-2xl leading-none sm:text-3xl">
              Fightcam<span className="text-blood text-glow">Hub</span>
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-blood/40 bg-blood/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blood sm:flex">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-blood" />
              Live · 2.4k watching
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-blood/40 bg-blood/10 px-2.5 py-1 text-[10px] font-bold uppercase text-blood sm:hidden">
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-blood" />
              Live 2.4k
            </div>
            <button
              aria-label="Toggle theme"
              onClick={() => setDark(!dark)}
              className="rounded-full border border-border p-2 text-muted-foreground transition hover:text-foreground hover:border-blood/60"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Ad Zone 1: Top Header Banner */}
      <AdSlot label="Ad · 320×50" className="mx-auto mt-4 max-w-7xl px-4">
        <AdsterraIframe adKey="88a138e57db8463b1e54cf7d97867eca" width={320} height={50} />
      </AdSlot>

      {/* Hero */}
      <section
        id="top"
        className="grid-overlay relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.65), rgba(0,0,0,0.9)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.15),transparent_40%),linear-gradient(180deg,rgba(0,0,0,0.3),rgba(0,0,0,0.85))]" />
        <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:pt-16 sm:pb-24">
          <div className="max-w-3xl relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blood/40 bg-blood/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-blood">
              <Flame className="h-3.5 w-3.5" /> New drops every 6 hours
            </div>
            <h1 className="font-display text-5xl leading-[0.95] sm:text-7xl md:text-8xl">
              Exclusive Street Fights,
              <br />
              <span className="text-blood text-glow">Raw Knockouts</span> &
              <br />
              Daily Live Clips.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Watch full unedited viral clips updated daily. No cuts. No censorship. No warnings.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setOpenClip(CLIPS[2])}
                className="btn-blood btn-blood-hover group inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-bold uppercase tracking-wider sm:text-base"
              >
                <Play className="h-5 w-5 fill-current" />
                Watch Featured Fight Now
              </button>
              <a href="#clips" className="text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground">
                Browse all clips →
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-xs uppercase tracking-widest text-muted-foreground">
              <span><b className="text-foreground">1,204</b> clips</span>
              <span><b className="text-foreground">18.7M</b> views</span>
              <span><b className="text-foreground">47k</b> members</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Zone 2: In-Stream Fake Player */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="mb-4 font-display text-3xl sm:text-4xl">Featured <span className="text-blood">Broadcast</span></h2>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="relative aspect-video bg-obsidian">
            <img
              src={livePoster}
              alt="Featured broadcast placeholder"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15),transparent_60%)]" />
            <button
              onClick={() => setOpenClip(CLIPS[0])}
              className="group absolute inset-0 grid place-items-center"
              aria-label="Play featured broadcast"
            >
              <span className="btn-blood btn-blood-hover grid h-20 w-20 place-items-center rounded-full sm:h-24 sm:w-24">
                <Play className="ml-1 h-9 w-9 fill-current text-white" />
              </span>
            </button>
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md bg-black/70 px-2.5 py-1 text-xs font-bold uppercase text-white">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-blood" /> Live
            </div>
            <div className="absolute right-4 top-4 rounded-md bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
              HD · 1080p
            </div>
            {/* In-player ad slot */}
            <div className="absolute inset-x-4 bottom-4">
              <AdSlot label="In-Player Native Ad · 300×50" compact>
                <AdsterraIframe adKey="8bd781b1c5bfe7c4ec37f2a8ceb4a999" width={320} height={50} />
              </AdSlot>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Content Grid */}
      <section id="clips" className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-3xl sm:text-4xl">Featured <span className="text-blood">Clips</span></h2>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Updated 12m ago</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLIPS.map((c) => (
            <button
              key={c.id}
              onClick={() => setOpenClip(c)}
              className="group relative overflow-hidden rounded-xl border border-border bg-card text-left transition hover:border-blood/60 hover:shadow-[0_0_30px_-8px_var(--blood-glow)]"
            >
              <div className="relative aspect-video bg-obsidian">
                <img src={c.poster} alt={c.title} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(220,38,38,0.25),transparent_60%)]" />
                <div className="absolute inset-0 grid place-items-center opacity-90 transition group-hover:scale-110">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-black/60 backdrop-blur">
                    <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
                  </span>
                </div>
                <span className="absolute left-3 top-3 rounded bg-blood px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {c.tag}
                </span>
                <span className="absolute bottom-3 right-3 rounded bg-black/70 px-1.5 py-0.5 text-xs font-semibold text-white">
                  {c.duration}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-display text-lg leading-tight">{c.title}</h3>
                <p className="mt-0.5 text-xs uppercase tracking-widest text-muted-foreground">{c.views} views</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Ad Zone 3: Native Ad Feed */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-3xl sm:text-4xl">Trending <span className="text-blood">Now</span></h2>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Live feed</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRENDING.map((item, i) =>
            item.kind === "ad" ? (
              <AdSlot key={i} label="Native Ad · Sponsored" tall>
                {item.external && item.scriptSrc && item.containerId ? (
                  <ExternalScriptAd scriptSrc={item.scriptSrc} containerId={item.containerId} />
                ) : item.adKey ? (
                  <AdsterraNative adKey={item.adKey} />
                ) : null}
              </AdSlot>
            ) : (
              <button
                key={i}
                onClick={() => setOpenClip(item as TrendingClip)}
                className="group relative overflow-hidden rounded-xl border border-border bg-card text-left transition hover:border-blood/60 hover:shadow-[0_0_30px_-8px_var(--blood-glow)]"
              >
                <div className="relative aspect-video bg-obsidian">
                  <img src={item.poster} alt={item.title} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(220,38,38,0.2),transparent_70%)]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-black/60">
                      <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-display text-lg leading-tight">{item.title}</h3>
                  <p className="mt-0.5 text-xs uppercase tracking-widest text-muted-foreground">{item.views} views</p>
                </div>
              </button>
            )
          )}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="relative overflow-hidden border-t border-blood/30 bg-obsidian">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(220,38,38,0.35),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center">
          <Flame className="flame mx-auto h-10 w-10" />
          <h2 className="mt-4 font-display text-4xl leading-none text-white sm:text-6xl">
            Join the <span className="text-blood text-glow">VIP</span> Telegram
          </h2>
          <p className="mt-4 text-white/70">
            Uncensored fights, unreleased clips, and early drops — for members only.
          </p>
          <a
            href="#"
            className="btn-blood btn-blood-hover mt-8 inline-flex items-center gap-3 rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-wider sm:text-base"
          >
            <Send className="h-5 w-5" />
            Join Exclusive Telegram VIP Channel
          </a>
          <p className="mt-4 text-xs uppercase tracking-widest text-white/40">47,120 members · Free to join</p>
        </div>
      </section>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-display text-lg text-foreground">Fightcam<span className="text-blood">Hub</span></p>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="hover:text-foreground">Disclaimer</a>
              <a href="#" className="hover:text-foreground">DMCA Notice</a>
              <a href="#" className="hover:text-foreground">Contact</a>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 leading-relaxed">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-blood" />
            Disclaimer: All content is user-submitted and intended for mature audiences only. FightcamHub does not host any footage on its own servers. Reports handled within 24 hours via our DMCA form.
          </p>
          <p className="mt-4">© {new Date().getFullYear()} FightcamHub. All rights reserved.</p>
        </div>
      </footer>

      {/* Ad Zone 4: Sticky Bottom Bar */}
      {!stickyClosed && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-blood/30 bg-background/95 backdrop-blur-lg">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2">
            <div className="flex-1">
              <AdSlot label="Sticky Ad · 320×50" compact>
                <AdsterraIframe adKey="301f2e6f74b808f3debf835153e983e7" width={320} height={50} />
              </AdSlot>
            </div>
            <button
              onClick={() => setStickyClosed(true)}
              aria-label="Close ad"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Clip Modal */}
      {openClip && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 px-4 py-8 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-blood/40 bg-card shadow-[0_0_60px_-10px_var(--blood-glow)] animate-scale-in">
            <button
              onClick={() => {
                if (!closeRedirected) {
                  window.open(
                    "https://www.effectivecpmnetwork.com/humswe10cy?key=e3ecdf960c97d47f5e0c9ca63b1dce65",
                    "_blank",
                    "noreferrer"
                  );
                  setCloseRedirected(true);
                  return;
                }
                setOpenClip(null);
              }}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="p-4">
              <span className="inline-block rounded bg-blood px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">{openClip.tag}</span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl">{openClip.title}</h3>
            </div>
            {/* In-modal ad */}
            <div className="px-4">
              <AdSlot label="Pre-roll Ad · 320×50" compact>
                <AdsterraIframe adKey="6f255dd8b58fc6eddb2067c7cafbc07d" width={320} height={50} />
              </AdSlot>
            </div>
            <div className="relative m-4 aspect-video overflow-hidden rounded-xl bg-obsidian">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.2),transparent_60%)] z-0" />
              <div className="absolute inset-0 grid place-items-center text-center z-10">
                {modalCountdown > 0 ? (
                  <div>
                    <Lock className="mx-auto h-10 w-10 text-blood" />
                    <p className="mt-3 font-display text-2xl text-white">Clip unlocks in {modalCountdown}s…</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-white/60">Please wait — verifying source</p>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (!playRedirected) {
                        window.open(
                          "https://consciousdunkvastly.com/znq6k4mrm?key=47b88c173add230e9396a7f110b6e60d",
                          "_blank",
                          "noreferrer"
                        );
                        setPlayRedirected(true);
                        return;
                      }
                      if (!videoRef.current) return;
                      if (videoPlaying) {
                        videoRef.current.pause();
                        setVideoPlaying(false);
                      } else {
                        videoRef.current.play();
                        setVideoPlaying(true);
                      }
                    }}
                    className="btn-blood btn-blood-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-widest z-20 shadow-2xl"
                  >
                    <Play className="h-5 w-5 fill-current" /> {playRedirected ? (videoPlaying ? "Stop" : "Play") : "Play Now"}
                  </button>
                )}
              </div>
              <video
                id="hero-playback-video"
                ref={videoRef}
                src={openClip?.video}
                className="absolute inset-0 h-full w-full object-cover z-0"
                muted
                playsInline
                preload="metadata"
                onPause={() => setVideoPlaying(false)}
                onPlay={() => setVideoPlaying(true)}
                onEnded={() => setVideoPlaying(false)}
              />
              <button
                type="button"
                onClick={() => {
                  if (!playRedirected || !videoRef.current) return;
                  if (videoPlaying) {
                    videoRef.current.pause();
                    setVideoPlaying(false);
                  } else {
                    videoRef.current.play();
                    setVideoPlaying(true);
                  }
                }}
                className="absolute bottom-4 left-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white shadow-2xl"
              >
                {videoPlaying ? <span className="text-lg">■</span> : <Play className="h-4 w-4" />}
              </button>
            </div>
            <div className="flex items-center justify-between border-t border-border p-4 text-xs text-muted-foreground">
              <span>{openClip.views} views · {openClip.duration}</span>
              <a
                href="https://consciousdunkvastly.com/kshk898k?key=4f906a7e704364c176b5d5ba6fa7fb2e"
                target="_blank"
                rel="noreferrer"
                className="font-semibold uppercase tracking-widest text-blood hover:underline"
              >
                Get VIP access →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AdSlot({
  label,
  className = "",
  compact = false,
  tall = false,
  children,
}: {
  label: string;
  className?: string;
  compact?: boolean;
  tall?: boolean;
  children?: ReactNode;
}) {
  const showPlaceholder = !children;

  return (
    <div
      className={`relative grid place-items-center overflow-hidden rounded-xl border border-dashed border-blood/40 bg-blood/[0.04] text-center ${
        compact ? "min-h-[70px]" : tall ? "min-h-[220px]" : "min-h-[100px]"
      } ${className}`}
    >
      {showPlaceholder ? (
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blood/80">Advertisement</p>
          <p className="mt-1 text-xs text-muted-foreground">{label}</p>
        </div>
      ) : null}
      {children}
    </div>
  );
}

function AdsterraIframe({ adKey, width, height }: { adKey: string; width: number; height: number }) {
  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden;display:flex;align-items:center;justify-content:center;}</style></head><body><script type="text/javascript">atOptions = { 'key' : '${adKey}', 'format' : 'iframe', 'height' : ${height}, 'width' : ${width}, 'params' : {} };<\/script><script type="text/javascript" src="https://consciousdunkvastly.com/${adKey}/invoke.js"><\/script></body></html>`;
  return (
    <iframe
      title={`ad-${adKey}`}
      srcDoc={srcDoc}
      width={width}
      height={height}
      scrolling="no"
      frameBorder={0}
      style={{ border: 0, display: "block" }}
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
    />
  );
}

function AdsterraNative({ adKey }: { adKey: string }) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = `https://consciousdunkvastly.com/${adKey}/invoke.js`;

    const container = document.createElement("div");
    container.id = `container-${adKey}`;

    wrapper.appendChild(script);
    wrapper.appendChild(container);

    return () => {
      script.remove();
      container.remove();
    };
  }, [adKey]);

  return <div ref={wrapperRef} className="absolute inset-0" />;
}

function ExternalScriptAd({ scriptSrc, containerId }: { scriptSrc: string; containerId: string }) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = scriptSrc;

    const container = document.createElement("div");
    container.id = containerId;

    wrapper.appendChild(script);
    wrapper.appendChild(container);

    return () => {
      script.remove();
      container.remove();
    };
  }, [scriptSrc, containerId]);

  return <div ref={wrapperRef} className="absolute inset-0" />;
}

