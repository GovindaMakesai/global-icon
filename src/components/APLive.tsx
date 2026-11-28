import Image from "next/image";
import {
  Coins,
  Gift,
  Headphones,
  Image as ImageIcon,
  Mic,
  Radio,
  Share2,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import { apLive, apLiveFeatures, PLAY_STORE_URL } from "@/lib/site";
import { Reveal, SectionHeading, Status } from "@/components/ui";

const featureIcons = [
  Radio,
  Headphones,
  Mic,
  Gift,
  Coins,
  Wallet,
  Wallet,
  UserRound,
  ImageIcon,
  Users,
  Share2,
  Radio,
];

export function APLive() {
  return (
    <section id="ap-live" className="scroll-mt-24 bg-[#120818] py-24 sm:py-32" aria-labelledby="ap-title">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <Status tone="live">Active on Google Play</Status>
            <div className="mt-6">
              <SectionHeading
                id="ap-title"
                eyebrow={apLive.eyebrow}
                title={apLive.title}
                description={apLive.description}
              />
            </div>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist">{apLive.business}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#101624] sm:w-auto"
              >
                Download AP Live
              </a>
              <a
                href="#ap-live-features"
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/20 px-6 text-sm font-semibold sm:w-auto"
              >
                Explore AP Live
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get AP Live on Google Play (opens in a new tab)"
                className="inline-flex"
              >
                <Image
                  src="/badges/google-play.png"
                  alt=""
                  width={168}
                  height={65}
                  className="h-14 w-auto"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mx-auto flex max-w-xl items-end justify-center gap-4 pb-14">
              <Phone room />
              <Phone className="hidden translate-y-8 sm:block" />
              <div className="gift-float absolute -top-2 right-2 hidden rounded-2xl border border-white/15 bg-[#241033]/90 px-3 py-2 text-xs md:block">
                <Gift className="mb-1 h-4 w-4 text-[#ffb4e6]" aria-hidden="true" />
                Virtual gift
              </div>
            </div>
            <p className="mx-auto mt-4 max-w-md text-center text-xs leading-relaxed text-white/55">
              {apLive.illustration}
            </p>
          </Reveal>
        </div>

        <div id="ap-live-features" className="scroll-mt-28 mt-16">
          <h3 className="text-2xl font-medium tracking-tight">What AP Live is built around</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {apLiveFeatures.map((feature, index) => {
              const Icon = featureIcons[index] ?? Radio;
              return (
                <li key={feature} className="glass-card flex items-center gap-3 rounded-2xl px-4 py-4">
                  <Icon className="h-4 w-4 shrink-0 text-[#ffb7ea]" aria-hidden="true" />
                  <span className="text-sm">{feature}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Phone({ room = false, className = "" }: { room?: boolean; className?: string }) {
  return (
    <div className={`w-[230px] max-w-full rounded-[2rem] border border-white/15 bg-[#0c0a12] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.35)] ${className}`}>
      <div className="overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-[#2a1840] to-[#120c18] px-3 py-4 text-white">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
        {room ? <RoomScreen /> : <ProfileScreen />}
      </div>
    </div>
  );
}

function RoomScreen() {
  return (
    <div>
      <div className="flex items-center justify-between text-[10px]">
        <span className="rounded-full bg-[#ff4d6d] px-2 py-0.5 font-semibold">Live</span>
        <span className="text-white/60">Audio room</span>
      </div>
      <p className="mt-3 text-sm font-medium">Evening conversation</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Host", "Co-host", "Guest"].map((role) => (
          <div key={role} className="text-center">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-white/15 text-[10px]">
              {role.slice(0, 1)}
            </div>
            <p className="mt-1 text-[10px] text-white/70">{role}</p>
          </div>
        ))}
      </div>
      <div className="eq mt-4" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, index) => (
          <i key={index} style={{ animationDelay: `${index * 0.08}s` }} />
        ))}
      </div>
      <div className="mt-4 flex justify-between text-[10px] text-white/70">
        <span>Audience</span>
        <span>Gift</span>
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div>
      <p className="text-[10px] text-white/60">Profile · illustrative</p>
      <div className="mt-3 h-12 w-12 rounded-full bg-gradient-to-br from-[#ffb7ea] to-[#7ee7ff]" />
      <p className="mt-3 text-sm font-medium">Member</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
        <div className="rounded-xl bg-white/10 px-2 py-2">Posts</div>
        <div className="rounded-xl bg-white/10 px-2 py-2">Connections</div>
      </div>
      <div className="mt-3 rounded-xl bg-white/8 p-2">
        <p className="text-[10px] text-white/55">Media</p>
        <div className="mt-2 h-10 rounded-lg bg-white/10" />
      </div>
    </div>
  );
}
