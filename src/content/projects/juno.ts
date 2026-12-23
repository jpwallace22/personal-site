import { defineProject, type Image, mdx } from "src/content/schema"

/**
 * PLACEHOLDER IMAGES. Every switchback image below is an inline SVG labelled
 * "PLACEHOLDER" until the real asset exists. next/image serves data: URLs
 * unoptimized, so no image config is needed. Sources: van photos, device
 * screenshots, and the Juno design canvas (hub screen, phone and watch
 * mockups). Anything that moves is an .mp4 (Image.url + poster), never a GIF.
 *
 * Before swapping in a real asset, check it hides the server URL and tokens,
 * device IDs and Bluetooth addresses, the van's location and Wi-Fi names.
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
  // Unpublished until the real images exist, and until the write-up it links
  // to is published too. Remove to publish.
  draft: true,
  title: "Juno",
  subtitle: "iOS, watchOS, ESP32 and Cloudflare",
  heading: "One system for every device in my van",
  excerpt: mdx`
    An iPhone app, an Apple Watch app, push notifications, and an ESP32 hub with a touchscreen on the van wall, all reading and controlling every device in my camper van, whether I'm inside it or hundreds of miles away. Hardware, firmware, backend and apps, all mine.
  `,
  body: mdx`
    **Problem**: Six devices in my van, six different apps. Want to check the battery? Battery app. Fridge? Different app. Heater? Different app, and it only takes **ONE** Bluetooth connection at a time, so whatever else is connected loses. None of them work unless you're standing next to the van, and none of them tell you when something goes wrong.

    **Solution**: A hub that lives in the van and speaks every device's protocol. It reads everything around the clock, keeps the history, decides what's worth a notification, and shows it all on a 7″ screen on the wall. The iPhone and Apple Watch talk to the hub over Bluetooth in the van and through a small Cloudflare backend from anywhere, whenever Starlink is on. Heater controls included.

    <div><BtnGroup><Btn variant="contained" label="Repository" url="https://github.com/jpwallace22/juno" startIcon="" endIcon="github" /><Btn variant="outlined" label="Full Writeup" url="/blog/everything-in-my-van-talks-to-me-now" startIcon="" endIcon="" /></BtnGroup></div>
  `,
  extraInformation: mdx`
    ### Key Points

    - Six devices from six makers, and **not one SDK** between them

    - iPhone app, Apple Watch app and complication, push notifications, ESP32-S3 firmware with its own touchscreen UI, and a Cloudflare backend

    - About 18,000 lines of Swift, C++, TypeScript and Go, tests included

    - The hub is the single source of truth, so the phone, the watch and the wall screen can never disagree

    - Weeks of the hub's running are tested on my Mac in seconds, against a simulated clock

    - Built with an AI pair programmer, and in use in my van every day
  `,
  bannerImage: {
    url: "/images/juno/juno-banner.webp",
    alt: "The Juno app icon, a white camper van on yellow, with the app's heater card on top of it",
    width: 2004,
    height: 1100,
  },
  cardImage: {
    url: "/images/juno/juno-card.webp",
    alt: "The Juno app icon: an illustrated white camper van on a yellow background",
    width: 2004,
    height: 1100,
  },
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
      // PLACEHOLDER: phone dashboard, light and dark (screenshot)
      image: placeholder("Phone dashboard", 1200, 800),
      bgColor: "",
      body: mdx`
        Battery, solar, heater, propane, fridge, Starlink and the air inside the van each get a card with a live reading, a 24-hour sparkline and a detail view. One app instead of six, and it knows which ones need my attention.
      `,
    },
    {
      heading: "A screen on the van wall",
      headingAs: "h3",
      // PLACEHOLDER: the wall screen (photo), or an .mp4 of a tap opening a page
      image: placeholder("The wall screen (video: a tap opens a page)", 1200, 800),
      bgColor: "",
      body: mdx`
        The hub itself is a 7″ ESP32-S3 touchscreen, with a CO₂ sensor and an accelerometer I soldered onto its I2C bus. Pages open in about 25 ms: the panel holds three full frame buffers, so I use them as a page cache and a tap just tells it which one to show.

        It shares one design system with the phone app. A single tokens file generates the Swift colours and the C++ theme, so both look like the same product.
      `,
    },
    {
      heading: "One source of truth",
      headingAs: "h3",
      // PLACEHOLDER: architecture diagram (devices → hub → phone, watch, wall screen, server)
      image: placeholder("Architecture diagram", 1200, 800),
      bgColor: "",
      body: mdx`
        The hub owns everything: the device connections, the history, the settings, and every judgement call, like whether the fridge is too warm or a reading is stale. The phone, watch and wall screen just show what it says.

        In the van, the apps talk to the hub over its own Bluetooth service. Away from it, the same messages come through the server. Nothing downstream knows the difference.
      `,
    },
    {
      heading: "Talking to devices nobody documented",
      headingAs: "h3",
      // PLACEHOLDER: a protocol frame diagram, or the Go probe in a terminal
      image: placeholder("Protocol frame / probe in a terminal", 1200, 800),
      bgColor: "",
      body: mdx`
        Not one of these devices came with an SDK, so I got to play detective.

        - **Victron solar:** encrypted broadcasts (AES-CTR). CryptoKit doesn't do AES-CTR, so I build the keystream myself from AES-ECB.

        - **Redodo battery:** a binary protocol, checked byte by byte against the official app with a Go probe I wrote.

        - **Velit heater:** one hobbyist source on the internet, then a LOT of verifying on the real thing, down to holding a thermometer next to it.

        - **Starlink:** the dish's local gRPC-Web API, with field numbers read from the dish itself and decoded by hand. No protobuf library.

        - **Propane and fridge:** they just broadcast. Easy peasy.
      `,
    },
    {
      heading: "Heater on, from anywhere",
      headingAs: "h3",
      // PLACEHOLDER: heater page (screenshot), or an .mp4 of a remote turn-on
      image: placeholder("Heater page (video: remote turn-on)", 1200, 800),
      bgColor: "",
      body: mdx`
        When Starlink is on, one tap goes app → server → hub → heater, and the hub reads the state back to make sure it actually happened.

        The gotcha? The heater keeps reporting its OLD state for about 3 seconds after a command. So the hub waits it out and polls until the change shows up.
      `,
    },
    {
      heading: "It tells me when something's wrong",
      headingAs: "h3",
      // PLACEHOLDER: a notification on the lock screen, plus notification settings
      image: placeholder("Notification on the lock screen", 1200, 800),
      bgColor: "",
      body: mdx`
        Battery low, fridge warm, heater fault, a device gone quiet: the hub decides, and the phone gets a push notification through Apple's push service, sent from a Cloudflare Worker. One notification per problem, updated when it clears, never sent twice.

        Starlink off? The hub hands the notification to my phone over Bluetooth instead, and the server skips it once it's back.
      `,
    },
    {
      heading: "Right on my wrist",
      headingAs: "h3",
      // PLACEHOLDER: watch app pages + complication on a face
      image: placeholder("Watch app + complication", 1200, 800),
      bgColor: "",
      body: mdx`
        The battery level lives right on my watch face, read from a 31-byte summary the hub publishes over Bluetooth. Everything else (yes, the heater too) is a tap away in the watch app.
      `,
    },
    {
      heading: "Built not to strand me",
      headingAs: "h3",
      // PLACEHOLDER: hub console in a terminal, or the 60-day memory test output
      image: placeholder("Hub console / memory test", 1200, 800),
      bgColor: "",
      body: mdx`
        **I don't want to find out 7 days into a trip that it doesn't work.** So the hub's core logic runs on my Mac against a simulated clock: two months of running in seconds, with a counting allocator watching memory the whole way.

        On the real hardware there's a watchdog, over-the-air updates that **roll themselves back** if a new build can't prove itself, and logs shipped to the server, so "what happened at 2:49 yesterday?" has an answer.
      `,
    },
  ],
  seo: {
    title: "Juno",
    description:
      "My personal van OS: an iPhone app, an Apple Watch app, push notifications, an ESP32 touchscreen hub and a Cloudflare backend that read and control every device in my camper van.",
    // The banner is transparent; link previews need a solid background.
    image: {
      url: "/images/juno/juno-header.jpg",
      alt: "The Juno app icon: an illustrated white camper van on a yellow background",
      width: 2400,
      height: 1260,
    },
  },
})
