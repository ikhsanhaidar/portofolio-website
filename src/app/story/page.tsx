import { portfolio as p } from '../../data/portfolio';
import { buildMetadata } from '../../lib/metadata';
import StoryPlayer from '../../components/motion/StoryPlayer';

export const metadata = buildMetadata({
  path: '/story/',
  title: `${p.story.title} — ${p.profile.name}`,
  description: p.story.chapters[0].body ?? p.story.title,
});

// Playground: cerita foto satu layar (lihat docs/superpowers/specs/2026-12-06-story-playground-design.md).
export default function StoryPage() {
  return (
    <div className="story-page">
      <h1 className="sr-only">{p.story.title}</h1>
      <StoryPlayer />
    </div>
  );
}
