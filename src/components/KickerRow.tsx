type KickerRowProps = {
  left: string;
  right: string;
  dark?: boolean;
};

/** The numbered section rule used at the top of every chapter. */
export default function KickerRow({ left, right, dark = false }: KickerRowProps) {
  return (
    <div className={`kicker-row${dark ? " kicker-row--dark" : ""}`} data-reveal="fade">
      <span className="kicker-row__left">{left}</span>
      <span className="kicker-row__right">{right}</span>
    </div>
  );
}
