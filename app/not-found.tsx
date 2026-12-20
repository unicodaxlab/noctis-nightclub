import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-lux flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-20">
      <p className="label text-lilac">Error 404</p>
      <h1 className="display-xl mt-6">
        Lost in <span className="font-serif font-normal italic text-lilac">the dark.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-fog">This page has left the party. Let&apos;s get you back on the floor.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/events" variant="outline">What&apos;s on</ButtonLink>
      </div>
    </section>
  );
}
