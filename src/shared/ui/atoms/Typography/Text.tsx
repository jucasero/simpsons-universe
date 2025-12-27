import { styles } from "./styles";

type TextVariant = "h1" | "h2" | "h3" | "body" | "caption";

interface TextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  as?: React.ElementType; // Use React.ElementType for the component type
  className?: string;
}

export const Text = ({
  children,
  variant = "body",
  as,
  className = "",
}: TextProps) => {
  // Default to p for body/caption, or the variant itself if it is h1-h3 (and is a valid tag).
  // But safest to direct map or default.
  const Tag = as || (["h1", "h2", "h3"].includes(variant) ? variant : "p");

  return (
    <Tag className={`${styles.text} ${styles[variant]} ${className}`}>
      {children}
    </Tag>
  );
};
