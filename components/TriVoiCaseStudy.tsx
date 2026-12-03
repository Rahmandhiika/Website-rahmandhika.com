import Image from "next/image";
import type { Img } from "@/content/types";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";

// Sources: TriVoi/case-study/CASE-STUDY.md. The Xcode project was lost; facts come from the files recovered from
// its .git folder, the Aseprite exports in Dika's Drive (20–30 Mar 2026), device screenshots and Dika's answers.
// Lyrics in the recording screen are blurred on purpose (copyrighted song).

// The clearing's grass green, so the dark sprites stay readable in dark mode too.
const grass = "bg-[#86c046]";

function Phone({ file, alt, caption }: { file: string; alt: string; caption: string }) {
  const src = `/work/trivoi/${file}.webp`;
  return (
    <figure className="mx-auto w-full max-w-[250px]">
      <a href={src} aria-label={`Open full-size screenshot: ${caption}`} className="block rounded-[2rem] focus-visible:outline-2 focus-visible:outline-ink">
        <Image src={src} alt={alt} width={640} height={1295} sizes="250px" className="h-auto w-full" />
      </a>
      <figcaption className="mt-3 text-center text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

function Artifact({ src, width, height, alt, caption, sprite }: { src: string; width: number; height: number; alt: string; caption: string; sprite?: boolean }) {
  return (
    <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3">
      <a href={src} aria-label={`Open full-size image: ${caption}`} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-ink">
        <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 45vw, 90vw" className={`h-auto w-full ${sprite ? `rounded-2xl ${grass} p-2` : "rounded-[18%]"}`} />
      </a>
      <figcaption className="px-1 pt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function TriVoiCaseStudy({ animation }: { animation: Img }) {
  return (
    <div>
      <CaseSection part="problem" title="A mentoring group that challenge teams keep apart">
        <p className="max-w-3xl">
          At the Apple Developer Academy, my personal mentoring group stays the same for the whole program. Challenge teams
          don’t: each challenge mixes us into different teams, so I would spend most of my days apart from the people I started with.
          For my first challenge, a month after joining in March 2026, I wanted to make something that kept our group, and our voices, in one place.
        </p>
        <Facts items={[
          { label: "My role", value: "Solo. I came up with the concept, drew every character in Aseprite, designed the screens and built the app in SwiftUI and SpriteKit." },
          { label: "Help I had", value: "Gemini made the reference images I traced. AI helped me translate my Java logic into Swift. My mentor challenged me to add voice recording and karaoke." },
          { label: "Timeline", value: "About one month, March to early April 2026. The character frames date from 20 to 30 March." },
          { label: "Constraints", value: "My first Academy challenge, my first pixel art and my first Swift project, all in one month." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="Draw the group first, then build the world around them">
        <p className="max-w-3xl">
          Everything depended on the characters feeling like us, so I started there. I traced each person from a Gemini reference
          in Aseprite, then animated them frame by frame: idle, jump and singing. Every animation was exported as separate PNG frames
          with a GIF preview.
        </p>
        <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
          <Image src={animation.src} alt={animation.alt} width={animation.width} height={animation.height} sizes="(min-width: 1024px) 860px, 90vw" className={`h-auto w-full rounded-xl p-2 ${grass}`} />
          <figcaption className="mt-3 text-sm text-muted">My own character came first: six idle frames, drawn on 20 and 21 March.</figcaption>
        </figure>
        <Artifact
          src="/work/trivoi/voice-frames.webp" width={1600} height={467}
          alt="Six frames of Dika’s pixel-art character singing, the mouth opening wider from frame to frame"
          caption="The singing loop. Each person got idle, jump and singing animations."
          sprite
        />
        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)]">
          <Artifact
            src="/work/trivoi/logo.webp" width={512} height={512}
            alt="TriVoi app icon: the gold TriVoi wordmark in a swirl, surrounded by pixel portraits of the mentoring group"
            caption="The app icon puts the whole group around the name."
          />
          <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3">
            <a href="/work/trivoi/map-empty.webp" aria-label="Open full-size image: the empty clearing" className="relative block rounded-2xl focus-visible:outline-2 focus-visible:outline-ink">
              <Image src="/work/trivoi/map-empty.webp" alt="Top-down pixel-art forest clearing: an open grass field framed by trees and rocks, with no characters yet" width={640} height={1147} sizes="(min-width: 768px) 30vw, 90vw" className="h-auto w-full rounded-2xl" />
              <Image src="/work/trivoi/player.webp" alt="The green pixel-art slime the player controls" width={319} height={259} sizes="64px" className="absolute left-1/2 top-[62%] h-auto w-[16%] -translate-x-1/2 [image-rendering:pixelated]" />
            </a>
            <figcaption className="px-1 pt-2 text-sm text-muted">The world came second: one portrait clearing, sized for a phone. You play as the green slime and walk between the group.</figcaption>
          </figure>
        </div>
      </CaseSection>

      <CaseSection part="solution" title="Make the group sing together">
        <Decision
          title="One clearing instead of a world to explore"
          chose="Everyone stands on a platform in a single top-down clearing. You swipe to walk the slime up to a friend, and their name appears with a record button."
          alternatives="A larger map with several areas to discover."
          why="It kept the scope manageable. Every new area meant more tiles and sprites to draw in my first month of pixel art, and one screen keeps the whole group in view."
          tradeoff="There is little to explore once you have met everyone. That thinness came back in the review."
        >
          <Phone file="world" caption="Seven characters, each on their own platform" alt="TriVoi on iPhone: a forest clearing with seven pixel-art characters on personal platforms, the green slime, and play, delete and swipe-to-move controls" />
        </Decision>
        <Decision
          title="I assigned each character their part of the song"
          chose="Each character has a fixed segment of the lyrics, shown on their recording card with a sample track and a vocal guide."
          alternatives="Letting AI split the lyrics between the characters."
          why="I tried AI first, but its splits didn’t fit the song. Splitting it myself kept every part singable."
          tradeoff="It is manual work: every new song has to be split by hand."
        >
          <Phone file="record" caption="My recording card (lyrics blurred here)" alt="Recording card for Dika’s character: his pixel portrait, an assigned lyric segment (blurred), sample and vocal guide buttons, and record, play, delete and save controls" />
        </Decision>
        <Decision
          title="Two ways to record, one button to play everyone"
          chose="Free recording, or karaoke over the instrumental. A play-all button plays every saved part at once, so the group sounds like one choir."
          alternatives="Playing each person’s recording on its own."
          why="The keepsake was the group’s sound, not seven separate clips. Karaoke came from my mentor’s challenge and gives everyone the same beat to sing on."
          tradeoff="Free recordings share no beat, so they only line up in karaoke mode."
        >
          <Phone file="song" caption="Choose free recording or karaoke" alt="Song picker over the clearing: a free recording option and one karaoke song, selected" />
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="What the review told me">
        <Evidence
          proven={[
            "I presented TriVoi to my mentoring group at the challenge review. They said it landed emotionally as intended, and found it funny and interesting.",
            "They liked the idea and the concept, but said the execution fell short.",
            "The app ran on my iPhone with all seven characters, both recording modes and play-all.",
          ]}
          assumed={[
            "That the group would keep coming back to it after the review. I have no usage data.",
          ]}
        />
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,330px)_1fr]">
          <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3">
            <Image src="/work/trivoi/review-poster.webp" alt="A laptop at the challenge review showing the TriVoi project poster with the title screen and the forest clearing" width={330} height={250} sizes="330px" className="h-auto w-full rounded-2xl" />
            <figcaption className="px-1 pt-2 text-sm text-muted">TriVoi’s poster at the review, cropped from our group photo.</figcaption>
          </figure>
          <p>
            I agree with the feedback: the characters got the most polish, and the game around them stayed thin.
            Next time I’d put a playable build in one friend’s hands halfway through, and cut features to finish fewer of them well.
            I also lost the Xcode project later. This case study is rebuilt from the files that survived.
          </p>
        </div>
      </CaseSection>
    </div>
  );
}
