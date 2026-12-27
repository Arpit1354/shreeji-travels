import { useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { track } from "../data/site";
import "./DestinationFilm.css";

export function DestinationFilm({ choose }) {
  const viewer = useRef(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  function watch() {
    setFailed(false);
    viewer.current.showModal();
    setOpen(true);
  }

  function enquire() {
    viewer.current.close();
    choose("Ladakh");
  }

  return (
    <div className="film">
      <button className="filmCover" onClick={watch} aria-haspopup="dialog">
        <img
          src="/media/ladakh-valley.jpg"
          srcSet="/media/ladakh-valley-small.jpg 640w, /media/ladakh-valley.jpg 1280w"
          sizes="(max-width: 700px) 90vw, 100vw"
          alt=""
          loading="lazy"
          width="1280"
          height="720"
          decoding="async"
          fetchPriority="low"
        />
        <span>
          <small className="kicker">A glimpse of the Himalayas</small>
          <span className="filmTitle">
            Along the river in <em>Ladakh.</em>
          </span>
        </span>
        <span className="playFilm">
          <Play fill="currentColor" /> Watch film <span>0:12</span>
        </span>
      </button>
      <dialog
        ref={viewer}
        className="filmDialog"
        aria-label="Ladakh river valley film"
        onClose={() => setOpen(false)}
      >
        <div className="viewerHead">
          <span>Ladakh &nbsp; / &nbsp; 12 seconds</span>
          <button onClick={() => viewer.current.close()}>
            Close <X />
          </button>
        </div>
        {open && !failed ? (
          <video
            controls
            playsInline
            muted
            autoPlay
            aria-label="A silent view along a winding river, past green fields and steep mountains in Ladakh"
            onPlay={() => track("destination_video_play")}
            onError={() => setFailed(true)}
          >
            <source src="/media/ladakh-valley.mp4" type="video/mp4" />
            <source
              src="/media/ladakh-valley.webm"
              type="video/webm"
              onError={() => setFailed(true)}
            />
          </video>
        ) : (
          <div className="filmFallback">
            {failed && (
              <p role="alert">
                This browser could not play the film.{" "}
                <a href="/media/ladakh-valley.mp4">Open the MP4</a>
              </p>
            )}
          </div>
        )}
        <div className="filmFoot">
          <span>Footage by Vikash Singh / Pexels</span>
          <button className="btn" onClick={enquire}>
            Plan a Ladakh trip <ArrowUpRight />
          </button>
        </div>
      </dialog>
    </div>
  );
}
