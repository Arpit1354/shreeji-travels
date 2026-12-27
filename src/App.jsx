import { useState, useRef } from "react";
import {
  Camera,
  ArrowDown,
  ArrowRight,
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-react";
import { business as b } from "./data/business";
import { chat, pages, track, tel } from "./data/site";
import { Photo } from "./components/Photo";
import { Header, Footer, Actions } from "./components/Layout";
import { Gallery, VehicleViewer } from "./sections/Fleet";
import {
  Destinations,
  Services,
  About,
  Process,
  Questions,
  Contact,
  Guide,
} from "./sections/Travel";
import Inquiry from "./sections/Inquiry";

function Cover({ path, show }) {
  const [label, title, desc] = pages[path];
  const isHome = path === "/";
  const scene =
    {
      "/destinations": "jaipur",
      "/services": "kedarnath",
      "/about": "ladakh",
      "/contact": "ladakh",
      "/our-vehicle": "road",
    }[path] || "road";
  return (
    <section className={isHome ? "hero" : "hero inner"} id="home">
      <Photo
        id={scene}
        hero
        alt={scene === "road" ? "Force Traveller on a Himalayan road" : ""}
      />
      <div className="wrap heroBody">
        {isHome ? (
          <div className="heroCopy">
            <small className="kicker">Private group travel in India</small>
            <h1>
              Explore India,
              <br />
              <em>together.</em>
            </h1>
            <p>
              Hire a 22-seater AC Force Traveller for your group, with pickups
              in Chandigarh, Tricity and Baddi.
            </p>
            <Actions />
          </div>
        ) : (
          <div className="heroCopy">
            <nav aria-label="Breadcrumb">
              <a href="/">Home</a>
              <ArrowRight />
              {label}
            </nav>
            <h1>{title}</h1>
            <p>{desc}</p>
            {path === "/contact" && (
              <div className="actions">
                <a className="btn" href={"tel:" + tel}>
                  <Phone />
                  +91 {b.phones[0]}
                </a>
                <a className="btn outline" href={chat + "Trip%20enquiry"}>
                  <MessageCircle />
                  WhatsApp
                </a>
              </div>
            )}
          </div>
        )}
        {scene === "road" && (
          <button className="preview" onClick={() => show(0)}>
            <Camera />
            View vehicle photos
          </button>
        )}
        {path === "/destinations" && (
          <a className="preview" href="#journeys">
            Browse journeys <ArrowDown />
          </a>
        )}
      </div>
    </section>
  );
}

function Info({ path }) {
  const privacy = path === "/privacy";
  return (
    <article className="wrap info">
      <a href="/">Home</a> / {pages[path][0]}
      <h1>{pages[path][1]}</h1>
      {privacy ? (
        <>
          <h2>What you share</h2>
          <p>
            The form prepares a message in your browser. Continuing to WhatsApp
            passes your details to WhatsApp in a link that may remain in browser
            history. Send the message to share it with Shreeji Travels for trip
            planning.
          </p>
          <h2>Questions about your details</h2>
          <p>
            Avoid sensitive details. Contact{" "}
            <a href={"mailto:" + b.email}>{b.email}</a> about your data.
          </p>
        </>
      ) : (
        <>
          <h2>Before you book</h2>
          <p>
            An enquiry does not reserve a vehicle. Confirm the itinerary, total
            price, inclusions, payment schedule and cancellation terms directly
            with us before booking.
          </p>
          <h2>Changes to your plans</h2>
          <p>
            Reconfirm any changes to dates, stops or passenger numbers with
            Shreeji Travels.
          </p>
        </>
      )}
    </article>
  );
}
export default function App({ path }) {
  const [dest, select] = useState("");
  const [label] = pages[path],
    home = path === "/",
    city = path.startsWith("/tempo") ? label : "";
  const viewer = useRef();
  const [active, setActive] = useState(0);
  function show(i) {
    setActive(i);
    viewer.current.showModal();
    track("vehicle_gallery_view");
  }
  function choose(value) {
    select(value);
    track("destination_selected");
    const form = document.getElementById("inquiry");
    form.scrollIntoView({ block: "start" });
    const { Pickup, Departure } = form.elements;
    (Pickup.value ? Departure : Pickup).focus({ preventScroll: true });
  }
  const legal = ["/privacy", "/terms"].includes(path);
  return (
    <div
      className={legal ? "legal" : ""}
      onClick={(e) => {
        const href = e.target.closest("a")?.href || "";
        if (href.startsWith("tel:")) track("phone_click");
        if (href.startsWith(chat)) track("whatsapp_click");
      }}
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main">
        {legal ? <Info path={path} /> : <Cover path={path} show={show} />}
        <Inquiry city={city} destination={dest} select={select} track={track} />
        {city && <Guide city={city} />}
        {(home || path === "/destinations" || city) && (
          <Destinations choose={choose} full={!home} />
        )}
        {(home || path === "/our-vehicle") && <Gallery show={show} />}
        {(home || path === "/services") && <Services />}
        {(home || path === "/about") && <About />}
        {(home ||
          city ||
          ["/about", "/services", "/contact"].includes(path)) && <Process />}
        {(home || city || ["/our-vehicle", "/contact"].includes(path)) && (
          <Questions />
        )}
        {path === "/contact" ? (
          <section className="wrap contactList">
            <h2>Speak with {b.owner}</h2>
            <a href={"mailto:" + b.email}>{b.email}</a>
            <p>
              <MapPin /> Chandigarh, Tricity and Baddi
            </p>
          </section>
        ) : (
          <Contact />
        )}
      </main>
      <Footer />
      <VehicleViewer viewer={viewer} active={active} set={setActive} />
    </div>
  );
}
