import type { CSSProperties } from 'react';
import Icon from '../Icon';
import { portfolio } from '../../data/portfolio';

type Checkpoint = (typeof portfolio.journey.checkpoints)[number];

export default function JourneyCheckpoint({ checkpoint, index }: { checkpoint: Checkpoint; index: number }) {
  return (
    <button
      className="journey-checkpoint"
      type="button"
      tabIndex={-1}
      data-checkpoint={index}
      data-id={checkpoint.id}
      data-title={checkpoint.title}
      data-description={checkpoint.description}
      data-href={checkpoint.href}
      data-landmark={checkpoint.landmark}
      style={{ '--stop': index } as CSSProperties}
      aria-label={`Walk to ${checkpoint.title}`}
    >
      <span className="checkpoint-number">0{index + 1}</span>
      <span className="checkpoint-landmark" aria-hidden="true">
        <span className="landmark-roof"></span>
        <Icon name={checkpoint.icon} size={32} />
        <span className="landmark-pixels"></span>
      </span>
      <span className="checkpoint-title">{checkpoint.title}</span>
      <span className="checkpoint-dot" aria-hidden="true"></span>
    </button>
  );
}
