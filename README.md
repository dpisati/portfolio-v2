# Daniel Pisati · UX Designer & Frontend Developer

I’m a designer turned developer who loves the space where how something looks meets how it works. This is where I share the little decisions behind the interfaces I build, from a shared workboard to a pet camera I made for my two Scottish Terriers.

**[Visit the portfolio](https://www.pisati.dev/)** · [About me](https://www.pisati.dev/about) · [Projects](https://www.pisati.dev/projects) · [Gallery](https://www.pisati.dev/gallery)

[![The portfolio homepage in dark mode, with a 3D illustration of Daniel and floating design and development tools](docs/images/home.webp)](https://www.pisati.dev/)

## A quick tour

| [About](https://www.pisati.dev/about) | [Projects](https://www.pisati.dev/projects) | [Gallery](https://www.pisati.dev/gallery) |
| --- | --- | --- |
| [![Career timeline and skills](docs/images/about.webp)](https://www.pisati.dev/about) | [![Project cards for Syncaida and ProWorkflow](docs/images/projects.webp)](https://www.pisati.dev/projects) | [![A selection of marketing layouts](docs/images/gallery.webp)](https://www.pisati.dev/gallery) |
| How I found my way from industrial design into frontend development. | What I worked on, who I worked with and how the designs changed. | A closer look at layouts, illustrations and visual details. |

## Two projects to explore

### [Syncaida · Making room for different workflows](https://www.pisati.dev/projects/syncaida)

A table that works for one team can get in the way of another. I worked on letting people resize, pin and reorder columns, and see work across boards. In the case study, drag the divider to compare versions or choose **Before** and **After** to see each screen in full.

### [PawWatch · A second life for an old phone](https://www.pisati.dev/projects/pawwatch)

I wanted to know what my dogs were up to while I was out. I built a small app that turns a spare phone into a camera and lets me check in from another device.

| 1 · Set up the camera | 2 · Watch remotely | 3 · Catch up later |
| --- | --- | --- |
| ![The camera host with a preview and room controls](public/images/projects/pawwatch/camera-host.webp) | ![A viewer with floating audio, picture-in-picture and camera controls](public/images/projects/pawwatch/live-viewer.webp) | ![Bark episodes grouped by day, with duration and peak volume](public/images/projects/pawwatch/camera-activity.webp) |
| Leave the camera phone plugged in with PawWatch open. | Join the room from a second device to watch and listen. | Check when the dogs may have barked, even before you joined. |

These screenshots use a simulated feed and sample events. [Explore the PawWatch source](https://github.com/dpisati/PawWatch).

## How the portfolio works

I built the site with **Next.js App Router, React, TypeScript and Once UI**. The project cards and case studies share the same content. Next.js generates a page for each project at build time. Interactive components handle the comparison sliders, image previews and animations.

| To change… | Start here |
| --- | --- |
| Homepage copy, bio and gallery content | [content.tsx](src/resources/content.tsx) |
| Work experience and education | [career-history.ts](src/resources/career-history.ts) and [content.tsx](src/resources/content.tsx) |
| Project cards and case studies | [projects.ts](src/resources/projects.ts) and [syncaida.ts](src/resources/syncaida.ts) |
| Tool names, colours and icons | [tools.ts](src/resources/tools.ts) |
| Routes, theme and fonts | [once-ui.config.ts](src/resources/once-ui.config.ts) |
| Character scenes and floating icons | [DanielScene.tsx](src/components/DanielScene.tsx) and [scene styles](src/components/DanielScene.module.scss) |

To add a case study, put the images in [public/images/projects](public/images/projects), add a project with a unique slug to the project list, then open `/projects/your-slug`. Use image paths starting with `/images/` and include alt text and a short caption explaining what changed.

## Run locally

Use Node.js 20.9 or newer and npm.

```sh
git clone https://github.com/dpisati/portfolio-v2.git
cd portfolio-v2
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The public pages work without credentials. To test email delivery, configure the variables used by the [contact route](src/app/api/contact/route.ts) in a local `.env.local` file. Keep credentials out of Git.

To preview a production build, stop the development server and run the following commands.

```sh
npm run build
npm start
```

## Credits and licence

This portfolio started with [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) by [Lorant One](https://www.linkedin.com/in/lorant-one/) and [Once UI](https://once-ui.com). See the [CC BY-NC 4.0 licence](LICENSE) for attribution and non-commercial use terms.
