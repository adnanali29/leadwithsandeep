"use client";

import React from "react";
import {
  AlarmClock,
  BatteryLow,
  CalendarClock,
  ClipboardCheck,
  CloudOff,
  DoorOpen,
  Hourglass,
  Link2,
  ListChecks,
  Lock,
  MessageCircleOff,
  Milestone,
  ShieldAlert,
  Signpost,
  Stamp,
  VolumeX,
  Wrench,
} from "lucide-react";
import { PageId } from "../Navbar";
import Scene, { StageScene } from "../Scene";
import {
  ClockSpot,
  Hills,
  HubSpot,
  LanternSpot,
  SideGround,
  TalkSpot,
  WalkSpot,
} from "../Spots";

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
}

const SITUATIONS = [
  {
    icon: ClipboardCheck,
    text: "You delegate, but find yourself checking and following up.",
  },
  {
    icon: Stamp,
    text: "Decisions wait for your approval, even when others could take them.",
  },
  {
    icon: Signpost,
    text: "You want people to show initiative, but often have to tell them what to do.",
  },
  {
    icon: CalendarClock,
    text: "You spend more time resolving day-to-day issues and less time thinking about the future.",
  },
  {
    icon: Link2,
    text: "You may be working harder than ever, yet the business still feels dependent on you.",
  },
];

const TEAM_SIDE = [
  {
    icon: Hourglass,
    text: "They may hesitate before making a decision.",
  },
  {
    icon: MessageCircleOff,
    text: "They may avoid raising a concern or disagreeing with you.",
  },
  {
    icon: ListChecks,
    text: "They may wait for instructions rather than take initiative.",
  },
  {
    icon: Milestone,
    text: "They may be unsure what they can decide independently.",
  },
  {
    icon: ShieldAlert,
    text: "They may feel that mistakes are not safe to discuss.",
  },
];

const COSTS = [
  {
    icon: Wrench,
    text: "Founder time spent checking, chasing, correcting and resolving issues.",
  },
  {
    icon: AlarmClock,
    text: "Decisions and projects delayed while people wait for approval.",
  },
  {
    icon: CloudOff,
    text: "Opportunities that are not acted on because nobody feels able to take the next step.",
  },
  {
    icon: DoorOpen,
    text: "Hiring, onboarding and lost productivity when people leave.",
  },
  {
    icon: VolumeX,
    text: "Meetings where people stay silent rather than raise a concern or offer an idea.",
  },
  {
    icon: Lock,
    text: "Skills and capability that are not fully used because people have limited room to decide.",
  },
  {
    icon: BatteryLow,
    text: "The founder’s reduced time and energy for strategy, customers and growth.",
  },
];

