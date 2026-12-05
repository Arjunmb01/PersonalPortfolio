import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../../config";
import Image from "next/image";
import SocialIcons from "./SocialIcons";
import { imageDimensions } from "@/data/imageDimensions";

const Landing = ({ children }: PropsWithChildren) => {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I&apos;m</h2>
            <h1>
              {firstName.toUpperCase()} <br />
              {lastName && <span>{lastName.toUpperCase()}</span>}
            </h1>
          </div>
          <div className="landing-info">
            <h3>A</h3>
            <h2 className="landing-info-h2">Full-Stack</h2>
            <h2>
              Developer <span className="landing-engineer">/ Engineer</span>
            </h2>
            <p className="landing-stack">MERN &amp; PERN</p>
          </div>
          <SocialIcons />
          {/* Mobile photo - shows only on mobile when 3D character is hidden */}
          <div className="mobile-photo">
            <Image
              src="/images/arjun_profile.png"
              alt={config.developer.fullName}
              loading="eager"
              width={imageDimensions["/images/arjun_profile.png"].width}
              height={imageDimensions["/images/arjun_profile.png"].height}
              sizes="(max-width: 768px) 90vw, 380px"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
