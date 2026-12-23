import { ViewTransition } from "react";
import type { Project } from "../lib/projects";
import Device from "./Device";
import Thumb from "./Thumb";

/** A project's picture. The shared name lets the card grow into the header of the detail page. */
export default function Visual({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
      <div className={className}>
        {project.slug === "smart-village" ? <div className="overflow-clip rounded-lg border border-line bg-low"><Device /></div> : <Thumb project={project} />}
      </div>
    </ViewTransition>
  );
}
