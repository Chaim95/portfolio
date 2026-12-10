import Image from "next/image";
import photo from "@/assets/chaim-ashkenazi.jpg";
import { Lamp } from "./Lamp";

// The profile photo as a monitor feed. The duotone and scan lines are CSS
// (.camera-feed in globals.css), so the image file itself stays a normal photo.
export function CameraFeed({ alt, className = "" }: { alt: string; className?: string }) {
  return (
    <figure className={`camera-feed aspect-square ${className}`}>
      <Image
        src={photo}
        alt={alt}
        sizes="(min-width: 640px) 320px, 112px"
        loading="eager"
        fetchPriority="high"
        className="block size-full object-cover"
      />
      <figcaption className="mono absolute bottom-3 left-3 z-10 hidden items-center gap-2 rounded-sm bg-well px-2.5 py-1 text-[13px] leading-[18px] text-ink sm:inline-flex">
        <Lamp tone="signal" />
        Live feed
      </figcaption>
    </figure>
  );
}
