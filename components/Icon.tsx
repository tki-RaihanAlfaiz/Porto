const paths = {
  right: "M5 12h14M13 6l6 6-6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  shield: "M12 3l7 3v5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V6l7-3zM9 12l2.2 2.2L15.2 10",
  users: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 010 6.3M18 14.6c2.1.8 3.5 2.7 3.5 5.4",
  sync: "M20 11a8 8 0 00-14.3-4L3 10M3 4v6h6M4 13a8 8 0 0014.3 4l2.7-3M21 20v-6h-6",
  pin: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  school: "M2 9l10-5 10 5-10 5L2 9zM6 11.5V17c3 2.5 9 2.5 12 0v-5.5",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
};

export default function Icon({ name, className = "" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-[18px] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
