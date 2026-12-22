import React from "react";
import {
  CircleHelp,
  Eye,
  Flame,
  ListChecks,
  MessageCircle,
  MessageCircleOff,
  Repeat,
  SlidersHorizontal,
  Stamp,
  Users,
} from "lucide-react";
import { Birds, Cloud, Person, Pine } from "./Scene";

// Section pictures, drawn with the same figures and colours as the landscape.

function Disc({
  x,
  y,
  r = 34,
  fill = "#ffffff",
  color = "#02756c",
  icon: Icon,
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
  color?: string;
  icon: React.ElementType;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} />
      <Icon
        x={x - r * 0.47}
        y={y - r * 0.47}
        width={r * 0.94}
        height={r * 0.94}
        color={color}
        strokeWidth={2}
      />
    </g>
  );
}

/** Everything comes back to the founder in the middle. */
export function HubSpot() {
  const points = [
    [92, 116, Stamp],
    [260, 52, CircleHelp],
    [428, 116, Flame],
    [452, 280, MessageCircle],
    [68, 280, ListChecks],
  ] as const;
  return (
    <svg className="spot" viewBox="0 0 520 440" aria-hidden="true">
      <circle cx="260" cy="226" r="206" fill="#def3f1" />
      <circle cx="260" cy="226" r="138" fill="#c0e4e0" />
      <path
        d="M58 268 C120 236 180 252 260 250 C340 248 400 236 464 262 A206 206 0 0 1 58 268 Z"
        fill="#93d1cb"
      />
      <path
        d="M66 298 C150 276 210 290 280 284 C350 278 410 280 454 296 A206 206 0 0 1 66 298 Z"
        fill="#1a9c8f"
      />
      <Pine x={148} y={296} s={0.8} fill="#0a4a68" />
      <Pine x={384} y={292} s={0.68} fill="#0d6b7a" />
      <g
        className="flow"
        fill="none"
        stroke="#d4983d"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M116 142 Q180 160 226 214" />
        <path d="M260 90 V178" />
        <path d="M404 142 Q340 160 294 214" />
        <path d="M416 276 Q350 262 300 266" />
        <path d="M104 276 Q170 262 220 266" />
      </g>
      <ellipse cx="260" cy="338" rx="62" ry="10" fill="#02756c" />
      <Person x={260} y={338} s={2.8} fill="#023055" />
      {points.map(([x, y, icon]) => (
        <Disc key={x + y} x={x} y={y} icon={icon} />
      ))}
    </svg>
  );
}

