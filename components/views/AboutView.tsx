"use client";

import React from "react";
import { PageId } from "../Navbar";
import {
  Check,
  Footprints,
  Globe,
  Handshake,
  Layers,
  Scale,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import PageHead from "../PageHead";
import { Hills, HubSpot } from "../Spots";

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

const WHY = [
  {
    icon: Globe,
    text: "Two decades of experience across industries and geographies, working closely with senior leadership.",
  },
  {
    icon: Layers,
    text: "First-hand understanding of perspectives across levels of an organisation.",
  },
  {
    icon: Sprout,
    text: "A practical interest in the impact of leadership behaviour on performance, trust and working relationships.",
  },
  {
    icon: Handshake,
    text: "A personal, one-to-one approach that starts with your real challenges rather than a standard off-the-shelf intervention.",
  },
];

const VIEWS = [
  {
    icon: ShieldCheck,
    title: "Trust is not a soft extra",
    text: "It affects how people communicate, collaborate, raise concerns, make decisions and take responsibility.",
  },
  {
    icon: Footprints,
    title: "Ownership is different from compliance",
    text: "Compliance is doing what one is told. Ownership includes thinking, taking initiative and being accountable for outcomes.",
  },
  {
    icon: Scale,
    title: "Leadership is not about being nice",
    text: "Nor is it about avoiding difficult decisions. It is about being clear, fair, dependable, capable and willing to listen and adapt.",
  },
  {
    icon: Users,
    title: "The founder is not the only factor",
    text: "The team’s attitude, competence and context matter too. The founder can, however, influence the environment through their own judgement and behaviour.",
  },
];

const FOUNDERS = [
  "Your business has gained traction, and more people have joined than you can work closely with every day.",
  "Important decisions and problems still come back to you.",
  "You want more initiative, ideas and ownership from the team.",
  "You have less time than you would like for strategic thinking and growth.",
  "You are willing to look at your own behaviour and invest time in changing it.",
];

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <section id="view-about">
      <PageHead title="About Sandeep" scene="path" />

      <div className="wrap sec split">
        <p className="statement">
          I have spent two decades working across industries and geographies,
          closely observing and working with senior leaders and teams. That
          experience has shown me how much a leader’s everyday behaviour can
          influence the way people work together and deliver.
        </p>
        <div className="stack">
          <p className="lead">
            I am interested in making leadership practical and relevant—not
            adding another layer of theory. I work with founders to understand
            their own context, look at how their leadership is experienced and
            practise behaviours that help build trust and ownership.
          </p>
          <p className="lead">
            The knowledge is not new or mysterious. It is found in research,
            books and wisdom traditions. The challenge is bringing it into
            everyday situations in a way that is useful to a busy founder.
          </p>
        </div>
      </div>

      <Hills from="#ffffff" mid="#c0e4e0" to="#f8e2b9" trees />
      <div className="field-dawn">
        <div className="wrap sec sec-tight">
          <h2 className="h2">Why work with Sandeep</h2>
          <ul className="cells cells-2">
            {WHY.map(({ icon: Icon, text }) => (
              <li key={text} className="cell">
                <span className="chip">
                  <Icon aria-hidden="true" />
                </span>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Hills from="#f8e2b9" mid="#5bb8b0" to="#023055" trees flip />
      <div className="field-ink">
        <div className="wrap sec sec-tight">
          <h2 className="h2">How I think about leadership</h2>
          <ul className="cells cells-2 cells-dark">
            {VIEWS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="cell">
                <span className="chip chip-gold">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h3 className="h3">{title}</h3>
                  <p className="copy soft-on-dark mt-3">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Hills from="#023055" mid="#0a4a68" to="#def3f1" />
      <div className="field-sky">
        <div className="wrap sec sec-tight split">
          <div className="stack">
            <h2 className="h2">Who I work with</h2>
            <p className="lead">
              I work with founders whose businesses have grown beyond the small,
              closely connected team they started with. You may recognise some
              of this:
            </p>
            <HubSpot />
          </div>
          <div className="stack">
            <ul className="rows">
              {FOUNDERS.map((item) => (
                <li key={item} className="row">
                  <span className="chip chip-small">
                    <Check aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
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
