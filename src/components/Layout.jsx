import { useState, useRef, useEffect } from "react";
import {
  Phone,
  Menu,
  X,
  MessageCircle,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import { business as b } from "../data/business";
import { tel, chat, pages, paths, url } from "../data/site";

export function Brand() {
  return (
    <a className="brand" href="/">
      <img width="52" height="52" src="/media/logo.png" alt="" />
      <span>
        Shreeji<span>Travels</span>
      </span>
    </a>
  );
}
function Links({ path }) {
  return paths.slice(0, 6).map((p) => (
    <a key={p} href={url(p)} aria-current={p === path ? "page" : undefined}>
      {pages[p][0]}
    </a>
  ));
}
export function Header({ path }) {
  const [open, toggle] = useState(false),
    [solid, setSolid] = useState(false);
  const trigger = useRef(),
    header = useRef();
  useEffect(() => {
    function update() {
      setSolid(window.scrollY > 28);
    }
    function dismiss(e) {
      if (!header.current.contains(e.target)) toggle(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", dismiss);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);
  return (
    <header
      ref={header}
      className={open || solid ? "solid" : ""}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          toggle(false);
          trigger.current.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          toggle(false);
      }}
    >
      <div className="wrap row">
        <Brand />
        <button
          className="menu"
          aria-label="Navigation menu"
          aria-expanded={open}
          aria-controls="nav"
          ref={trigger}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="nav"
          className={open ? "shown" : ""}
          onClick={() => toggle(false)}
        >
          <Links path={path} />
          <a className="call" href={"tel:" + tel}>
            <Phone /> +91 {b.phones[0]}
          </a>
        </nav>
        <a href="#inquiry" onClick={() => toggle(false)} className="btn">
          Get a Quote <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
export function Actions() {
  return (
    <div className="actions">
      <a href="#inquiry" className="btn">
        Plan your trip <ArrowRight />
      </a>
      <a
        href={
          chat +
          encodeURIComponent(
            "Hello Shreeji Travels, can we discuss a group trip?",
          )
        }
        className="btn outline"
      >
        <MessageCircle />
        Chat on WhatsApp
      </a>
    </div>
  );
}
export function Footer() {
  return (
    <footer className="forest">
      <div className="wrap">
        <div className="foot">
          <div>
            <Brand />
            <p>
              Private group travel from Chandigarh, Tricity and Baddi to
              destinations across India.
            </p>
          </div>
          <div>
            <strong>Explore</strong>
            <Links />
          </div>
          <div>
            <strong>Travel with us</strong>
            {[
              "Family trips",
              "Group tours",
              "Corporate travel",
              "Pilgrimages",
              "Wedding transport",
            ].map((s, i) => (
              <a key={s} href={"/services/#service-" + i}>
                {s}
              </a>
            ))}
          </div>
          <div>
            <strong>Get in touch</strong>
            {b.phones.map((p) => (
              <a key={p} href={"tel:+91" + p}>
                +91 {p}
              </a>
            ))}
            <a href={"mailto:" + b.email}>{b.email}</a>
            <a href={chat + "Trip%20enquiry"}>
              WhatsApp <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="fine">
          <span>
            &copy; {new Date().getFullYear()} {b.name}
          </span>
          <a href="/privacy/">Privacy policy</a>
          <a href="/terms/">Terms &amp; conditions</a>
          <a href="#main">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
      <div className="bar">
        <a href={"tel:" + tel}>
          <Phone />
          Call
        </a>
        <a href={chat + "Trip%20enquiry"}>
          <MessageCircle />
          WhatsApp
        </a>
        <a href="#inquiry">
          Get Quote <ArrowUpRight />
        </a>
      </div>
    </footer>
  );
}
