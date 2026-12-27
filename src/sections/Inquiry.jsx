import { useState, useRef } from "react";
import {
  ArrowRight,
  MapPin,
  Navigation,
  CalendarDays,
  Users,
} from "lucide-react";
import { chat, routes } from "../data/site";
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
export default function Inquiry({ city, destination, select, track }) {
  const [open, expand] = useState(false),
    [type, setType] = useState("One-way"),
    [date, setDate] = useState("");
  const started = useRef(false);
  function submit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    f.elements.Departure.min = today();
    for (const field of f.querySelectorAll("input")) {
      field.setCustomValidity(
        field.required && !field.value.trim()
          ? "Please enter " + field.name.toLowerCase()
          : "",
      );
    }
    for (const field of f.querySelectorAll('[type="date"]')) {
      const parsed = new Date(field.value + "T00:00:00Z");
      if (
        !Number.isFinite(parsed.getTime()) ||
        parsed.toISOString().slice(0, 10) !== field.value
      ) {
        field.setCustomValidity("Enter a valid date in YYYY-MM-DD format.");
      } else if (field.value < field.min) {
        field.setCustomValidity(
          field.name === "Return"
            ? "Return must be on or after departure."
            : "Choose today or a future date.",
        );
      }
    }
    if (!f.reportValidity()) return;
    if (!open) {
      expand(true);
      requestAnimationFrame(() => f.elements.Name.focus());
      return;
    }
    const lines = ["Hello Shreeji Travels, please quote for this trip."];
    for (const [k, v] of new FormData(f))
      if (v.trim()) lines.push(k + ": " + v.trim());
    track("contact_form_submit");
    track("quote_completed");
    track("whatsapp_click");
    window.location.assign(chat + encodeURIComponent(lines.join("\n")));
  }
  return (
    <form
      noValidate
      id="inquiry"
      className="wrap"
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track("quote_started");
        }
      }}
      onInput={(e) => e.target.setCustomValidity("")}
      onSubmit={submit}
    >
      <div className="tripTop">
        <div className="tripTypes" role="group" aria-label="Trip type">
          {["One-way", "Round trip", "Multi-day tour"].map((t) => (
            <label key={t}>
              <input
                type="radio"
                name="Trip"
                value={t}
                checked={type === t}
                onChange={() => setType(t)}
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
        <span className="progress">
          Trip enquiry &nbsp; / &nbsp; Step {open ? "2" : "1"} of 2
        </span>
      </div>
      <div
        className={
          "fields" +
          (type === "One-way" ? "" : " returning") +
          (open ? " expanded" : "")
        }
      >
        <label>
          <MapPin />
          Pickup
          <input
            required
            name="Pickup"
            list="cities"
            defaultValue={city}
            placeholder="Where from?"
            maxLength="90"
          />
        </label>
        <datalist id="cities">
          {["Chandigarh", "Tricity", "Baddi"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </datalist>
        <label>
          <Navigation />
          Destination
          <input
            required
            name="Destination"
            list="places"
            value={destination}
            onChange={(e) => select(e.target.value)}
            placeholder="Where to?"
            maxLength="90"
          />
        </label>
        <datalist id="places">
          {routes
            .flatMap(([, place, , more]) => [place, ...more])
            .map((place) => (
              <option key={place} value={place} />
            ))}
        </datalist>
        <label>
          <CalendarDays />
          Departure
          <input
            type="date"
            placeholder="YYYY-MM-DD"
            required
            name="Departure"
            ref={(field) => {
              if (field) field.min = today();
            }}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              e.target.form.elements.Return?.setCustomValidity("");
            }}
          />
        </label>
        {type !== "One-way" && (
          <label>
            <CalendarDays />
            Return date
            <input
              name="Return"
              type="date"
              placeholder="YYYY-MM-DD"
              required
              min={date || today()}
            />
          </label>
        )}
        <label>
          <Users />
          Passengers
          <select name="Passengers" required defaultValue="">
            <option value="" disabled>
              1 to 22
            </option>
            {Array.from({ length: 22 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        </label>
        {!open && (
          <button className="btn dark">
            Continue <ArrowRight />
          </button>
        )}
      </div>
      {open && (
        <div className="more">
          <h3 className="wide">Your contact details</h3>

          <label>
            Your name
            <input
              autoComplete="name"
              name="Name"
              pattern=".*[\p{L}].*"
              title="Include your name"
              required
              maxLength="70"
            />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              autoComplete="tel"
              name="Phone"
              required
              pattern="[+]?[0-9]{7,15}"
              placeholder="+919876543210"
              title="Enter 7 to 15 digits without spaces, optionally starting with +"
            />
          </label>
          <label className="wide">
            Additional requests (optional)
            <textarea
              name="Requirements"
              maxLength="500"
              placeholder="Stops, bags, pickup time…"
            />
          </label>
          <p className="wide">
            Review and send in WhatsApp. Your trip is only confirmed after
            agreement with Shreeji Travels. <a href="/privacy/">Privacy</a>
          </p>
          <button className="btn dark wide">
            Request quote on WhatsApp <ArrowRight />
          </button>
        </div>
      )}
    </form>
  );
}
