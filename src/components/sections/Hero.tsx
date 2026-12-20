import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden">
      <Image
        src="/images/hero-interior.jpg"
        alt="The elegant, dimly lit dining room at NOIR TABLE with set tables"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[65%_center] sm:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/65" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-noir to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pt-36 pb-24 sm:px-8">
        <p className="hero-rise flex items-center gap-3 text-xs font-semibold tracking-[0.34em] text-gold uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
          Welcome to Noir Table
        </p>
        <h1 className="hero-rise hero-rise-delay-1 mt-6 max-w-3xl font-display text-5xl leading-[1.08] font-semibold text-white sm:text-6xl lg:text-7xl">
          An Experience <span className="text-gold italic">Beyond</span> Dining.
        </h1>
        <p className="hero-rise hero-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Expertly crafted dishes, warm hospitality and an elegant dining room in the
          heart of Islamabad — for family dinners, quiet evenings and occasions worth
          remembering.
        </p>
        <div className="hero-rise hero-rise-delay-3 mt-10 flex flex-wrap gap-4">
          <Button href="#menu">Explore Our Menu</Button>
          <Button href="#reservation" variant="secondary">
            Reserve a Table
          </Button>
        </div>

        <dl className="hero-rise hero-rise-delay-3 mt-14 flex flex-wrap gap-x-10 gap-y-3 text-sm text-white/80">
          <div className="flex items-center gap-2">
            <Clock size={16} aria-hidden="true" className="text-gold" />
            <dt className="sr-only">Opening hours</dt>
            <dd>{restaurant.hoursSummary}</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" className="text-gold" />
            <dt className="sr-only">Location</dt>
            <dd>{restaurant.contact.address}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
