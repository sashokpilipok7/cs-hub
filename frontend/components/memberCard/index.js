import Image from "next/image";
import styles from "./style.module.css";

const MemberCard = ({ member }) => {
  const { firstName, lastName, teamDate, imageUrl } = member;
  console.log(member, "member");
  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src={imageUrl}
          alt={`${lastName} ${firstName}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.fullName}>
          <span className={styles.lastName}>{lastName}</span> {firstName}
        </h3>

        <div className={styles.metaRow}>
          <span>📅</span>
          <span>
            У команді з <span className={styles.whiteText}>{teamDate}</span>
          </span>
        </div>
      </div>
    </article>
  );
};

export default MemberCard;