/** What the founder says, and the half that is heard. */
export function TalkSpot() {
  return (
    <svg className="spot" viewBox="0 0 520 440" aria-hidden="true">
      <circle cx="260" cy="226" r="206" fill="#fdf3de" />
      <circle cx="260" cy="150" r="50" fill="#e6b660" />
      <path
        d="M56 244 C120 206 190 232 250 238 C330 246 390 200 464 236 A206 206 0 0 1 56 244 Z"
        fill="#c0e4e0"
      />
      <path
        d="M60 286 C110 270 160 268 214 274 C226 276 230 282 228 292 C220 340 222 380 228 429 A206 206 0 0 1 60 286 Z"
        fill="#0a4a68"
      />
      <path
        d="M60 286 C110 270 160 268 214 274 C226 276 230 282 228 292 C170 284 110 286 62 300 Z"
        fill="#1a9c8f"
      />
      <path
        d="M460 286 C410 270 360 268 306 274 C294 276 290 282 292 292 C300 340 298 380 292 429 A206 206 0 0 0 460 286 Z"
        fill="#0a4a68"
      />
      <path
        d="M460 286 C410 270 360 268 306 274 C294 276 290 282 292 292 C350 284 410 286 458 300 Z"
        fill="#1a9c8f"
      />
      <Person walk={-40} x={176} y={279} s={2} fill="#02756c" />
      <Person walk={40} x={344} y={279} s={1.8} fill="#023055" />
      <Person walk={40} x={384} y={280} s={1.6} fill="#0a4a68" />
      <Person walk={40} x={420} y={282} s={1.75} fill="#023055" />
      <g className="bob">
        <path
          d="M58 62 h130 a20 20 0 0 1 20 20 v48 a20 20 0 0 1 -20 20 h-6 l-2 26 l-26 -26 h-96 a20 20 0 0 1 -20 -20 v-48 a20 20 0 0 1 20 -20 Z"
          fill="#02756c"
        />
        <path
          d="M66 92 h108 M66 108 h108 M66 124 h64"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
      <g className="bob" style={{ animationDelay: "-1.8s" }}>
        <path
          d="M352 82 h108 a20 20 0 0 1 20 20 v40 a20 20 0 0 1 -20 20 h-62 l-24 24 l-2 -24 h-20 a20 20 0 0 1 -20 -20 v-40 a20 20 0 0 1 20 -20 Z"
          fill="#ffffff"
          stroke="#023055"
          strokeWidth="4"
          strokeDasharray="10 9"
        />
        <path
          d="M362 114 h24 M404 114 h10 M362 132 h42"
          stroke="#93d1cb"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** A lantern that lets the founder see who is there. */
export function LanternSpot() {
  return (
    <svg className="spot-wide" viewBox="0 0 560 300" aria-hidden="true">
      <defs>
        <radialGradient id="lantern-light">
          <stop offset="0" stopColor="#f8e2b9" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#e6b660" stopOpacity="0.45" />
          <stop offset="1" stopColor="#e6b660" stopOpacity="0" />
        </radialGradient>
        <clipPath id="lantern-frame">
          <rect width="560" height="300" rx="28" />
        </clipPath>
      </defs>
      <g clipPath="url(#lantern-frame)">
        <rect width="560" height="300" fill="#023055" />
        {[
          [60, 50],
          [130, 92],
          [206, 40],
          [330, 60],
          [420, 34],
          [500, 84],
          [466, 128],
          [40, 130],
        ].map(([x, y], i) => (
          <circle
            key={x}
            className="twinkle"
            style={{ animationDelay: `${-i * 0.7}s` }}
            cx={x}
            cy={y}
            r={i % 2 ? 2.4 : 3.4}
            fill="#f8e2b9"
          />
        ))}
        <path
          d="M0 190 C120 140 220 176 320 180 C420 184 480 150 560 172 V300 H0 Z"
          fill="#0a4a68"
        />
        <circle
          className="glow"
          cx="272"
          cy="196"
          r="180"
          fill="url(#lantern-light)"
        />
        <path d="M0 246 C160 226 340 230 560 240 V300 H0 Z" fill="#02756c" />
        <Pine x={62} y={244} s={1.1} fill="#0d5a70" />
        <Pine x={112} y={242} s={0.75} fill="#0d5a70" />
        <Pine x={520} y={242} s={1} fill="#0d5a70" />
        <Person x={214} y={246} s={2} fill="#ffffff" />
        <path
          d="M230 196 L266 184"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M258 188 h22 l5 34 h-32 Z"
          fill="#f8e2b9"
          stroke="#d4983d"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Person walk={50} x={350} y={246} s={1.75} fill="#93d1cb" />
        <Person walk={50} x={390} y={246} s={1.6} fill="#5bb8b0" />
        <Person walk={50} x={430} y={246} s={1.7} fill="#93d1cb" />
      </g>
    </svg>
  );
}

/** Walking the path side by side. */
export function WalkSpot() {
  return (
    <svg className="spot" viewBox="0 0 520 440" aria-hidden="true">
      <defs>
        <clipPath id="walk-frame">
          <circle cx="260" cy="226" r="206" />
        </clipPath>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path
          d="M430 62 A236 236 0 0 0 26 262"
          stroke="#d4983d"
          strokeWidth="9"
        />
        <path
          d="M90 392 A236 236 0 0 0 494 190"
          stroke="#13c2c2"
          strokeWidth="9"
        />
      </g>
      <g clipPath="url(#walk-frame)">
        <rect width="520" height="440" fill="#d0eeef" />
        <circle cx="300" cy="170" r="54" fill="#e6b660" />
        <Cloud x={90} y={120} s={0.8} />
        <Cloud x={370} y={104} s={0.7} slow />
        <Birds x={176} y={96} s={0.7} />
        <path
          d="M0 230 C120 160 220 220 320 214 C400 210 460 180 520 200 V440 H0 Z"
          fill="#93d1cb"
        />
        <path d="M0 280 C140 230 260 262 520 244 V440 H0 Z" fill="#1a9c8f" />
        <path
          d="M318 254 C380 280 300 300 260 330 C220 360 200 400 210 440 H380 C350 390 410 350 420 316 C430 280 390 262 350 252 Z"
          fill="#f8e2b9"
        />
        <Pine x={116} y={300} s={1.5} fill="#0a4a68" />
        <Pine x={168} y={290} s={1} fill="#0d6b7a" />
        <Pine x={446} y={272} s={1.05} fill="#0a4a68" />
        <Person walk={-30} x={272} y={384} s={2.5} fill="#023055" />
        <Person walk={-30} x={340} y={378} s={2.4} fill="#d4983d" />
      </g>
    </svg>
  );
}

/** The loop the founder is caught in. */
export function LoopSpot() {
  const icons = [Eye, SlidersHorizontal, MessageCircleOff, Users, Repeat];
  return (
    <svg className="spot" viewBox="0 0 520 440" aria-hidden="true">
      <circle cx="260" cy="220" r="160" fill="#def3f1" />
      <circle
        className="turn"
        cx="260"
        cy="220"
        r="160"
        fill="none"
        stroke="#d4983d"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="4 16"
      />
      <path
        d="M118 262 C180 240 330 250 402 262 A150 150 0 0 1 118 262 Z"
        fill="#1a9c8f"
      />
      <Pine x={180} y={268} s={0.8} fill="#0a4a68" />
      <Pine x={344} y={266} s={0.66} fill="#0d6b7a" />
      <Person x={260} y={296} s={2.5} fill="#023055" />
      {icons.map((icon, i) => {
        const angle = ((i * 72 - 90) * Math.PI) / 180;
        return (
          <Disc
            key={i}
            x={Math.round(260 + Math.cos(angle) * 160)}
            y={Math.round(220 + Math.sin(angle) * 160)}
            r={36}
            fill="#02756c"
            color="#ffffff"
            icon={icon}
          />
        );
      })}
    </svg>
  );
}

/** Time running through the founder's day. */
export function ClockSpot() {
  return (
    <svg className="spot-clock" viewBox="0 0 300 220" aria-hidden="true">
      <path
        d="M10 206 C60 166 110 184 160 180 C220 176 250 158 292 190 V220 H10 Z"
        fill="#1a9c8f"
      />
      <Pine x={44} y={196} s={0.9} fill="#0a4a68" />
      <Pine x={262} y={188} s={0.75} fill="#0d6b7a" />
      <circle cx="150" cy="104" r="86" fill="#023055" />
      <circle cx="150" cy="104" r="70" fill="#ffffff" />
      <path d="M150 104 V34 A70 70 0 0 1 211 139 Z" fill="#f8e2b9" />
      <g stroke="#0a4a68" strokeWidth="5" strokeLinecap="round">
        <path d="M150 44 v8 M150 156 v8 M90 104 h8 M202 104 h8" />
        <path d="M150 104 L184 124" strokeWidth="7" />
        <path
          className="hand"
          d="M150 104 V60"
          stroke="#d4983d"
          strokeWidth="6"
        />
      </g>
      <circle cx="150" cy="104" r="7" fill="#023055" />
    </svg>
  );
}

/** Ground along the foot of each half: the founder's side, then the team's. */
export function SideGround({ side }: { side: "founder" | "team" }) {
  return side === "founder" ? (
    <svg
      className="ground"
      viewBox="0 0 720 190"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      <path
        d="M0 116 C140 70 260 110 380 96 C520 80 600 110 720 92 V190 H0 Z"
        fill="#c0e4e0"
      />
      <Pine x={90} y={134} s={0.95} fill="#0a4a68" />
      <Pine x={146} y={132} s={0.68} fill="#0d6b7a" />
      <Pine x={430} y={122} s={0.75} fill="#0d6b7a" />
      <path
        d="M0 138 C180 118 420 112 600 116 C640 117 656 122 652 134 C640 156 636 174 642 190 H0 Z"
        fill="#1a9c8f"
      />
      <Person walk={-60} x={566} y={121} s={1.7} fill="#023055" />
    </svg>
  ) : (
    <svg
      className="ground"
      viewBox="0 0 720 190"
      preserveAspectRatio="xMinYMax slice"
      aria-hidden="true"
    >
      <path
        d="M0 92 C120 110 220 76 360 98 C500 118 600 76 720 104 V190 H0 Z"
        fill="#0a4a68"
      />
      <Pine x={420} y={122} s={0.8} fill="#0d6b7a" />
      <Pine x={600} y={130} s={1} fill="#0d6b7a" />
      <Pine x={652} y={132} s={0.7} fill="#1a7f86" />
      <path
        d="M720 138 C540 118 300 112 120 116 C80 117 64 122 68 134 C80 156 84 174 78 190 H720 Z"
        fill="#02756c"
      />
      <Person walk={60} x={150} y={121} s={1.6} fill="#f8e2b9" />
      <Person walk={60} x={190} y={121} s={1.45} fill="#93d1cb" />
      <Person walk={60} x={230} y={120} s={1.65} fill="#e6b660" />
      <Person walk={60} x={270} y={120} s={1.5} fill="#bfe8ea" />
    </svg>
  );
}

/** Rolling edge that carries one section's colour into the next. */
export function Hills({
  from,
  mid,
  to,
  trees = false,
  flip = false,
}: {
  from: string;
  mid: string;
  to: string;
  trees?: boolean;
  flip?: boolean;
}) {
  return (
    <div className="hills" style={{ background: from }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="xMidYMax slice"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <path
          d="M0 74 C180 14 340 40 560 58 C800 78 960 8 1180 26 C1300 36 1380 60 1440 48 V121 H0 Z"
          fill={mid}
        />
        {trees && (
          <>
            <Pine x={250} y={76} s={0.72} fill="#0a4a68" />
            <Pine x={296} y={78} s={0.5} fill="#0d6b7a" />
            <Pine x={1080} y={70} s={0.7} fill="#0d6b7a" />
            <Pine x={1130} y={72} s={0.52} fill="#0a4a68" />
          </>
        )}
        <path
          d="M0 100 C240 48 460 72 720 90 C980 108 1220 52 1440 84 V121 H0 Z"
          fill={to}
        />
      </svg>
    </div>
  );
}
