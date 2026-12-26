import type { StaticImageData } from "next/image";

import hannah from "@/assets/team/hannah.jpg";
import harry from "@/assets/team/harry.jpg";
import lucy from "@/assets/team/lucy.jpg";
import manuel from "@/assets/team/manuel.jpg";
import simon from "@/assets/team/simon.jpg";
import thomas from "@/assets/team/thomas.jpg";

/**
 * All of the site's facts live in this file. Everything about Bermondsey was
 * taken from bellandsonsbutchers.co.uk on 26 Dec 2026. Hextable has no public
 * details yet: fill in the `null` fields below when they are confirmed and the
 * page updates itself.
 */

export const business = {
  name: "Bell & Sons Butchers",
  tagline: "A modern butchers with classic values",
  founded: 2013,
  email: "info@bellandsonsbutchers.co.uk",
  social: {
    instagram: "https://www.instagram.com/bellandsons/",
    facebook: "https://www.facebook.com/bellandsonsbutchers/",
    x: "https://x.com/bellandsons",
  },
};

/** Opening and closing time as 24-hour "HH:MM", or null when closed. */
export type DayHours = readonly [open: string, close: string] | null;

/** Index 0 is Sunday, matching JavaScript's Date#getDay. */
export type WeekHours = readonly [
  DayHours,
  DayHours,
  DayHours,
  DayHours,
  DayHours,
  DayHours,
  DayHours,
];

export type Shop = {
  id: string;
  name: string;
  status: "open" | "opening-soon";
  addressLines: string[] | null;
  postcode: string | null;
  phone: string | null;
  phoneHref: string | null;
  mapUrl: string | null;
  hours: WeekHours | null;
  /** One line shown under the shop name. */
  blurb: string;
  /** Shown on an opening-soon shop. Null until the date is confirmed. */
  openingDate: string | null;
};

const standardDay: DayHours = ["08:30", "16:30"];

export const shops: Shop[] = [
  {
    id: "bermondsey",
    name: "Bermondsey",
    status: "open",
    addressLines: ["13a Market Place", "Bermondsey, London"],
    postcode: "SE16 3UQ",
    phone: "020 7394 1125",
    phoneHref: "tel:+442073941125",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Bell+%26+Sons+Butchers%2C+13a+Market+Place%2C+London+SE16+3UQ",
    hours: [
      null, // Sunday. The current site lists Mon to Sat only.
      standardDay,
      standardDay,
      standardDay,
      standardDay,
      standardDay,
      standardDay,
    ],
    blurb: "The first shop, on the market square at The Blue since 2013.",
    openingDate: null,
  },
  {
    id: "hextable",
    name: "Hextable",
    status: "opening-soon",
    addressLines: null, // TODO: confirm address
    postcode: null,
    phone: null, // TODO: confirm phone number
    phoneHref: null,
    mapUrl: null,
    hours: null, // TODO: confirm opening hours
    blurb: "Our second shop, opening soon in Hextable, Kent.",
    openingDate: null, // TODO: e.g. "Saturday 16 January"
  },
];

/**
 * Dated changes to the Bermondsey hours, keyed by ISO date. These override the
 * weekly hours in the "open now" badge.
 */
export const hoursExceptions: Record<string, Record<string, DayHours>> = {
  bermondsey: {
    "2026-12-21": ["08:30", "16:30"],
    "2026-12-22": ["08:30", "16:30"],
    "2026-12-23": ["08:00", "16:30"],
    "2026-12-24": ["08:00", "14:00"],
    "2026-12-25": null,
    "2026-12-26": null,
    "2026-12-27": null,
    "2026-12-28": null,
    "2026-12-30": ["08:30", "16:30"],
    "2026-12-31": ["08:30", "14:00"],
    "2027-01-01": null,
    "2027-01-02": ["08:30", "16:30"],
    "2027-01-03": null,
  },
};

/** The seasonal notice. It hides itself once `until` has passed. */
export const holidayNotice = {
  title: "Christmas & New Year opening hours",
  shopId: "bermondsey",
  /** First moment the notice is no longer shown (London time). */
  until: "2027-01-05",
  days: [
    { date: "2026-12-21", label: "Monday 21st", hours: "8:30am to 4:30pm" },
    { date: "2026-12-22", label: "Tuesday 22nd", hours: "8:30am to 4:30pm" },
    { date: "2026-12-23", label: "Wednesday 23rd", hours: "8am to 4:30pm" },
    { date: "2026-12-24", label: "Christmas Eve", hours: "8am to 2pm" },
    { date: "2026-12-25", label: "Christmas Day", hours: "Closed" },
    { date: "2026-12-26", label: "Boxing Day", hours: "Closed" },
    { date: "2026-12-27", label: "Sunday 27th", hours: "Closed" },
    { date: "2026-12-28", label: "Monday 28th", hours: "Closed" },
    { date: "2026-12-29", label: "Tuesday 29th", hours: "Open as usual" },
    { date: "2026-12-30", label: "Wednesday 30th", hours: "8:30am to 4:30pm" },
    { date: "2026-12-31", label: "New Year's Eve", hours: "8:30am to 2pm" },
    { date: "2027-01-01", label: "New Year's Day", hours: "Closed" },
    { date: "2027-01-02", label: "Saturday 2nd", hours: "8:30am to 4:30pm" },
    { date: "2027-01-03", label: "Sunday 3rd", hours: "Closed" },
    { date: "2027-01-04", label: "Monday 4th", hours: "Open as usual" },
  ],
};

export const counter = [
  {
    title: "Beef, lamb & pork",
    body: "Steaks, sausages and roasting joints, free range and grass fed.",
  },
  {
    title: "Poultry",
    body: "Sutton Hoo chickens, raised on 40 acres of Suffolk meadows, in store every week. Turkeys and Judy Goodman geese at Christmas.",
  },
  {
    title: "Made in the shop",
    body: "Homemade meatballs, chicken Kiev, sweet hot honey pork burgers, stir fry trays, barbecue food and a Tray of the Week.",
  },
  {
    title: "Deli & cheese",
    body: "A deli counter, honey roast hams and a Christmas cheese counter.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  photo: StaticImageData;
  bio: string;
};

export const team: TeamMember[] = [
  {
    name: "Simon",
    role: "Owner",
    photo: simon,
    bio: "After more than 30 years in the wholesale and food trade, Simon opened his first butchers shop in 2013. It supplies the people of Bermondsey, and cafes, restaurants and pubs across south-east London.",
  },
  {
    name: "Manuel",
    role: "Master butcher",
    photo: manuel,
    bio: "Our Portuguese master butcher has over 30 years at the block. He speaks Portuguese, English, Spanish and a little Italian, which helps in a neighbourhood like ours.",
  },
  {
    name: "Thomas",
    role: "Butcher",
    photo: thomas,
    bio: "Simon's eldest son started as a Saturday boy in a local butchers at 16. A few years later he joined Bell & Sons and has been adding to his butchery knowledge ever since.",
  },
  {
    name: "Hannah",
    role: "Front of shop",
    photo: hannah,
    bio: "The friendly face who welcomes customers, and the main (and only) advocate for renaming the shop Bell & Sons & Daughters.",
  },
  {
    name: "Harry",
    role: "The youngest Bell",
    photo: harry,
    bio: "Harry joined straight out of school. He drives the business forward with his enthusiasm for expanding it.",
  },
  {
    name: "Lucy",
    role: "Display counter",
    photo: lucy,
    bio: "The creative flair behind our display counter. Another Bell (a niece) and Hannah's sidekick for keeping the men of Bell & Sons in check.",
  },
];
