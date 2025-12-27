import { styles } from "./styles";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = "" }: CardProps) => {
  return (
    <article className={`${styles.card} ${className}`}>{children}</article>
  );
};
