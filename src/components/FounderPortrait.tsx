import Image from "next/image";

export default function FounderPortrait({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      src="/images/john-shirey.jpg"
      alt="John Shirey, founder of Six33 Consulting"
      width={1038}
      height={1600}
      priority={priority}
      sizes="(min-width: 768px) 40vw, 100vw"
      className="mx-auto h-auto w-full max-w-md"
    />
  );
}
