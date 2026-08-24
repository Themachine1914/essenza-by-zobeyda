import { Button } from "../ui/Button";
import { Flourish } from "../ui/Flourish";
import { brand } from "../../data/brand";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-noir">
      <img
        src="/images/featured/rosa-de-vainilla.jpg"
        alt="Vanilla Rose candle from the Essenza catalog"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/55 to-noir/25" />

      <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col items-center justify-end px-6 pb-20 pt-32 text-center lg:px-10">
        <p className="font-script text-2xl italic text-gold-light">{brand.subtitle}</p>
        <Flourish className="mt-4 text-gold-light" />
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-6xl">
          {brand.tagline}
        </h1>
        <p className="mt-5 max-w-lg text-base text-ivory/80">
          Handmade candles and soaps from Zobeyda Díaz’s studio — now ready to shop
          for the United States.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/shop" size="lg">
            Shop the catalog
          </Button>
          <Button
            to="/about"
            variant="secondary"
            size="lg"
            className="border-ivory/40 text-ivory hover:border-gold-light hover:text-gold-light"
          >
            Meet Zobeyda
          </Button>
        </div>
      </div>
    </section>
  );
}
