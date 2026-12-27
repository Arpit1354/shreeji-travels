export function Photo({ id, alt = "", hero = false, large = false }) {
  const sizes = hero
    ? "(max-width: 700px) 100vw, 90vw"
    : large
      ? "(max-width:900px) 100vw, 60vw"
      : "(max-width:365px) 90vw, (max-width:1100px) 44vw, (max-width:1550px) 22vw, 306px";
  const src = (ext) =>
    (id === "road" ? [640, 1080, 1920] : [480, 960])
      .map((w) => "/media/" + id + w + "." + ext + " " + w + "w")
      .join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={src("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={src("webp")} sizes={sizes} />
      <img
        width="960"
        height="720"
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : "auto"}
        alt={alt}
        sizes={sizes}
        srcSet={src("jpeg")}
        src={"/media/" + id + (id === "road" ? 1080 : 960) + ".jpeg"}
      />
    </picture>
  );
}
