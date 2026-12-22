"use client";

import React from "react";
import { PageId } from "../Navbar";
import PageHead from "../PageHead";
import { ClipboardList, Footprints, MessagesSquare, Users } from "lucide-react";
import { StageScene } from "../Scene";
import { Hills, LoopSpot } from "../Spots";

interface FrameworkViewProps {
  onNavigate: (page: PageId) => void;
}

const CYCLE = [
  "The founder notices that people are not taking enough initiative or ownership.",
  "The founder responds with more monitoring, tighter controls, more approvals, pressure, or hiring and replacing people.",
  "Team members may become more cautious, dependent or reluctant to speak up.",
  "The founder sees even less initiative and feels compelled to get more involved.",
  "The cycle repeats, consuming the founder’s time and energy and making growth harder.",
];

const STAGES = [
  {
    letter: "A",
    name: "Awareness",
    lead: "Understand your leadership behaviour, the experience of your team and the situations where trust or ownership may be affected.",
    detail:
      "We look at your current situation and how your team experiences your leadership, and notice the gap between intention and impact.",
  },
  {
    letter: "C",
    name: "Commitment",
    lead: "Choose the behaviours that matter most and decide what you are willing to practise differently.",
    detail:
      "We keep to a small number of meaningful behaviours, and build the courage and willingness to practise them in actual business situations.",
  },
  {
    letter: "E",
    name: "Evolve",
    lead: "Apply the changes in everyday work, reflect on what happens and use feedback to keep improving.",
    detail:
      "Leadership behaviour is like a muscle. Awareness matters, but change comes through repeated practice in real situations, until the new behaviours become more consistent.",
  },
];

const INCLUDES = [
  {
    icon: ClipboardList,
    text: "A founder reflection",
  },
  {
    icon: Users,
    text: "Selected feedback from team members",
  },
  {
    icon: MessagesSquare,
    text: "Individual coaching conversations",
  },
  {
    icon: Footprints,
    text: "Practical actions between sessions",
  },
];

export default function FrameworkView({ onNavigate }: FrameworkViewProps) {
  return (
    <section id="view-framework">
      <PageHead title="The ACE approach" scene="together">
        <p className="lead">
          A practical, time-bound coaching journey built around three stages:
          Awareness, Commitment and Evolve. It is a way of working through
          change, not a promise of instant transformation.
        </p>
      </PageHead>

      <div className="wrap sec split">
        <div className="stack">
          <h2 className="h2">The cycle that keeps the problem going</h2>
          <LoopSpot />
        </div>
        <ol className="cycle">
          {CYCLE.map((item, i) => (
            <li key={item} className="cycle-item">
              <span className="cycle-dot">{i + 1}</span>
              <p className="lead">{item}</p>
            </li>
          ))}
        </ol>
      </div>

      <Hills from="#ffffff" mid="#c0e4e0" to="#f8e2b9" trees />
      <div className="field-dawn">
        <div className="wrap sec sec-tight">
          <p className="statement">
            The starting point for changing this cycle is inside-out: first
            understand your own behaviour and its impact, then work on the
            leadership practices and team conditions that enable ownership.
          </p>
        </div>
      </div>

      <Hills from="#f8e2b9" mid="#5bb8b0" to="#023055" trees flip />
      <div className="field-ink">
        <div className="wrap sec sec-tight">
          <h2 className="h2">Three stages</h2>
          <div className="mt-14 space-y-16">
            {STAGES.map(({ letter, name, lead, detail }, i) => (
              <div key={name} className="split middle zig">
                <StageScene stage={i as 0 | 1 | 2} />
                <div className="stack">
                  <div className="flex items-center gap-4">
                    <span className="grid place-items-center w-14 h-14 rounded-full bg-[#e6b660] text-ink-900 text-2xl font-semibold font-serif">
                      {letter}
                    </span>
                    <h3 className="h2">{name}</h3>
                  </div>
                  <p className="lead">{lead}</p>
                  <p className="copy soft-on-dark">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Hills from="#023055" mid="#0a4a68" to="#def3f1" />
      <div className="field-sky">
        <div className="wrap sec sec-tight split">
          <h2 className="h2">What the work may include</h2>
          <div className="stack">
            <ul className="cells cells-2">
              {INCLUDES.map(({ icon: Icon, text }) => (
                <li key={text} className="cell">
                  <span className="chip">
                    <Icon aria-hidden="true" />
                  </span>
                  <p className="font-semibold">{text}</p>
                </li>
              ))}
            </ul>
            <p className="copy">
              The work is personal and one-to-one, and starts with your real
              challenges rather than a standard programme. The exact scope is
              agreed after an initial conversation.
            </p>
            <div className="btns">
              <button
                type="button"
                className="btn btn-ink"
                onClick={() => onNavigate("contact")}
              >
                Book a conversation
              </button>
              <button
                type="button"
                className="btn btn-white"
                onClick={() => onNavigate("reflection")}
              >
                Take the reflection
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
