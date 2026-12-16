"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import styles from "./ProjectPage.module.scss";
import RobokassaPay from "../RobokassaPay";

export type PageAction = {
  id: string;
  label: string;
  detail?: string;
  href?: string;
  paySrc?: string;
  note?: ReactNode;
  aside?: ReactNode;
};

export type FileLink = {
  href: string;
  label: string;
  downloadName?: string;
};

type ProjectPageProps = {
  title: string;
  image?: StaticImageData;
  imageAlt?: string;
  children: ReactNode;
  files?: FileLink[];
  beforeActions?: ReactNode;
  actions?: PageAction[];
  stackActions?: boolean;
};

export function ProjectPage({
  title,
  image,
  imageAlt = "",
  children,
  files = [],
  beforeActions,
  actions = [],
  stackActions = false,
}: ProjectPageProps) {
  const [openAction, setOpenAction] = useState<string | null>(null);
  const [mountedAction, setMountedAction] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  function toggleAction(id: string) {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }

    if (openAction === id) {
      setOpenAction(null);
      closeTimer.current = window.setTimeout(() => {
        setMountedAction((current) => (current === id ? null : current));
      }, 400);
      return;
    }

    setMountedAction(id);
    setOpenAction(null);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setOpenAction(id));
    });
  }

  return (
    <div className={styles.main_con}>
      <div className={styles.flex}>
        {image ? (
          <div className={styles.image}>
            <Image className={styles.imggg} alt={imageAlt} src={image} height={482} width={482} />
          </div>
        ) : null}
        <div className={styles.text}>
          <h2>{title}</h2>
          {children}
          {beforeActions}
          {files.map((file) => (
            <div className={styles.link} key={file.href}>
              <Image src="/assets/pdf/download.svg" alt="Скачать" width={34} height={33} />
              <a href={file.href} download={file.downloadName ?? ""}>
                {file.label}
              </a>
            </div>
          ))}
          {actions.length > 0 ? (
            <div className={`${styles.paymentCards} ${stackActions ? styles.paymentCardsStack : ""}`}>
              {actions.map((action) => {
                if (action.href) {
                  return (
                    <a
                      key={action.id}
                      className={styles.paymentCard}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={styles.paymentButton}>
                        <span className={styles.paymentLabel}>{action.label}</span>
                        {action.detail ? (
                          <span className={styles.paymentDetail}>{action.detail}</span>
                        ) : null}
                      </span>
                    </a>
                  );
                }

                const isOpen = openAction === action.id;
                const isMounted = mountedAction === action.id;

                return (
                  <Fragment key={action.id}>
                  <div
                    className={`${styles.paymentCard} ${isOpen ? styles.paymentCardActive : ""}`}
                  >
                    <button
                      className={styles.paymentButton}
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleAction(action.id)}
                    >
                      <span className={styles.paymentLabel}>{action.label}</span>
                      {action.detail ? (
                        <span className={styles.paymentDetail}>{action.detail}</span>
                      ) : null}
                    </button>
                    <div
                      className={`${styles.paymentWidget} ${isOpen ? styles.paymentWidgetOpen : ""}`}
                    >
                      <div className={styles.paymentWidgetInner}>
                        {isMounted ? (
                          action.paySrc ? (
                            <RobokassaPay src={action.paySrc} frameClassName={styles.payFrame} />
                          ) : (
                            <div className={styles.pendingNote}>{action.note}</div>
                          )
                        ) : null}
                      </div>
                    </div>
                  </div>
                  {action.aside ? <div className={styles.actionAside}>{action.aside}</div> : null}
                  </Fragment>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
