# 3D Louvre · A collection in motion

A browser-based museum concept. Scroll past a glass pyramid, explore sculpture and paintings, then plan a visit through a simulated booking flow.

This is an independent design experiment. For real tickets, visit the [Louvre](https://www.louvre.fr/en/visit).

## Follow the visit through the code

| Stop | How it works |
|---|---|
| [Entrance](components/pyramid-scene.tsx) | React Three Fiber renders the glass pyramid and updates the scene as you interact. |
| [Collection](components/collection-section.tsx) | The layout shifts from a three-dimensional object to a gallery of paintings. |
| [Gallery](components/cinematic-zoom-gallery.tsx) | Zoom and framing let a painting fill the screen. |
| [Visit](components/visit-section.tsx) | The interface moves from browsing art to planning a visit. |

## Run locally

With Node.js and pnpm installed, run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) in a browser with WebGL enabled. Use `pnpm build` to create a production build.

[Page composition](app/page.tsx) · [Dependencies](package.json) · [License](LICENSE)
