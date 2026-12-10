import Tag from '../../components/ui/Tag';
import { levelInfo } from '../../lib/difficulty';

export default function DifficultyTag({ level, className }) {
  const info = levelInfo(level);
  return (
    <Tag tone={info.tag} className={className}>
      {info.label}
    </Tag>
  );
}
