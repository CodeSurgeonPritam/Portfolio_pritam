import Image from "next/image";
import { MonitorSmartphone } from "lucide-react";
import type { Project } from "@/lib/data";

/** Full-bleed card background — a real screenshot if set in data.ts, a placeholder otherwise. */
export default function ProjectMedia({ project }: { project: Project }) {
  const image = project.images?.desktop ?? project.images?.mobile;

  return (
    <div className="absolute inset-0">
      {image ? (
        <Image
          src={image}
          alt={`${project.name} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 78vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ededed] to-[#b4b4b4]">
          <MonitorSmartphone
            size={72}
            strokeWidth={1.25}
            className="text-[#15130f]/20"
          />
        </div>
      )}
    </div>
  );
}
