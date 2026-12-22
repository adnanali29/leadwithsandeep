import React from "react";

// One picture runs through the site: the founder on one side, the team on the
// other, and the gap between them. "together" adds the bridge where they meet.
// The inner pages share the same country: a lake to reflect in, a path walked
// side by side, and a bench for a conversation.

export type SceneVariant = "gap" | "together" | "lake" | "path" | "bench";

export function Person({
  x,
  y,
  s = 1,
  fill,
  walk = 0,
  onLoad = false,
}: {
  x: number;
  y: number;
  s?: number;
  fill: string;
  /** How far away the figure starts when the picture first comes into view. */
  walk?: number;
  /** Walk in with the page itself (CSS) rather than on scroll. */
  onLoad?: boolean;
}) {
  return (
    <g
      data-walk={onLoad ? undefined : walk || undefined}
      className={onLoad ? "walk-in" : undefined}
      style={
        onLoad ? ({ "--from": `${walk}px` } as React.CSSProperties) : undefined
      }
    >
      <g className="bob" style={{ animationDelay: `${-(x % 7) * 0.6}s` }}>
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <path
            d="M-10 1 L-8.5 -22 Q-8 -33 0 -33 Q8 -33 8.5 -22 L10 1 Z"
            fill={fill}
          />
          <circle cx="0" cy="-42" r="7.5" fill={fill} />
        </g>
      </g>
    </g>
  );
}

export function Cloud({
  x,
  y,
  s = 1,
  slow,
}: {
  x: number;
  y: number;
  s?: number;
  slow?: boolean;
}) {
  return (
    <g className={slow ? "cloud cloud-slow" : "cloud"}>
      <path
        transform={`translate(${x} ${y}) scale(${s})`}
        d="M0 0 C-20 0 -24 -24 -4 -26 C0 -48 34 -52 44 -32 C62 -44 86 -30 80 -12 C94 -10 94 0 82 0 Z"
        fill="#ffffff"
        opacity="0.75"
      />
    </g>
  );
}

export function Pine({
  x,
  y,
  s = 1,
  fill,
}: {
  x: number;
  y: number;
  s?: number;
  fill: string;
}) {
  return (
    <g className="sway" style={{ animationDelay: `${-(x % 5)}s` }}>
      <path
        transform={`translate(${x} ${y}) scale(${s})`}
        d="M0 -86 C6 -66 13 -56 20 -50 L11 -51 C17 -34 24 -25 31 -19 L4 -20 L4 2 L-4 2 L-4 -20 L-31 -19 C-24 -25 -17 -34 -11 -51 L-20 -50 C-13 -56 -6 -66 0 -86 Z"
        fill={fill}
      />
    </g>
  );
}

