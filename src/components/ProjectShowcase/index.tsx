import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import styles from "./ProjectShowcase.module.scss";
import Arrow from "./images/arrow.svg";
import { AgeMark } from "../AgeMark";

export type ShowcaseCard = {
  href: string;
  text: string;
  image?: StaticImageData;
  mobileImage?: StaticImageData;
};

type CardStyle = CSSProperties & {
  "--card-image"?: string;
  "--card-image-mobile"?: string;
};

type ProjectShowcaseProps = {
  title: string;
  cards: ShowcaseCard[];
  compact?: boolean;
  ageRestricted?: boolean;
};

export function ProjectShowcase({ title, cards, compact = false, ageRestricted = false }: ProjectShowcaseProps) {
  return (
    <section className={`${styles.root} ${compact ? styles.compact : ""}`}>
      <h2 className={styles.title}>
        {title}
        {ageRestricted ? <AgeMark placement="card" /> : null}
      </h2>
      {cards.map((card) => {
        const style: CardStyle | undefined = card.image
          ? {
              "--card-image": `url(${card.image.src})`,
              "--card-image-mobile": `url(${(card.mobileImage ?? card.image).src})`,
            }
          : undefined;

        return (
          <Link
            key={card.href}
            href={card.href}
            className={`${styles.container} ${card.image ? "" : styles.containerPlain}`}
            style={style}
          >
            <div className={styles.hover}>
              <p className={styles.text}>{card.text}</p>
              <Image className={styles.arrow} src={Arrow} alt="" width={30} height={30} />
            </div>
          </Link>
        );
      })}
    </section>
  );
}
