import { Finale } from './_components/Finale';
import { Hero } from './_components/Hero';
import { MemoryGallery } from './_components/MemoryGallery';
import { MessageCard } from './_components/MessageCard';
import { Opening } from './_components/Opening';
import { Thread } from './_components/Thread';
import { ThreadNote } from './_components/ThreadNote';
import { story } from './_data/story';

export default function StoryPage() {
  const { afterHero, beforeMessage } = story.interludes;

  return (
    <main className="story-room grain relative mx-auto min-h-[100svh] w-full max-w-[36rem] overflow-hidden">
      <Opening envelope={story.envelope} />

      <Hero hero={story.hero} entranceDelay={0.35} />

      {afterHero ? (
        <>
          <Thread className="h-24 sm:h-28" />
          <ThreadNote note={afterHero} />
        </>
      ) : null}

      <Thread className="h-20 sm:h-24" />
      <MemoryGallery gallery={story.gallery} />

      {beforeMessage ? (
        <>
          <Thread className="h-20 sm:h-24" />
          <ThreadNote note={beforeMessage} />
        </>
      ) : null}

      <Thread className="h-20 sm:h-24" />
      <MessageCard message={story.message} />

      <Thread className="h-24 sm:h-28" />
      <Finale finale={story.finale} share={story.share} />
    </main>
  );
}