const ACE = [
  {
    name: "Awareness",
    text: "Understand your leadership behaviour, the experience of your team and the situations where trust or ownership may be affected.",
  },
  {
    name: "Commitment",
    text: "Choose the behaviours that matter most and decide what you are willing to practise differently.",
  },
  {
    name: "Evolve",
    text: "Apply the changes in everyday work, reflect on what happens and use feedback to keep improving.",
  },
];

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <section id="view-home">
      <div className="sky">
        <div className="wrap hero-text" data-intro="">
          <h1 className="h1">
            Your business has grown. Has your leadership grown with it?
          </h1>
          <p className="lead strong">
            I help early-stage founders see what their team sees—so they can
            lead in a way that earns real ownership, not just compliance.
          </p>
          <p className="lead">
            As your business grows, you cannot remain involved in every
            decision, task and problem. The next stage calls for a different way
            of leading—one that builds trust, clarity and ownership across the
            team.
          </p>
          <div className="btns center">
            <button
              type="button"
              className="btn btn-ink"
              onClick={() => onNavigate("reflection")}
            >
              Take the 3-minute Founder Leadership Reflection
            </button>
            <button
              type="button"
              className="btn btn-white"
              onClick={() => onNavigate("contact")}
            >
              Let’s have a conversation
            </button>
          </div>
        </div>
        <div className="hero-scene">
          <Scene />
        </div>
      </div>

      <div className="wrap sec split middle">
        <HubSpot />
        <div className="stack">
          <h2 className="h2">The situation many founders recognise</h2>
          <p className="lead">
            You started with a small team. Everyone was close to the work,
            decisions happened quickly and shared passion helped move things
            forward.
          </p>
          <p className="lead">
            Now the business is growing. More people are joining. You cannot be
            involved in everything, but too many things still come back to you.
          </p>
        </div>
      </div>

      <div className="halves">
        <div className="field field-sky">
          <div className="half-in stack">
            <h3 className="h3">What you may notice</h3>
            <ul className="rows">
              {SITUATIONS.map(({ icon: Icon, text }) => (
                <li key={text} className="row">
                  <span className="chip">
                    <Icon aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <SideGround side="founder" />
        </div>
        <div className="field field-ink">
          <div className="half-in stack">
            <h3 className="h3">The other side of the same environment</h3>
            <p className="copy soft-on-dark">
              You may see yourself as involved, committed and demanding because
              you care about the business and its standards. Your team may
              experience some of the same behaviours differently.
            </p>
            <ul className="rows">
              {TEAM_SIDE.map(({ icon: Icon, text }) => (
                <li key={text} className="row-dark">
                  <span className="chip">
                    <Icon aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <SideGround side="team" />
        </div>
      </div>

      <div className="wrap sec split">
        <p className="lead strong">
          This does not mean the founder is always wrong or the team is always
          right. It means there may be a gap worth understanding.
        </p>
        <p className="lead">
          If some of this sounds familiar, it may be time to look not only at
          what your team is doing, but also at how the team experiences your
          leadership.
        </p>
      </div>

      <Hills from="#ffffff" mid="#c0e4e0" to="#f8e2b9" trees />
      <div className="field-dawn">
        <div className="wrap sec sec-tight split middle">
          <TalkSpot />
          <div className="stack">
            <h2 className="kicker">The invisible gap</h2>
            <p className="statement">
              The gap between your intention and your team’s experience can
              affect trust—and trust influences whether people simply comply or
              genuinely take ownership.
            </p>
            <p className="lead">
              The way a founder listens, communicates, responds under pressure,
              follows through, gives feedback and handles mistakes shapes the
              working environment. These everyday behaviours can make it
              easier—or harder—for people to speak up, take initiative and be
              accountable.
            </p>
          </div>
        </div>
      </div>
      <Hills from="#f8e2b9" mid="#f0cd8c" to="#ffffff" flip />

      <div className="wrap sec sec-tight">
        <div className="split">
          <h2 className="h2">
            The invisible cost of the current way of working
          </h2>
          <div className="stack">
            <p className="lead">
              The cost is not always visible in a financial statement. It can
              show up in small, repeated delays and in the founder’s time and
              attention being consumed by work that could be owned elsewhere.
            </p>
            <p className="copy soft">
              These costs may have several causes. Making them visible is a
              practical place to start a conversation.
            </p>
            <button
              type="button"
              className="link"
              onClick={() => onNavigate("reflection")}
            >
              Explore it using your own estimates
            </button>
          </div>
        </div>
        <ul className="cells">
          {COSTS.map(({ icon: Icon, text }) => (
            <li key={text} className="cell">
              <span className="chip">
                <Icon aria-hidden="true" />
              </span>
              <p>{text}</p>
            </li>
          ))}
          <li className="cell-art" aria-hidden="true">
            <ClockSpot />
          </li>
        </ul>
      </div>

      <Hills from="#ffffff" mid="#c0e4e0" to="#def3f1" />
      <div className="field-sky">
        <div className="wrap sec sec-tight split">
          <div className="stack">
            <h2 className="h2">Why the usual responses may not be enough</h2>
            <p className="copy">
              When ownership is missing, it is natural to try more controls,
              closer monitoring, tighter approvals, pressure or even replacing
              people. Sometimes a change in roles or capability is necessary.
              But if the underlying working environment does not change, the
              same patterns can continue with new people.
            </p>
            <p className="copy">
              A leadership programme also needs to be connected to the founder’s
              actual situation. Generic advice or a one-off workshop may not
              help someone change what they do in the middle of a difficult
              conversation, a missed deadline or a high-pressure decision.
            </p>
          </div>
          <div className="stack">
            <LanternSpot />
            <h2 className="h2">Where change begins</h2>
            <p className="strong">
              The starting point is not blame. It is awareness.
            </p>
            <p className="copy">
              Understanding how your behaviour is experienced by others can help
              you see what is working, where there may be a gap and what is
              worth changing. From there, you can practise a different way of
              leading—one situation at a time.
            </p>
          </div>
        </div>
      </div>

      <Hills from="#def3f1" mid="#5bb8b0" to="#023055" trees flip />
      <div className="field-ink">
        <div className="wrap sec sec-tight">
          <div className="split">
            <h2 className="h2">The ACE approach</h2>
            <p className="lead soft-on-dark">
              A practical, time-bound coaching journey built around three
              stages.
            </p>
          </div>
          <ol
            className="stages"
            style={{ marginBlock: "clamp(40px, 5vw, 72px)" }}
          >
            {ACE.map(({ name, text }, i) => (
              <li key={name} className="stage">
                <StageScene stage={i as 0 | 1 | 2} />
                <h3 className="h3">{name}</h3>
                <p className="copy soft-on-dark">{text}</p>
              </li>
            ))}
          </ol>
          <div className="stack">
            <p className="copy soft-on-dark">
              The work may include a founder reflection, selected feedback from
              team members, individual coaching conversations and practical
              actions between sessions. The exact scope is agreed after an
              initial conversation.
            </p>
            <button
              type="button"
              className="link"
              onClick={() => onNavigate("framework")}
            >
              More about the ACE approach
            </button>
          </div>
        </div>
      </div>

      <Hills from="#023055" mid="#0a4a68" to="#ffffff" />
      <div className="wrap sec sec-tight split middle">
        <WalkSpot />
        <div className="stack">
          <h2 className="h2">About Sandeep</h2>
          <p className="lead">
            I have spent two decades working across industries and geographies,
            closely observing and working with senior leaders and teams. That
            experience has shown me how much a leader’s everyday behaviour can
            influence the way people work together and deliver.
          </p>
          <button
            type="button"
            className="link"
            onClick={() => onNavigate("about")}
          >
            Read more about Sandeep
          </button>
        </div>
      </div>

      <div className="sky">
        <div className="wrap hero-text">
          <h2 className="h2">
            You do not have to figure this out on your own. Start by
            understanding what may be happening in your team.
          </h2>
          <p className="lead">
            Take the short Founder Leadership Reflection or book an exploratory
            conversation to discuss the challenges you are facing as your
            business grows.
          </p>
          <div className="btns center">
            <button
              type="button"
              className="btn btn-ink"
              onClick={() => onNavigate("reflection")}
            >
              Take the reflection
            </button>
            <button
              type="button"
              className="btn btn-white"
              onClick={() => onNavigate("contact")}
            >
              Book a conversation
            </button>
          </div>
        </div>
        <div className="hero-scene">
          <Scene variant="together" />
        </div>
      </div>
    </section>
  );
}
