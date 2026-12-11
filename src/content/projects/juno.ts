import { defineProject, type Image, mdx } from "src/content/schema"

/**
 * PLACEHOLDER IMAGES. Nothing for Juno has been captured yet, and where new
 * images will be hosted is still undecided, so every image below is an inline
 * SVG labelled "PLACEHOLDER". next/image serves data: URLs unoptimized, so no
 * image config is needed. Replace each one once the real asset exists
 * (capture list: juno/docs/PORTFOLIO.md, "Screens and assets to capture").
 */
const placeholder = (label: string, width: number, height: number): Image => {
  const fontSize = Math.round(Math.min(width, height) / 12)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#ede9fe" stroke="#7c3aed" stroke-width="8" stroke-dasharray="24 16"/><text x="50%" y="42%" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="${fontSize}" fill="#5b21b6">PLACEHOLDER</text><text x="50%" y="58%" text-anchor="middle" font-family="sans-serif" font-size="${Math.round(fontSize * 0.6)}" fill="#5b21b6">${label}</text></svg>`
  return {
    url: `data:image/svg+xml,${encodeURIComponent(svg)}`,
    alt: `Placeholder: ${label}`,
    width,
    height,
  }
}

export default defineProject({
  slug: "juno",
  // Unpublished until the real images exist. Remove to publish.
  draft: true,
  title: "Juno",
  subtitle: "My personal van OS",
  heading: "One app for every device in my van",
  excerpt: mdx`
    An iPhone app, an Apple Watch app, an ESP32 hub and a Cloudflare server that read and control every device in my camper van, whether I'm standing right next to it or nowhere near it. Hardware, firmware, backend and apps, all mine.
  `,
  body: mdx`
    **Problem**: Six devices in my van, six different apps. Want to check the battery? Battery app. Fridge? Different app. Heater? Different app, and it only takes **ONE** Bluetooth connection at a time, so whatever else is connected loses. Oh, and none of them work unless you're standing next to the van.

    **Solution**: Build my own. One app that speaks every device's protocol directly, plus a little ESP32 hub that lives in the van and keeps watch around the clock. When I'm away, I flip Starlink on and the whole van streams to my phone through a tiny serverless backend (heater controls included).

    <div><BtnGroup><Btn variant="contained" label="Repository" url="https://github.com/jpwallace22/juno" startIcon="" endIcon="github" /></BtnGroup></div>
  `,
  extraInformation: mdx`
    ### Key Points

    - Six devices, five makers, **zero official SDKs**

    - iPhone app, Apple Watch app and complication, ESP32-S3 firmware, and a Cloudflare backend. One project, four platforms.

    - About 10,000 lines of Swift, C++, TypeScript, and Go

    - The backend runs entirely on Cloudflare's free tier

    - The app and the hub decode the same captured bytes in their tests, so they can't drift apart

    - 100% designed and built by yours truly, and I use it in my van every day
  `,
  // PLACEHOLDER: banner (PORTFOLIO.md capture list: dashboard, or the hub in the van)
  bannerImage: placeholder("Juno banner", 1200, 660),
  techStack: [
    {
      title: "Swift",
      thumbnail: {
        url: "/images/swift.svg",
        alt: "",
        width: 128,
        height: 128,
      },
    },
    {
      title: "C++",
      thumbnail: {
        url: "/images/cplusplus.svg",
        alt: "",
        width: 128,
        height: 128,
      },
    },
    {
      title: "ESP32",
      thumbnail: {
        url: "/images/espressif.svg",
        alt: "",
        width: 256,
        height: 256,
      },
    },
    {
      title: "Cloudflare",
      thumbnail: {
        url: "/images/cloudflare.svg",
        alt: "",
        width: 128,
        height: 128,
      },
    },
    {
      title: "Go",
      thumbnail: {
        url: "/images/1712374263-o6aczwfv_400x400.png",
        alt: "",
        width: 400,
        height: 400,
      },
    },
    {
      title: "Typescript",
      thumbnail: {
        url: "/images/1670115061-typescript.svg",
        alt: "",
        width: 2500,
        height: 2500,
      },
    },
  ],
  switchbacks: [
    {
      heading: "Six apps, one screen",
      headingAs: "h3",
      // PLACEHOLDER: dashboard (phone), light and dark
      image: placeholder("Dashboard (phone)", 1200, 800),
      bgColor: "",
      body: mdx`
        Battery, solar, heater, propane, fridge and Starlink each get a card with a live reading and a detail view. At the van, my phone talks to every device directly over Bluetooth. No hub, no internet, no app hopping.
      `,
    },
    {
      heading: "Talking to devices nobody documented",
      headingAs: "h3",
      // PLACEHOLDER: probe or hub console in a terminal
      image: placeholder("Probe / hub console in a terminal", 1200, 800),
      bgColor: "",
      body: mdx`
        Not one of these devices came with an SDK, so I got to play detective.

        - **Victron solar:** encrypted broadcasts (AES-CTR). CryptoKit doesn't do AES-CTR, so I build the keystream myself from AES-ECB.

        - **Redodo battery:** a binary protocol, checked byte by byte against the official app with a Go probe I wrote.

        - **Velit heater:** one hobbyist source on the internet, then a LOT of verifying on the real thing.

        - **Starlink:** the dish's local gRPC-Web API, decoded by hand. No protobuf library.

        - **Propane and fridge:** they just broadcast. Easy peasy.
      `,
    },
    {
      heading: "The van reports in (even when I'm not there)",
      headingAs: "h3",
      // PLACEHOLDER: the hub in the van (dev board now; the 7" touchscreen later)
      image: placeholder("The hub in the van", 1200, 800),
      bgColor: "",
      body: mdx`
        An ESP32-S3 listens to everything around the clock, keeps a week of per-minute history, and fires alerts when the battery runs low, the fridge warms up, or a device goes quiet. Starlink is off most of the time to save power, so the hub is **built to be offline** and simply catches up when it's back.

        Fun fact: early on it kept yelling that the battery had gone silent. It hadn't. My phone was just the one connected to it. 🤦🏼‍♂️ Juno knows the difference now.
      `,
    },
    {
      heading: "Heater on, from anywhere",
      headingAs: "h3",
      // PLACEHOLDER: heater sheet, and a GIF of remote turn-on
      image: placeholder("GIF: remote heater turn-on", 1200, 800),
      bgColor: "",
      body: mdx`
        One tap and the command goes app → server → hub → heater, then the hub reads the state back to make sure it actually happened.

        The gotcha? The heater keeps reporting its OLD state for about 3 seconds after a command. So the hub waits it out and polls until the change shows up.
      `,
    },
    {
      heading: "Live, but only when I'm looking",
      headingAs: "h3",
      // PLACEHOLDER: remote mode, globe icon, card going live
      image: placeholder("GIF: card switching to live", 1200, 800),
      bgColor: "",
      body: mdx`
        Streaming everything all the time would chew through Starlink data and the free tier. So away from the van the app grabs a cheap snapshot once a minute, and the second I open a card it upgrades to a live WebSocket stream. Nobody watching? The hub stops streaming.
      `,
    },
    {
      heading: "Right on my wrist",
      headingAs: "h3",
      // PLACEHOLDER: watch app pages + complication on a face
      image: placeholder("Watch app + complication", 1200, 800),
      bgColor: "",
      body: mdx`
        The battery level lives right on my watch face, refreshed by background Bluetooth reads. Everything else (yes, the heater too) is a tap away in the watch app.
      `,
    },
    {
      heading: "Built not to strand me",
      headingAs: "h3",
      // PLACEHOLDER: hub sheet (connection, memory, signal, firmware, alerts)
      image: placeholder("Hub sheet", 1200, 800),
      bgColor: "",
      body: mdx`
        **I don't want to find out 7 days into a trip that it doesn't work.** So the hub's core logic runs on my Mac against a simulated clock, which tests weeks of running in seconds, with a counting allocator to catch memory leaks.

        On the real hardware there's a watchdog, and over-the-air updates **roll themselves back** if a new build can't prove itself. A Hub sheet in the app shows memory, signal and firmware at a glance.
      `,
    },
  ],
  seo: {
    title: "Juno",
    description:
      "My personal van OS: iPhone, Apple Watch, an ESP32 hub and a Cloudflare backend that read and control every device in my camper van, from anywhere.",
  },
})
