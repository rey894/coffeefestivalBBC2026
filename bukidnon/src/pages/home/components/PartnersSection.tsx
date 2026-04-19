import partnerDaPrco10 from "@/assets/partner-da-prco10.png";
import partnerDa from "@/assets/partner-da.png";
import partnerDost from "@/assets/partner-dost.png";
import partnerDotNorthmin from "@/assets/partner-dot-northmin.png";
import partnerDot from "@/assets/partner-dot.png";
import partnerDti from "@/assets/partner-dti.png";
import partnerLguBukidnon from "@/assets/partner-lgu-bukidnon.png";
import sponsorEventBaristaDepot from "@/assets/sponsor-event-barista-depot.png";
import sponsorEventComandante from "@/assets/sponsor-event-comandante.png";
import sponsorEventDifluid from "@/assets/sponsor-event-difluid.png";
import sponsorEventOriginsGcsi from "@/assets/sponsor-event-origins-gcsi.png";
import sponsorEventOtlRoaster from "@/assets/sponsor-event-otl-roaster.png";
import sponsorCommunityDevconBukidnon from "@/assets/sponsor-community-devcon-bukidnon.png";
import sponsorCremaEcoflow from "@/assets/sponsor-crema-ecoflow.png";
import sponsorCremaGoodCup from "@/assets/sponsor-crema-good-cup.png";
import sponsorCremaYardstick from "@/assets/sponsor-crema-yardstick.png";
import sponsorDopioFellow from "@/assets/sponsor-dopio-fellow.png";
import sponsorDopioNorthBrewCircle from "@/assets/sponsor-dopio-north-brew-circle.png";
import sponsorDopioObjectDepot from "@/assets/sponsor-dopio-object-depot.png";
import sponsorDopioPanaboCoffeeCommunity from "@/assets/sponsor-dopio-panabo-coffee-community.png";
import sponsorDopioTheCoffeeDistrict from "@/assets/sponsor-dopio-the-coffee-district.png";
import sponsorEspressoBos from "@/assets/sponsor-espresso-bos.png";
import sponsorEspressoHaturiko from "@/assets/sponsor-espresso-haturiko.png";
import sponsorEspressoKubota from "@/assets/sponsor-espresso-kubota.png";
import sponsorEspressoSunfood from "@/assets/sponsor-espresso-sunfood.png";
import sponsorEspressoTaruk from "@/assets/sponsor-espresso-taruk.png";
import sponsorMediaHelloBkdnn from "@/assets/sponsor-media-hello-bkdnn.png";
import sponsorMediaWhereToCoffee from "@/assets/sponsor-media-where-to-coffee.png";
import {
  communityLogos,
  partnerLogos,
  sponsorGroups,
  type LogoItem,
} from "@/data/sponsors";

function SectionHeading({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-forest-700 md:text-5xl">
        {children}
      </h2>
    </div>
  );
}

function GroupTitle({ children }: { children: string }) {
  return (
    <h3 className="mb-10 text-center font-display text-xl sm:text-3xl italic text-orange-400 md:text-[3.1rem]">
      {children}
    </h3>
  );
}

function AssetLogo({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={`${className} w-auto max-w-full object-contain`}
    />
  );
}

const assetLogoMap: Partial<
  Record<
    LogoItem["id"],
    { src: string; className: string; wrapperClassName?: string }
  >
