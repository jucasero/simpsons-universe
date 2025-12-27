import { Badge, type BadgeVariant } from "@atoms/Badge/Badge";
import { Text } from "@atoms/Typography/Text";
import { styles } from "./styles";

interface CharacterInfoProps {
  name: string;
  occupation: string;
  status: string;
  gender: string;
}

const getStatusVariant = (status: string): BadgeVariant => {
  const normalized = status.toLowerCase();
  if (normalized === "alive") return "success";
  if (normalized === "deceased") return "danger";
  return "neutral";
};

export const CharacterInfo = ({
  name,
  occupation,
  status,
  gender,
}: CharacterInfoProps) => {
  return (
    <div className={styles.info}>
      <div className={styles.header}>
        <Text variant="h3">{name}</Text>
        <Badge variant={getStatusVariant(status)}>{status}</Badge>
      </div>
      <Text variant="body">{occupation}</Text>
      <Text variant="caption">Gender: {gender}</Text>
    </div>
  );
};
