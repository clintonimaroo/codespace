// Created by Clinton Imaro on 28th November 2026.
import Image from "next/image";

export default function InkPhoto({ src }: { src: string }) {
  return (
    <div className="absolute inset-0">
      <Image src={src} alt="" fill sizes="100vw" priority className="object-cover grayscale" />
      <div className="absolute inset-0 bg-white/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
    </div>
  );
}