> = {
  "bukidnon-seal": { src: partnerLguBukidnon, className: "h-20 sm:h-24" },
  "tourism-seal": { src: partnerDot, className: "h-20 sm:h-24" },
  northmin: { src: partnerDotNorthmin, className: "h-20 sm:h-24" },
  "agriculture-seal": { src: partnerDa, className: "h-16 sm:h-20" },
  dost: { src: partnerDost, className: "h-16 sm:h-20" },
  dti: { src: partnerDti, className: "h-24 sm:h-28" },
  "agriculture-region": { src: partnerDaPrco10, className: "h-16 sm:h-20" },
  comandante: {
    src: sponsorEventComandante,
    className: "h-14 sm:h-16",
    wrapperClassName: "max-w-[220px] sm:max-w-none",
  },
  "barista-depot": { src: sponsorEventBaristaDepot, className: "h-16 sm:h-20" },
  difluid: { src: sponsorEventDifluid, className: "h-16 sm:h-20" },
  "otl-roaster": { src: sponsorEventOtlRoaster, className: "h-14 sm:h-16" },
  origins: {
    src: sponsorEventOriginsGcsi,
    className: "h-14 sm:h-16",
    wrapperClassName: "max-w-[220px] sm:max-w-none",
  },
  haturiko: { src: sponsorEspressoHaturiko, className: "h-16 sm:h-20" },
  kubota: { src: sponsorEspressoKubota, className: "h-16 sm:h-20" },
  "hds-design": { src: sponsorEspressoBos, className: "h-16 sm:h-20" },
  sunfood: { src: sponsorEspressoSunfood, className: "h-16 sm:h-20" },
  taruk: { src: sponsorEspressoTaruk, className: "h-16 sm:h-20" },
  "object-depot": {
    src: sponsorDopioObjectDepot,
    className: "h-14 sm:h-16",
    wrapperClassName: "max-w-[220px] sm:max-w-none",
  },
  fellow: {
    src: sponsorDopioFellow,
    className: "h-14 sm:h-16",
    wrapperClassName: "max-w-[220px] sm:max-w-none",
  },
  "coffee-district": {
    src: sponsorDopioTheCoffeeDistrict,
    className: "h-14 sm:h-16",
  },
  "good-cup": { src: sponsorCremaGoodCup, className: "h-14 sm:h-16" },
  yardstick: { src: sponsorCremaYardstick, className: "h-14 sm:h-16" },
  ecoflow: {
    src: sponsorCremaEcoflow,
    className: "h-14 sm:h-16",
    wrapperClassName: "max-w-[220px] sm:max-w-none",
  },
  "where-to-coffee": {
    src: sponsorMediaWhereToCoffee,
    className: "h-20 sm:h-24",
  },
  "hello-bkdnn": { src: sponsorMediaHelloBkdnn, className: "h-24 sm:h-28" },
  panabo: { src: sponsorDopioPanaboCoffeeCommunity, className: "h-16 sm:h-20" },
  "north-brew-circle": {
    src: sponsorDopioNorthBrewCircle,
    className: "h-16 sm:h-20",
  },
  devcon: { src: sponsorCommunityDevconBukidnon, className: "h-20 sm:h-24" },
};

function LogoMark({ id, name, website, fb }: LogoItem) {
  const link = website || fb || "#";
  const assetLogo = assetLogoMap[id];

  if (assetLogo) {
    return (
      <div className={assetLogo.wrapperClassName}>
        <a href={link}>
          <AssetLogo
            src={assetLogo.src}
            alt={name}
            className={assetLogo.className}
          />
        </a>
      </div>
    );
  }

  switch (id) {
    default:
      return (
        <div
          role="img"
          aria-label={name}
          className="text-lg font-semibold text-brown-500"
        >
          {name}
        </div>
      );
  }
}

function LogoTile({ logo }: { logo: LogoItem }) {
  return (
    <div
      className={`flex min-h-[7rem] items-center justify-center ${logo.className ?? ""} transition-transform duration-300 hover:-translate-y-1`}
    >
      <LogoMark {...logo} />
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section
      id="partners"
      className="overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(224,120,72,0.12),_transparent_44%),linear-gradient(180deg,_#f8f0db_0%,_#faf5e8_100%)] py-24"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <SectionHeading>Partners</SectionHeading>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-2 items-center gap-x-4 sm:gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-9">
          {partnerLogos.map((logo) => (
            <LogoTile key={logo.id} logo={logo} />
          ))}
        </div>

        <SectionHeading className="mt-20">Sponsors</SectionHeading>

        <div className="mt-14 grid gap-14 md:grid-cols-2 xl:grid-cols-5 xl:gap-10">
          {sponsorGroups.map((group) => (
            <div key={group.title} className="flex flex-col">
              <GroupTitle>{group.title}</GroupTitle>
              <div className="flex flex-1 flex-col justify-start gap-8">
                {group.logos.map((logo) => (
                  <LogoTile key={logo.id} logo={logo} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <SectionHeading className="mt-24">Community</SectionHeading>

        <div className="mx-auto mt-12 grid max-w-4xl gap-12 sm:grid-cols-2 md:grid-cols-3">
          {communityLogos.map((logo) => (
            <LogoTile key={logo.id} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  );
}
