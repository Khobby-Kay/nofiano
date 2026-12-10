import Image from "next/image";

export function PhotoHero({
  image,
  kicker,
  title,
  children,
}: {
  image: string;
  kicker: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative min-h-[220px] overflow-hidden sm:min-h-[280px]">
      <Image src={image} alt="" fill className="object-cover" sizes="100vw" priority />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-ink/25" />
      <div className="container-page relative z-10 py-8 text-white sm:py-12 md:py-14">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">{kicker}</p>
        <h1 className="mt-2 max-w-xl text-2xl font-extrabold sm:text-4xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}
