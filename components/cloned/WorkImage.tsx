"use client";

import Image from "next/image";
import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { imageDimensions } from "@/data/imageDimensions";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

export default function WorkImage({ image, alt = "", video, link }: Props) {
  const [active, setActive] = useState(false);
  const reducedMotion = useReducedMotion();
  const dimensions = imageDimensions[image] ?? { width: 900, height: 600 };
  const content = (
    <>
      <Image
        src={image}
        alt={alt}
        width={dimensions.width}
        height={dimensions.height}
        sizes="(max-width: 768px) 85vw, (max-width: 1400px) 290px, 440px"
        style={{ width: "100%", height: "auto", objectFit: "contain" }}
      />
      {link && (
        <div className="work-link" aria-hidden="true">
          <MdArrowOutward />
        </div>
      )}
      {video && active && !reducedMotion && (
        <video
          src={`/${video.replace(/^\//, "")}`}
          autoPlay
          muted
          playsInline
          loop
          preload="none"
          aria-hidden="true"
        />
      )}
    </>
  );
  return (
    <div className="work-image">
      {link ? (
        <a
          className="work-image-in"
          href={link}
          aria-label={`View ${alt} live website (opens in a new tab)`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="disable"
          onMouseEnter={() => setActive(true)}
          onMouseLeave={() => setActive(false)}
          onFocus={() => setActive(true)}
          onBlur={() => setActive(false)}
        >
          {content}
        </a>
      ) : (
        <div className="work-image-in">{content}</div>
      )}
    </div>
  );
}
