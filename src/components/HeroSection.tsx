import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

// Home page slides. Files live in public/showcase/. A slide with "video" plays once, then moves on.
// "ratio" is the file's width / height, so its card fits it exactly. "figure" marks model
// drawings. "fill" photos cover the whole area on wide screens; the others are never cropped.
type Slide = {
  image: string;
  video?: string;
  ratio: number;
  figure?: boolean;
  fill?: boolean;
  tag: string;
  title: string;
  detail: string;
};

const slides: Slide[] = [
  {
    image: "/showcase/gyapche-field.jpg",
    ratio: 1050 / 1400,
    tag: "Field investigation",
    title: "Gyapche Landslide",
    detail: "Ramechhap, Nepal",
  },
  {
    video: "/showcase/runout.mp4",
    image: "/showcase/runout.jpg",
    figure: true,
    ratio: 1300 / 1156,
    tag: "Landslide runout · r.avaflow",
    title: "Gyapche Landslide runout simulation",
    detail: "Ramechhap, Nepal",
  },
  {
    image: "/showcase/hydrometer.jpg",
    ratio: 1600 / 900,
    tag: "Laboratory · Soil testing",
    title: "Hydrometer analysis",
    detail: "Particle-size distribution of fine-grained soils",
  },
  {
    image: "/showcase/specific-gravity.jpg",
    ratio: 1600 / 900,
    fill: true,
    tag: "Laboratory · Soil testing",
    title: "Specific gravity of soil solids",
    detail: "Flask tests on multiple soil samples",
  },
  {
    image: "/showcase/cbr-soaking.jpg",
    ratio: 1600 / 900,
    fill: true,
    tag: "Laboratory · Pavement materials",
    title: "CBR soaking and swell measurement",
    detail: "Soaked specimens monitored with dial gauges",
  },
  {
    video: "/showcase/avalanche.mp4",
    image: "/showcase/avalanche.jpg",
    figure: true,
    ratio: 1300 / 1334,
    tag: "Avalanche · r.avaflow",
    title: "Ice-rock avalanche and cascading flash flood",
    detail: "Multiphase mass-flow simulation, Bhotekoshi, Nepal",
  },
  {
    image: "/showcase/upv-test.jpg",
    ratio: 1050 / 1400,
    tag: "Field · Non-destructive testing",
    title: "Ultrasonic pulse velocity testing",
    detail: "Checking concrete quality on site",
  },
  {
    image: "/showcase/settlement.jpg",
    ratio: 787 / 1400,
    tag: "Field investigation",
    title: "Settlement and damage assessment",
    detail: "Site inspection of ground and foundation failure",
  },
  {
    image: "/showcase/excavation.png",
    figure: true,
    ratio: 1107 / 353,
    tag: "Deep excavation · Finite element",
    title: "Anchored sheet-pile excavation",
    detail: "Ground-anchor inclination study, Kathmandu Valley",
  },
  {
    image: "/showcase/mochwo.jpg",
    ratio: 1600 / 900,
    tag: "Conference · MoChWo",
    title: "Presenting our research",
    detail: "International Conference on Mountains in the Changing World",
  },
  {
    video: "/showcase/glof.mp4",
    image: "/showcase/glof.jpg",
    figure: true,
    ratio: 1400 / 1044,
    tag: "Glacial lake outburst · r.avaflow",
    title: "GLOF scenario at Tsho Rolpa Lake",
    detail: "Multiphase modelling of possible initiation pathways",
  },
  {
    image: "/showcase/gnss-training.jpg",
    ratio: 1170 / 659,
    tag: "Training · UTokyo / ICG GNSS 2026",
    title: "Presenting GNSS field results",
    detail: "NAST, Khumaltar · 21–25 December 2026",
  },
  {
    image: "/showcase/tunnel.png",
    figure: true,
    ratio: 740 / 540,
    tag: "Tunnelling · PLAXIS 3D",
    title: "Twin-tunnel finite element model",
    detail: "Assessing tunnel-induced ground movements",
  },
];

const STILL_SECONDS = 3;
const VIDEO_SPEED = 2;
// Seconds before leaving a slide; null while a video is still playing.
const waitFor = (i: number) => (slides[i].video ? null : STILL_SECONDS);

type SlideVideoProps = { slide: Slide; playing: boolean; onWait: (seconds: number | null) => void };

