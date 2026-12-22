import Image from "next/image";
import type { Project } from "../lib/projects";

/** Two browser windows floating over the project's color. They tilt in on scroll and face the viewer on hover. */
export default function Thumb({ project: { color, shots } }: { project: Project }) {
  return (
    <div className="thumb" style={{ "--tint": color } as React.CSSProperties}>
      <div className="thumb-rig">
        {[shots[1], shots[0]].map((s, i) => (
          <div key={s.src} className={i ? "win win-front" : "win win-back"} aria-hidden={i ? undefined : true}>
            <span aria-hidden="true" className="win-bar"><i /><i /><i /></span>
            <div className="relative aspect-[16/10]">
              <Image src={s.src} alt={i ? s.caption : ""} fill sizes="(min-width: 1024px) 480px, 80vw" className="object-cover object-left-top" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
