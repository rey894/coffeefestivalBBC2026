export type LogoId =
  | "bukidnon-seal"
  | "tourism-seal"
  | "northmin"
  | "agriculture-seal"
  | "dost"
  | "dti"
  | "agriculture-region"
  | "comandante"
  | "barista-depot"
  | "difluid"
  | "otl-roaster"
  | "origins"
  | "haturiko"
  | "kubota"
  | "hds-design"
  | "sunfood"
  | "taruk"
  | "object-depot"
  | "fellow"
  | "coffee-district"
  | "good-cup"
  | "yardstick"
  | "ecoflow"
  | "where-to-coffee"
  | "hello-bkdnn"
  | "panabo"
  | "north-brew-circle"
  | "devcon";

export interface LogoItem {
  id: LogoId;
  name: string;
  className?: string;
  fb: string;
  website: string;
  isVisible?: boolean | false;
}

export interface SponsorGroup {
  title: string;
  logos: LogoItem[];
}
export interface LogoItem {
  id: LogoId;
  name: string;
  className?: string;
  fb: string;
  website: string;
  isVisible?: boolean | false;
}

export const partnerLogos: LogoItem[] = [
  {
    id: "bukidnon-seal",
    name: "Province of Bukidnon Official Seal",
    fb: "",
    website: "https://bukidnon.gov.ph/",
    isVisible: false,
  },
  {
    id: "tourism-seal",
    name: "Department of Tourism Philippines",
    fb: "",
    website: "https://tourism.gov.ph/",
    isVisible: false,
  },
  {
    id: "northmin",
    name: "NorthMin Limitless Adventures",
    className: "sm:col-span-2 lg:col-span-2",
    fb: "",
    website: "https://dotregion10.com/",
    isVisible: false,
  },
  {
    id: "agriculture-seal",
    name: "Department of Agriculture",
    fb: "",
    website: "https://www.da.gov.ph/",
    isVisible: false,
  },
  {
    id: "dost",
    name: "DOST",
    fb: "",
    website: "https://www.dost.gov.ph/",
    isVisible: false,
  },
  {
    id: "dti",
    name: "DTI",
    fb: "",
    website: "https://www.dti.gov.ph/",
    isVisible: false,
  },
  {
    id: "agriculture-region",
    name: "Department of Agriculture Regional Office",
    fb: "",
    website: "",
    isVisible: false,
  },
];

export const sponsorGroups: SponsorGroup[] = [
  {
    title: "Event Partners",
    logos: [
      {
        id: "comandante",
        name: "Comandante",
        fb: "https://www.facebook.com/ComandanteGrinder",
        website: "https://comandantegrinder.com/",
        isVisible: true,
      },
      {
        id: "barista-depot",
        name: "Barista Depot",
        fb: "https://www.facebook.com/baristadepot",
        website: "https://baristadepot.ph/",
        isVisible: true,
      },
      {
        id: "difluid",
        name: "DiFluid",
        fb: "https://www.facebook.com/DIFLUID",
        website: "https://digitizefluid.com/",
        isVisible: true,
      },
      {
        id: "otl-roaster",
        name: "OTL Roaster",
        fb: "https://www.facebook.com/profile.php?id=61571855303133",
        website: "https://www.otlpro.com/",
        isVisible: true,
      },
      {
        id: "origins",
        name: "Origins Global Coffee Systems",
        fb: "",
        website: "",
        isVisible: true,
      },
    ],
  },
  {
    title: "Espresso",
    logos: [
      {
        id: "haturiko",
        name: "Haturiko",
        fb: "https://www.facebook.com/haturikonetworks",
        website: "",
        isVisible: true,
      },
      {
        id: "kubota",
        name: "Kubota",
        fb: "https://www.facebook.com/KubotaEurope/",
        website: "https://kubota.com.ph/",
        isVisible: true,
      },
      {
        id: "hds-design",
        name: "Bos Design",
        fb: "https://www.facebook.com/BosDesignPrintingServices",
        website: "",
        isVisible: true,
      },
      {
        id: "sunfood",
        name: "Sun Food Group of Companies",
        fb: "https://www.facebook.com/sfgroupofcompanies/",
        website: "https://sfgroupcompanies.com/",
        isVisible: true,
      },
      {
        id: "taruk",
        name: "Taruk Coffee",
        fb: "https://www.facebook.com/TarukCoffee",
        website: "",
        isVisible: true,
      },
    ],
  },
  {
    title: "Dopio",
    logos: [
      {
        id: "object-depot",
        name: "Object Depot",
        fb: "https://www.facebook.com/theobjectdepot",
        website: "https://theobjectdepot.com/",
        isVisible: true,
      },
      {
        id: "fellow",
        name: "Fellow",
        fb: "https://www.facebook.com/fellowproducts/",
        website: "https://fellowproducts.com/",
        isVisible: true,
      },
      {
        id: "coffee-district",
        name: "The Coffee District",
        fb: "https://www.facebook.com/thecoffeedistrictt/",
        website: "https://cdistrict.odoo.com/",
        isVisible: true,
      },
    ],
  },
  {
    title: "Gran Crema",
    logos: [
      {
        id: "good-cup",
        name: "Good Cup",
        fb: "https://www.facebook.com/thegoodcupcoffeeco",
        website:
          "https://goodcup.ph/?srsltid=AfmBOoosYfqEgQL0W6FTGPrqZPT3PAusTQvYnPQaL3-eWGatyY-Ay6cb",
        isVisible: true,
      },
      {
        id: "yardstick",
        name: "Yardstick",
        fb: "https://www.facebook.com/yardstickcoffee",
        website: "https://store.yardstickcoffee.com/",
        isVisible: true,
      },
      {
        id: "ecoflow",
        name: "Ecoflow",
        fb: "https://www.facebook.com/ecoflowsea/?brand_redir=101902452661103",
        website:
          "https://ph.ecoflow.com/pages/no-fuel-no-stress?utm_source=google&utm_medium=cpc&ef_cp=alwayson&utm_term=all-products_image_&df_ad_id=804161402044&df_ag_id=&cid=12415&gad_source=1&gad_campaignid=22613800047&gbraid=0AAAAA-J9_QWOz5hN3AONi6a4UNwghWvxN&gclid=CjwKCAjw4ufOBhBkEiwAfuC7-QaVwMqubIpDv7S29zM96ypAXi4G32UK3q_h4vX1ptrlGb5hIwl_IRoCGDEQAvD_BwE",
        isVisible: true,
      },
    ],
  },
  {
    title: "Media",
    logos: [
      {
        id: "where-to-coffee",
        name: "Where To Coffee",
        fb: "https://www.facebook.com/profile.php?id=61579710286881",
        website: "",
        isVisible: true,
      },
      {
        id: "hello-bkdnn",
        name: "Hello BKDN",
        fb: "https://www.facebook.com/hellobkdnnphil",
        website: "",
        isVisible: true,
      },
    ],
  },
];

export const communityLogos: LogoItem[] = [
  {
    id: "panabo",
    name: "Panabo Coffee Community",
    fb: "https://www.facebook.com/panabocoffeecommunity",
    website: "",
    isVisible: true,
  },
  {
    id: "north-brew-circle",
    name: "North Brew Circle",
    fb: "https://www.facebook.com/northbrewcircle",
    website: "",
    isVisible: true,
  },
  {
    id: "devcon",
    name: "Devcon Bukidnon",
    fb: "https://www.facebook.com/devconbukidnon",
    website: "",
    isVisible: true,
  },
];
