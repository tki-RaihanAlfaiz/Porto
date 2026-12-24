import { Fragment, type CSSProperties } from "react";

/** Splits text so CSS can move it word by word. The parent needs the "words" class: its scroll position drives the motion. */
export default function Words({ children, effect = "rise", offset = 0 }: { children: string; effect?: "rise" | "light"; offset?: number }) {
  const words = children.split(" ");
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className={`word-${effect}`} style={{ "--i": (offset + i / words.length).toFixed(3) } as CSSProperties}>{w}</span>
      {i < words.length - 1 && " "}
    </Fragment>
  ));
}
