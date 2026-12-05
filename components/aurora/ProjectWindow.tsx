import type { ProjectKind } from "./content";
import styles from "./Aurora.module.css";
import Image from "next/image";

const tiles = (labels: string[]) => (
  <div className={styles.threeColumns}>
    {labels.map((label) => (
      <div className={styles.tile} key={label}>
        {label}
      </div>
    ))}
  </div>
);
const loan = (name: string, progress: string, status: string) => (
  <div className={styles.loan} key={name}>
    <span>{name}</span>
    <div className={styles.progress}>
      <span style={{ width: progress }} />
    </div>
    <span className={styles.status}>{status}</span>
  </div>
);

export default function ProjectWindow({
  kind,
  title,
  image,
}: {
  kind: ProjectKind;
  title: string;
  image?: string;
}) {
  if (image) {
    return (
      <figure className={styles.visual}>
        <div className={`${styles.window} ${styles.imageWindow}`}>
          <div className={styles.windowBar} aria-hidden="true">
            <span />
            <span />
            <span />
            <p>{title.toLowerCase()} / project preview</p>
          </div>
          <div className={styles.projectImageFrame}>
            <Image
              src={image}
              alt={`Illustrative ${title} project preview`}
              fill
              sizes="(max-width: 820px) 90vw, (max-width: 1240px) 44vw, 560px"
              className={styles.projectImage}
            />
          </div>
        </div>
        <figcaption className={styles.caption}>
          Illustrative project preview, not a live screen.
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className={styles.visual}>
      <div className={styles.window} aria-hidden="true">
        <div className={styles.windowBar}>
          <span />
          <span />
          <span />
          <p>
            {title.toLowerCase()} /{" "}
            {kind === "medixflow"
              ? "consultation"
              : kind === "cashflow"
                ? "loans"
                : kind === "hirezap"
                  ? "portals"
                  : kind === "chatify"
                    ? "messages"
                    : "store"}
          </p>
        </div>
        <div className={styles.windowBody}>
          {kind === "cashflow" && (
            <>
              {tiles([
                "KYC · Verified",
                "Approvals · Role-based",
                "Repayments · Reconciled",
              ])}
              {loan("Loan A", "100%", "KYC verified")}
              {loan("Loan B", "68%", "Approved")}
              {loan("Loan C", "35%", "Repaying")}
            </>
          )}
          {kind === "medixflow" && (
            <>
              <div className={styles.videoGrid}>
                <div className={styles.videoTile}>
                  <span className={styles.avatar} />
                  <span>Doctor</span>
                </div>
                <div className={styles.videoTile}>
                  <span className={styles.avatar} />
                  <span>Patient</span>
                </div>
              </div>
              {tiles(["Doctor portal", "Patient portal", "Admin portal"])}
            </>
          )}
          {(kind === "infinitytech" || kind === "ssk") && (
            <>
              <div className={styles.products}>
                {[0, 1, 2].map((number) => (
                  <div className={styles.product} key={number}>
                    <span
                      className={kind === "ssk" ? styles.fabric : styles.device}
                    />
                    <i />
                    <i />
                  </div>
                ))}
              </div>
              {kind === "infinitytech"
                ? loan("Order", "80%", "Refund automated")
                : tiles(["Collection", "Handlooms", "Catalog"])}
            </>
          )}
          {kind === "hirezap" && (
            <div className={styles.kanban}>
              {["Candidate", "Recruiter", "Admin"].map((portal) => (
                <div key={portal}>
                  <span>{portal}</span>
                  <i />
                  <i />
                  <i />
                </div>
              ))}
            </div>
          )}
          {kind === "chatify" && (
            <div className={styles.chat}>
              <div className={styles.chatSidebar}>
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className={styles.chatThread}>
                <span>Message thread</span>
                <i />
                <i />
                <i />
                <div>Connected</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <figcaption className={styles.caption}>
        Illustrative interface, not a live screen.
      </figcaption>
    </figure>
  );
}
