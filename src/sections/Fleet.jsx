import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
  Users,
  Snowflake,
  Luggage,
} from "lucide-react";
import { Photo } from "../components/Photo";
const shots = [
  ["van", "Force Traveller exterior"],
  ["cabin", "Passenger seating and centre aisle"],
  ["road", "Force Traveller on a mountain road"],
];
export function Gallery({ show }) {
  return (
    <section className="fleet" id="fleet">
      <div className="wrap split">
        <div className="shots">
          {shots.slice(0, 2).map(([id, alt], i) => (
            <button key={id} onClick={() => show(i)}>
              <Photo id={id} alt={alt} large />
              <span>
                <Expand />
                {i ? "Interior" : "Exterior"}
              </span>
            </button>
          ))}
        </div>
        <div>
          <small className="kicker">Your vehicle</small>
          <h2>
            Meet your <em>Traveller.</em>
          </h2>
          <p>
            From the first pickup to the last stop, everyone rides together in
            one private Force Traveller.
          </p>
          <ul className="specs">
            <li>
              <Users />
              Seating for up to 22 passengers
            </li>
            <li>
              <Snowflake />
              Air-conditioned cabin
            </li>
            <li>
              <Luggage />
              Luggage space checked on request
            </li>
          </ul>
          <a className="btn dark" href="#inquiry">
            Enquire about the vehicle <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
export function VehicleViewer({ viewer, active, set }) {
  function next(n) {
    set((i) => (i + n + shots.length) % shots.length);
  }
  return (
    <dialog
      ref={viewer}
      aria-label="Vehicle photos"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next(1);
        if (e.key === "ArrowLeft") next(-1);
      }}
    >
      <div className="viewerHead">
        <span>
          Shreeji Travels &nbsp; / &nbsp; {active + 1} of {shots.length}
        </span>
        <button onClick={() => viewer.current.close()}>
          Close <X />
        </button>
      </div>
      <Photo key={active} id={shots[active][0]} alt={shots[active][1]} large />
      <div className="viewerFoot">
        <button aria-label="Previous photo" onClick={() => next(-1)}>
          <ArrowLeft />
        </button>
        <span aria-live="polite">{shots[active][1]}</span>
        <button aria-label="Next photo" onClick={() => next(1)}>
          <ArrowRight />
        </button>
      </div>
    </dialog>
  );
}
