import { DestinationFilm } from "./DestinationFilm";
import { useEffect } from "react";
import {
  Phone,
  ArrowUpRight,
  Mountain,
  Compass,
  BriefcaseBusiness,
  Heart,
  Users,
  Plane,
  GraduationCap,
  Route,
  CircleCheck,
  MessageCircle,
  ClipboardList,
  Plus,
} from "lucide-react";
import { Photo } from "../components/Photo";
import { Actions } from "../components/Layout";
import { business as b } from "../data/business";
import {
  pages,
  tel,
  paths,
  routes,
  services,
  steps,
  faq,
  url,
} from "../data/site";
const regions = ["High Himalayas", "Rajasthan", "Uttarakhand", "Sacred cities"];
export function Destinations({ choose, full }) {
  return (
    <section id="journeys" className="wrap block">
      <div className="sectionHead">
        <div>
          <small className="kicker">Destination guide</small>
          <h2>
            Where to <em>next?</em>
          </h2>
        </div>
        <a className="line" href={full ? "#inquiry" : "/destinations/"}>
          {full ? "Request a custom route" : "View all destinations"}{" "}
          <ArrowUpRight />
        </a>
      </div>
      <span id="card-hint" hidden>
        Add this destination to the enquiry form
      </span>
      <div className="cards">
        {routes.map(([id, name, desc, others], i) => (
          <article key={id}>
            <button
              className="postcard"
              onClick={() => choose(name)}
              aria-describedby="card-hint"
            >
              <Photo id={id} />
              <span className="cardCopy">
                <small>{regions[i]}</small>
                <span>{name}</span>
              </span>
              <span className="round">
                <ArrowUpRight />
              </span>
            </button>
            <p>{desc}</p>
            {full && (
              <div className="choices">
                {others.map((o) => (
                  <button key={o} onClick={() => choose(o)}>
                    {o}
                  </button>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      {!full && (
        <div className="morePlaces">
          <span>More places to explore</span>
          <div className="choices">
            {["Manali", "Shimla", "Amritsar", "Udaipur", "Vrindavan"].map(
              (o) => (
                <button key={o} onClick={() => choose(o)}>
                  {o}
                  <ArrowUpRight />
                </button>
              ),
            )}
          </div>
        </div>
      )}
      {full && (
        <p className="note">
          Choose a place to add it to your enquiry. Photos are illustrative.
          Travel dates and routes need confirmation.
        </p>
      )}
      <DestinationFilm choose={choose} />
    </section>
  );
}
const serviceIcons = [
  Users,
  Compass,
  BriefcaseBusiness,
  Mountain,
  Heart,
  Route,
  Plane,
  GraduationCap,
];
export function Services() {
  useEffect(() => {
    function reveal() {
      const section = document.getElementById(window.location.hash.slice(1));
      if (section?.matches("#services details")) section.open = true;
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <section className="wrap split" id="services">
      <div>
        <small className="kicker">Travel services</small>
        <h2>
          One ride, <em>many occasions.</em>
        </h2>
        <p>
          From a family wedding to a team offsite, start with the occasion and
          tell us where your group needs to be.
        </p>
        <a className="line" href="#inquiry">
          Plan a custom trip <ArrowUpRight />
        </a>
      </div>
      <div>
        {services.map(([t, d], i) => {
          const Icon = serviceIcons[i];
          return (
            <details key={t} id={"service-" + i}>
              <summary>
                <Icon />
                {t}
                <Plus />
              </summary>
              <p>{d}</p>
            </details>
          );
        })}
      </div>
    </section>
  );
}
export function About() {
  return (
    <section id="about" className="forest">
      <div className="wrap split">
        <div>
          <small className="kicker">About Shreeji Travels</small>
          <h2>
            Local roots. <em>Open roads.</em>
          </h2>
          <p>
            Based around Chandigarh, Tricity and Baddi, Shreeji Travels arranges
            private group journeys across India. Talk directly with {b.owner}{" "}
            about your pickup, rest stops and travel dates.
          </p>
          <a href={"tel:" + tel} className="line">
            <Phone />
            +91 {b.phones[0]}
          </a>
        </div>
        <div className="pickup">
          <small>Choose your pickup area</small>
          {paths.slice(6, 8).map((p) => (
            <a key={p} href={url(p)}>
              {pages[p][0]}
              {p.endsWith("chandigarh") ? " & Tricity" : ""}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
const stepIcons = [ClipboardList, MessageCircle, CircleCheck];
export function Process() {
  return (
    <section className="wrap block process">
      <small className="kicker">How booking works</small>
      <h2>
        From enquiry to <em>departure.</em>
      </h2>
      <ol className="steps">
        {steps.map(([t, d], i) => {
          const Icon = stepIcons[i];
          return (
            <li key={t}>
              <span className="stepIcon">
                <Icon />
              </span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
export function Questions() {
  return (
    <section className="wrap split questions">
      <div>
        <small className="kicker">Common questions</small>
        <h2>
          Before you <em>go.</em>
        </h2>
        <p>Need help with a specific trip?</p>
        <a className="line" href="/contact/">
          Contact us <ArrowUpRight />
        </a>
      </div>
      <div>
        {faq.map(([t, d]) => (
          <details key={t}>
            <summary>
              {t}
              <Plus />
            </summary>
            <p>{d}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section id="contact" className="forest">
      <Photo id="ladakh" large />
      <div className="wrap block">
        <small className="kicker">Get in touch</small>
        <h2>
          Let&rsquo;s plan your <em>next journey.</em>
        </h2>
        <Actions />
        <a className="line" href={"tel:" + tel}>
          <Phone /> Call +91 {b.phones[0]}
        </a>
      </div>
    </section>
  );
}
export function Guide({ city }) {
  return (
    <section className="wrap block guide">
      <h2>
        {city === "Baddi"
          ? "Organising a Baddi departure"
          : "From Tricity to the hills"}
      </h2>
      {city === "Baddi" ? (
        <>
          <p>
            For a workplace pickup, send the gate name and shift finish time.
            Check whether the vehicle can enter the premises or your group
            should meet outside.
          </p>
          <p>
            For family trips, include a nearby landmark and any stops along the
            way. If your group is returning to Baddi, select Round trip and
            share your return date.
          </p>
          <p>
            Call <a href={"tel:" + tel}>Shreeji Travels on +91 {b.phones[0]}</a>{" "}
            to check pickup arrangements and availability in Baddi.
          </p>
        </>
      ) : (
        <>
          <p>
            Planning a Chandigarh to Manali Tempo Traveller trip? Agree on a
            common Tricity meeting point, your first meal stop and the final
            hotel drop. Ask whether the approach road suits a 22-seater.
          </p>
          <p>
            For airport arrivals, share the last flight’s landing time and the
            total number of bags. For a corporate departure, include your
            meeting deadline.
          </p>
        </>
      )}
      <a href="/our-vehicle/">See the vehicle</a>
    </section>
  );
}