export function Birds({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g className="cloud" style={{ animationDuration: "22s" }}>
      <path
        transform={`translate(${x} ${y}) scale(${s})`}
        d="M0 0 Q9 -10 17 0 Q25 -10 34 0 M46 -20 Q53 -28 60 -20 Q67 -28 74 -20 M58 14 Q64 7 70 14 Q76 7 82 14"
        fill="none"
        stroke="#0a4a68"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Bushes() {
  return (
    <g>
      {[
        [470, 412, 1],
        [196, 432, 1.2],
        [1216, 404, 1.1],
        [1410, 420, 1],
      ].map(([x, y, k]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${k})`}
          d="M-34 4 C-40 -14 -22 -22 -14 -14 C-10 -30 14 -30 16 -14 C28 -22 42 -10 34 4 Z"
          fill="#02756c"
        />
      ))}
      {[
        [120, 446],
        [410, 421],
        [1130, 408],
        [1290, 418],
      ].map(([x, y]) => (
        <g key={x} fill="#f0cd8c">
          <circle cx={x} cy={y} r="4" />
          <circle cx={x + 16} cy={y + 5} r="3" />
          <circle cx={x - 14} cy={y + 6} r="3" />
        </g>
      ))}
    </g>
  );
}

/** Unbroken ground for the inner pages, with one small story on it. */
function Meadow({
  variant,
  id,
}: {
  variant: SceneVariant;
  id: (name: string) => string;
}) {
  return (
    <>
      <path
        d="M0 440 C240 404 480 396 720 404 C960 412 1200 398 1440 426 V620 H0 Z"
        fill="#1a9c8f"
      />
      <path
        d="M0 510 C260 470 460 520 720 512 C980 504 1180 470 1440 506 V620 H0 Z"
        fill="#02807a"
      />
      <path
        d="M0 574 C300 540 520 584 760 572 C1020 558 1220 548 1440 572 V620 H0 Z"
        fill={`url(#${id("cliff")})`}
      />
      <Bushes />

      {variant === "lake" && (
        <>
          <ellipse cx="900" cy="486" rx="350" ry="50" fill="#02756c" />
          <ellipse cx="900" cy="482" rx="342" ry="46" fill="#bfe8ea" />
          <g opacity="0.45">
            <g transform="translate(0 898) scale(1 -1)">
              <Person x={900} y={458} s={1.7} fill="#023055" />
            </g>
          </g>
          <path
            className="river"
            d="M640 482 H760 M1010 498 H1140 M700 506 H800 M1040 466 H1160"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <Person onLoad walk={-90} x={900} y={440} s={1.85} fill="#02756c" />
        </>
      )}

      {variant === "path" && (
        <>
          <path
            d="M690 405 C760 430 900 436 880 470 C856 512 640 520 690 620 H900 C860 540 1010 520 1010 470 C1010 424 800 420 742 405 Z"
            fill="#f8e2b9"
          />
          <Person onLoad walk={70} x={874} y={478} s={2} fill="#023055" />
          <Person onLoad walk={70} x={932} y={474} s={1.9} fill="#d4983d" />
          <g transform="translate(1090 474)">
            <rect x="-4" y="-92" width="8" height="96" rx="3" fill="#0a4a68" />
            <path d="M-34 -88 H30 L44 -75 L30 -62 H-34 Z" fill="#e6b660" />
            <path d="M34 -56 H-26 L-40 -44 L-26 -32 H34 Z" fill="#ffffff" />
          </g>
        </>
      )}

      {variant === "bench" && (
        <>
          <path
            d="M1062 470 C1070 420 1066 380 1058 330 H1084 C1080 380 1084 430 1096 470 Z"
            fill="#0a4a68"
          />
          <g className="sway">
            <path
              d="M960 336 C920 290 966 246 1006 254 C1018 206 1104 202 1122 246 C1176 236 1212 292 1172 330 C1150 362 1000 366 960 336 Z"
              fill="#02756c"
            />
            <path
              d="M1010 300 C1026 270 1070 268 1086 288 M1108 312 C1124 292 1150 296 1154 310"
              fill="none"
              stroke="#1a9c8f"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
          <Person x={866} y={474} s={1.85} fill="#02756c" />
          <Person x={964} y={474} s={1.85} fill="#023055" />
          <path
            d="M806 440 H1024 M806 456 H1024 M826 440 V486 M1004 440 V486"
            stroke="#d4983d"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <g className="bob">
            <path
              d="M776 296 h84 a18 18 0 0 1 18 18 v28 a18 18 0 0 1 -18 18 h-18 l-6 20 l-20 -20 h-40 a18 18 0 0 1 -18 -18 v-28 a18 18 0 0 1 18 -18 Z"
              fill="#ffffff"
            />
            <path
              d="M782 320 h72 M782 336 h46"
              stroke="#1a9c8f"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
        </>
      )}
    </>
  );
}

export default function Scene({ variant = "gap" }: { variant?: SceneVariant }) {
  const meadow = variant !== "gap" && variant !== "together";
  const together = variant === "together";
  const id = (name: string) => `${variant}-${name}`;
  const sunY = together ? 286 : 300;
  return (
    <svg
      className={`scene scene-${variant}`}
      viewBox="0 0 1440 620"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id("glow")}>
          <stop offset="0" stopColor="#fff3d6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#f8e2b9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("sun")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8b85f" />
          <stop offset="1" stopColor="#d4983d" />
        </linearGradient>
        <linearGradient id={id("mist")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8e2b9" stopOpacity="0" />
          <stop offset="1" stopColor="#f8e2b9" />
        </linearGradient>
        <linearGradient id={id("lit")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0cd8c" />
          <stop offset="0.75" stopColor="#5bb8b0" />
        </linearGradient>
        <linearGradient id={id("cliff")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a4a68" />
          <stop offset="1" stopColor="#023055" />
        </linearGradient>
      </defs>

      {/* On the inner pages the sun sits right of the heading */}
      <g transform={meadow ? "translate(330 0)" : undefined}>
        <circle cx="720" cy={sunY} r="310" fill={`url(#${id("glow")})`} />
        {/* The logo's arcs, still, where no text sits over the sun */}
        {meadow && (
          <g fill="none" strokeLinecap="round" opacity="0.55">
            <path
              d={`M${720 + 178} ${sunY - 118} A214 214 0 0 0 ${720 - 214} ${sunY + 10}`}
              stroke="#d4983d"
              strokeWidth="13"
            />
            <path
              d={`M${720 + 140} ${sunY - 100} A172 172 0 0 0 ${720 - 172} ${sunY + 12}`}
              stroke="#1a9c8f"
              strokeWidth="11"
            />
            <path
              d={`M${720 + 98} ${sunY - 88} A132 132 0 0 0 ${720 - 132} ${sunY + 14}`}
              stroke="#13c2c2"
              strokeWidth="9"
            />
          </g>
        )}
        {/* Arcs opening outwards from the sun, as in the logo */}
        {["#d4983d", "#02807a", "#13c2c2"].map((colour, i) => (
          <circle
            key={colour}
            className="ring"
            style={{ animationDelay: `${-i * 3}s` }}
            cx="720"
            cy={sunY}
            r="150"
            fill="none"
            stroke={colour}
            strokeWidth="5"
            opacity="0"
          />
        ))}
        <g className="sun">
          <circle cx="720" cy={sunY} r="92" fill={`url(#${id("sun")})`} />
        </g>
      </g>
      <Cloud x={40} y={190} s={1.2} />
      <Cloud x={1270} y={150} s={1.45} slow />
      <Cloud x={960} y={222} s={0.8} />
      <Cloud x={420} y={236} s={0.75} slow />
      {!meadow && (
        <g className="birds">
          <Birds x={1010} y={196} />
          <Birds x={330} y={170} s={0.8} />
        </g>
      )}

      <path
        d="M0 330 L110 262 L190 306 L300 232 L420 322 L520 280 L640 340 L800 340 L930 268 L1010 306 L1130 214 L1250 296 L1330 252 L1440 316 V620 H0 Z"
        fill="#d8efec"
      />
      <path
        d="M300 232 L340 262 L312 256 L296 268 L268 256 Z M1130 214 L1176 246 L1142 240 L1122 254 L1092 242 Z"
        fill="#ffffff"
        opacity="0.8"
      />
      <path
        d="M0 356 C120 300 210 286 330 330 C420 362 470 300 560 296 C660 292 700 366 800 352 C900 338 960 270 1080 282 C1200 294 1290 350 1440 312 V620 H0 Z"
        fill="#c0e4e0"
      />
      <path
        d="M0 420 C150 350 260 372 380 398 C500 424 580 372 690 404 C800 436 900 358 1040 362 C1190 366 1300 420 1440 372 V620 H0 Z"
        fill="#93d1cb"
      />
      <path
        d="M0 470 C180 430 340 446 520 462 C700 478 860 440 1040 436 C1200 432 1320 462 1440 440 V620 H0 Z"
        fill="#5bb8b0"
      />
      <rect
        x="0"
        y="430"
        width="1440"
        height="190"
        fill={`url(#${id("mist")})`}
        opacity="0.75"
      />

      <Pine x={300} y={416} s={0.9} fill="#0d6b7a" />
      <Pine x={352} y={410} s={1.25} fill="#0a4a68" />
      <Pine x={1118} y={396} s={1.3} fill="#0a4a68" />
      <Pine x={1172} y={398} s={0.85} fill="#0d6b7a" />
      <Pine x={1330} y={404} s={1.1} fill="#0a4a68" />
      <Pine x={96} y={430} s={1.15} fill="#0a4a68" />
      <Pine x={40} y={436} s={0.8} fill="#0d6b7a" />
      <Pine x={1386} y={410} s={0.8} fill="#0d6b7a" />
      <Pine x={1236} y={398} s={0.7} fill="#1a7f86" />
      <Pine x={236} y={418} s={0.65} fill="#1a7f86" />

      {meadow ? (
        <Meadow variant={variant} id={id} />
      ) : (
        <>
          <path
            d="M718 404 C724 440 680 510 690 620 H752 C768 520 722 440 726 404 Z"
            fill="#bfe8ea"
          />
          <path
            className="river"
            d="M718 462 C716 510 706 560 712 620 M728 480 C738 530 730 570 736 620"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M0 432 C180 412 400 396 560 398 C622 399 652 402 660 418 C652 470 634 520 650 620 H0 Z"
            fill={`url(#${id("cliff")})`}
          />
          <path
            d="M0 432 C180 412 400 396 560 398 C622 399 652 402 660 418 C500 408 240 424 0 456 Z"
            fill="#1a9c8f"
          />
          <path
            d="M660 418 C652 470 634 520 650 620 H590 C584 540 606 480 622 414 Z"
            fill={`url(#${id("lit")})`}
          />

          <path
            d="M1440 408 C1260 384 1010 384 874 394 C812 398 786 404 780 418 C788 470 806 524 790 620 H1440 Z"
            fill={`url(#${id("cliff")})`}
          />
          <path
            d="M1440 408 C1260 384 1010 384 874 394 C812 398 786 404 780 418 C930 402 1200 406 1440 434 Z"
            fill="#1a9c8f"
          />
          <path
            d="M780 418 C788 470 806 524 790 620 H850 C858 540 836 476 822 412 Z"
            fill={`url(#${id("lit")})`}
          />

          <Bushes />
          {together ? (
            <>
              <g data-grow="">
                <path
                  d="M622 402 Q720 372 822 400 L822 440 L806 440 Q720 366 636 440 L622 440 Z"
                  fill="#023055"
                />
                <path
                  d="M622 402 Q720 372 822 400 L822 409 Q720 381 622 411 Z"
                  fill="#e6b660"
                />
              </g>
              <Person walk={-160} x={590} y={401} s={1.5} fill="#0a4a68" />
              <Person walk={-150} x={634} y={399} s={1.62} fill="#023055" />
              <Person walk={-140} x={684} y={390} s={1.55} fill="#023055" />
              <Person walk={150} x={734} y={388} s={1.75} fill="#02756c" />
              <Person walk={160} x={782} y={392} s={1.5} fill="#023055" />
              <Person walk={170} x={832} y={400} s={1.62} fill="#0a4a68" />
            </>
          ) : (
            <>
              <path
                d="M556 402 L396 422 L414 427 L576 403 Z"
                fill="#023055"
                opacity="0.4"
              />
              <Person
                onLoad
                walk={-120}
                x={566}
                y={403}
                s={1.75}
                fill="#02756c"
              />
              <path
                d="M860 400 L1080 420 L1068 427 L850 402 Z"
                fill="#023055"
                opacity="0.4"
              />
              <Person
                onLoad
                walk={120}
                x={862}
                y={401}
                s={1.6}
                fill="#023055"
              />
              <Person
                onLoad
                walk={120}
                x={900}
                y={399}
                s={1.45}
                fill="#0a4a68"
              />
              <Person
                onLoad
                walk={120}
                x={940}
                y={398}
                s={1.68}
                fill="#023055"
              />
              <Person
                onLoad
                walk={120}
                x={980}
                y={397}
                s={1.5}
                fill="#0a4a68"
              />
              <Person
                onLoad
                walk={120}
                x={1020}
                y={396}
                s={1.6}
                fill="#023055"
              />
            </>
          )}
        </>
      )}
    </svg>
  );
}

/** Small companion pictures for Awareness, Commitment and Evolve. */
export function StageScene({ stage }: { stage: 0 | 1 | 2 }) {
  const sunY = [104, 82, 60][stage];
  return (
    <svg className="stage-scene" viewBox="0 0 360 210" aria-hidden="true">
      <rect
        width="360"
        height="210"
        fill={["#d0eeef", "#e4f3ea", "#f8e2b9"][stage]}
      />
      <g fill="none" strokeLinecap="round" opacity="0.6">
        <path
          d={`M${180 + 52} ${sunY - 40} A66 66 0 0 0 ${180 - 66} ${sunY}`}
          stroke="#d4983d"
          strokeWidth="5"
        />
        <path
          d={`M${180 + 38} ${sunY - 34} A51 51 0 0 0 ${180 - 51} ${sunY}`}
          stroke="#1a9c8f"
          strokeWidth="4"
        />
      </g>
      <circle cx="180" cy={sunY} data-rise="" r="32" fill="#d99f45" />
      <Cloud x={36} y={56} s={0.42} />
      <Cloud x={286} y={42} s={0.5} slow />
      <path
        d="M0 128 C60 92 110 100 170 122 C230 144 290 90 360 108 V210 H0 Z"
        fill="#93d1cb"
      />
      <path
        d="M146 150 C160 176 150 190 154 210 H206 C214 186 200 172 212 150 Z"
        fill="#bfe8ea"
      />
      <Pine x={36} y={138} s={0.62} fill="#0d6b7a" />
      <Pine x={66} y={136} s={0.44} fill="#1a7f86" />
      <Pine x={334} y={134} s={0.6} fill="#0d6b7a" />
      <path
        d="M0 142 C50 132 100 132 132 136 C142 138 146 142 146 148 C140 170 138 188 142 210 H0 Z"
        fill="#0a4a68"
      />
      <path
        d="M360 136 C310 128 262 130 230 135 C218 137 214 142 214 148 C220 170 222 188 218 210 H360 Z"
        fill="#0a4a68"
      />
      {stage === 1 && (
        <path
          data-grow=""
          d="M128 134 Q154 126 182 125 L182 132 Q154 133 128 142 Z"
          fill="#e6b660"
        />
      )}
      {stage === 2 && (
        <g data-grow="">
          <path
            d="M126 134 Q180 114 234 134 L234 152 L226 152 Q180 112 134 152 L126 152 Z"
            fill="#023055"
          />
          <path
            d="M126 134 Q180 114 234 134 L234 140 Q180 120 126 140 Z"
            fill="#e6b660"
          />
        </g>
      )}
      <Person
        walk={-50}
        x={[108, 146, 168][stage]}
        y={[135, 131, 126][stage]}
        s={0.86}
        fill="#02807a"
      />
      <Person
        walk={stage === 2 ? 50 : 0}
        x={[244, 240, 196][stage]}
        y={[135, 135, 127][stage]}
        s={0.8}
        fill="#023055"
      />
      <Person x={[270, 266, 250][stage]} y={134} s={0.86} fill="#023055" />
      <Person x={[296, 292, 276][stage]} y={133} s={0.78} fill="#023055" />
    </svg>
  );
}