// A slide that is sliding out is no longer "present": it stops and stays silent about timing.
const SlideVideo = ({ slide, playing, onWait }: SlideVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const present = useIsPresent();

  const sync = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultPlaybackRate = VIDEO_SPEED;
    video.playbackRate = VIDEO_SPEED;
    if (playing && present)
      video.play().catch((error) => {
        // Some phones block autoplay: show the final frame, then move on.
        if (error.name === "NotAllowedError") onWait(STILL_SECONDS);
      });
    else video.pause();
  };

  useEffect(sync, [playing, present]);

  return (
    <video
      ref={ref}
      src={slide.video}
      poster={slide.image}
      muted
      playsInline
      preload="auto"
      onCanPlay={sync}
      onPlaying={() => present && onWait(null)}
      onEnded={() => present && onWait(0.8)}
      onError={() => present && onWait(STILL_SECONDS)}
      aria-label={slide.title}
      className="w-full h-full object-contain mix-blend-multiply"
    />
  );
};

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [wait, setWait] = useState<number | null>(waitFor(0));
  const reduceMotion = useReducedMotion();
  const playing = !paused && !reduceMotion;
  const slide = slides[index];

  const show = (i: number) => {
    const next = (i + slides.length) % slides.length;
    setIndex(next);
    setWait(waitFor(next));
  };

  useEffect(() => {
    if (!playing || wait === null) return;
    const timer = setTimeout(() => show(index + 1), wait * 1000);
    return () => clearTimeout(timer);
  }, [index, playing, wait]);

  // Fetch the next picture early so a slide never appears empty.
  useEffect(() => {
    new Image().src = slides[(index + 1) % slides.length].image;
  }, [index]);

  return (
    <section id="home" className="relative pt-16 flex flex-col lg:flex-row lg:h-screen lg:min-h-[640px] bg-background">
      {/* Who I am */}
      <div className="relative z-10 lg:w-[380px] shrink-0 bg-[#0a0d12] text-white flex flex-col items-center justify-center px-6 py-8 border-b-2 lg:border-b-0 lg:border-r-2 border-[#00e5ff]">
        <div className="flex lg:flex-col items-center gap-5">
          {/* Phones get a closer crop so the face stays clear at a small size. */}
          <picture className="shrink-0">
            <source media="(min-width: 1024px)" srcSet="/images/home-portrait.jpg" />
            <img
              src="/images/home-portrait-close.jpg"
              alt="Arjun Adhikari outside the Department of Civil Engineering, Pulchowk Campus"
              className="w-24 h-32 lg:w-60 lg:h-80 object-cover rounded-2xl ring-1 ring-[#00e5ff]/40 shadow-xl shadow-[#00e5ff]/10"
            />
          </picture>
          <div className="lg:text-center">
            <h1 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight lg:mt-2">
              Arjun <span className="text-[#00e5ff]">Adhikari</span>
            </h1>
            <p className="text-sm text-white/80 mt-2">Engineer, CMTL</p>
            <p className="text-sm text-white/60">Civil Engineering, Pulchowk Campus</p>
          </div>
        </div>

        <div className="h-12 lg:h-14 mt-4 text-center text-[#00e5ff] font-heading text-base lg:text-lg">
          <TypeAnimation
            sequence={[
              "Civil Engineering Researcher",
              2000,
              "Landslide & Avalanche Researcher",
              2000,
              "Geotechnical & Groundwater Analyst",
              2000,
              "Explorer",
              2000,
            ]}
            repeat={Infinity}
            speed={50}
          />
        </div>

        <div className="flex gap-3 justify-center flex-wrap">
          <a href="#projects" className="px-5 py-2.5 rounded-full font-heading font-medium text-sm bg-[#00e5ff] text-[#0a0d12] hover:scale-105 transition-transform">
            View Projects
          </a>
          <a href="#research" className="px-5 py-2.5 rounded-full font-heading font-medium text-sm border border-white/25 hover:border-[#00e5ff] transition-colors">
            Explore Research
          </a>
        </div>
      </div>

      {/* My work */}
      <div className="relative flex-1 min-w-0 flex flex-col" aria-roledescription="carousel" aria-label="Highlights of my work">
        <div className="relative h-[75vw] max-h-[60vh] lg:h-auto lg:max-h-none lg:flex-1 lg:min-h-0 bg-background bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.09),transparent_70%)] overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -80 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className={`absolute flex items-center justify-center [container-type:size] inset-3 ${slide.fill ? "lg:inset-0" : "lg:inset-8"}`}
            >
              {/* A soft card shaped to the slide. */}
              <div
                className={`rounded-2xl overflow-hidden bg-[#e4eaf1] p-2 ring-1 ring-[#00e5ff]/40 shadow-2xl shadow-[#00e5ff]/10 w-[min(100cqw,calc(100cqh*var(--ratio)))] aspect-[var(--ratio)] ${
                  slide.fill ? "lg:w-full lg:h-full lg:aspect-auto lg:rounded-none lg:p-0 lg:ring-0" : "lg:p-3"
                }`}
                style={{ "--ratio": slide.ratio } as CSSProperties}
              >
                {slide.video ? (
                  <SlideVideo slide={slide} playing={playing} onWait={setWait} />
                ) : (
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className={`w-full h-full ${slide.figure ? "object-contain mix-blend-multiply" : "object-cover rounded-lg"} ${slide.fill ? "lg:rounded-none" : ""}`}
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative shrink-0 bg-[#111722] text-white px-5 py-4 lg:px-8 lg:h-[132px] flex flex-col sm:flex-row sm:items-center gap-4">
          <span aria-hidden="true" className="absolute left-0 top-0 h-0.5 bg-[#00e5ff] transition-all duration-500" style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
          <div className="flex-1 min-w-0 border-l-4 border-[#00e5ff] pl-4" aria-live="polite">
            <p className="font-heading text-[11px] uppercase tracking-[0.2em] text-[#00e5ff]">{slide.tag}</p>
            <p className="font-heading text-xl lg:text-2xl font-semibold leading-snug">{slide.title}</p>
            <p className="text-sm text-white/60">{slide.detail}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <p className="font-heading text-sm tabular-nums text-white/60 mr-1">
              <span className="text-[#00e5ff]">{index + 1}</span> / {slides.length}
            </p>
            {[
              { label: "Previous slide", icon: ChevronLeft, onClick: () => show(index - 1) },
              { label: paused ? "Play slideshow" : "Pause slideshow", icon: paused ? Play : Pause, onClick: () => setPaused(!paused) },
              { label: "Next slide", icon: ChevronRight, onClick: () => show(index + 1) },
            ].map((control) => (
              <button
                key={control.label}
                type="button"
                onClick={control.onClick}
                aria-label={control.label}
                className="p-2 rounded-full border border-white/20 hover:border-[#00e5ff] hover:text-[#00e5ff] transition-colors"
              >
                <control.icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
