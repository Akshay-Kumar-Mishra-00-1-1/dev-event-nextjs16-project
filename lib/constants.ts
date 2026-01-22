export type EventItems = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItems[] = [
  {
    image: "/images/event1.png",
    title: "React Conf 2026",
    slug: "react-conf-2026",
    location: "Las Vegas, NV",
    date: "May 15-16, 2026",
    time: "9:00 AM - 6:00 PM"

  },
  {
    image: "/images/event2.png",
    title: "Google I/O 2026",
    slug: "google-io-2026",
    location: "Mountain View, CA",
    date: "May 20-22, 2026",
    time: "10:00 AM - 5:00 PM"
  },
  {
    image: "/images/event3.png",
    title: "WWDC 2026",
    slug: "wwdc-2026",
    location: "Cupertino, CA",
    date: "June 8-12, 2026",
    time: "10:00 AM - 6:00 PM"
  },
  {
    image: "/images/event4.png",
    title: "PyCon US 2026",
    slug: "pycon-us-2026",
    location: "Pittsburgh, PA",
    date: "May 18-26, 2026",
    time: "9:00 AM - 5:00 PM"
  },
  {
    image: "/images/event5.png",
    title: "Major League Hacking Hackathon",
    slug: "mlh-hackathon-2026",
    location: "Online/Virtual",
    date: "March 14-16, 2026",
    time: "All Day"
  },
  {
    image: "/images/event6.png",
    title: "TechCrunch Disrupt 2026",
    slug: "techcrunch-disrupt-2026",
    location: "San Francisco, CA",
    date: "October 18-20, 2026",
    time: "8:00 AM - 6:00 PM"
  },
  {
    image: "/images/event-full.png",
    title: "Open Source Summit North America 2026",
    slug: "open-source-summit-north-america-2026",
    location: "Vancouver, Canada",
    date: "June 21-22, 2026",
    time: "9:00 AM - 6:00 PM"
  }
];

export default events