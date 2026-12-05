"use client";

import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import HoverLinks from "./HoverLinks";
import { config } from "../../config";

const SocialIcons = () => {
  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="disable" id="social">
        <span>
          <a
            aria-label="GitHub"
            href={config.contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub aria-hidden="true" />
          </a>
        </span>
        <span>
          <a
            aria-label="LinkedIn"
            href={config.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </span>
        <span>
          <a
            aria-label="X (Twitter)"
            href={config.contact.twitter}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaXTwitter aria-hidden="true" />
          </a>
        </span>
        <span>
          <a
            aria-label="Instagram"
            href={config.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram aria-hidden="true" />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="/resume.pdf"
        download="Arjun_MB_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
