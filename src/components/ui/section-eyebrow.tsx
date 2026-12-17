import { Reveal } from "@/components/motion/reveal";
import { Scramble } from "@/components/motion/scramble";

/** Red rule plus scrambled label that introduces each section. */
export function SectionEyebrow({ text }: { text: string }) {
  return (
    <Reveal>
      <p className="eyebrow flex items-center gap-3 text-red">
        <span className="h-px w-10 bg-red" />
        <Scramble text={text} />
      </p>
    </Reveal>
  );
}
