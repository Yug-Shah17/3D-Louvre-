import { ImageResponse } from 'next/og'

export const alt = 'The Louvre — Immersive Exhibit'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          background: '#0a0a0a',
          color: '#f2ede4',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            background:
              'radial-gradient(circle at 76% 48%, rgba(201,168,106,0.18), transparent 35%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 58,
            left: 68,
            display: 'flex',
            fontFamily: 'Arial, sans-serif',
            fontSize: 18,
            letterSpacing: 7,
            color: '#c9a86a',
          }}
        >
          MUSÉE DU LOUVRE · PARIS
        </div>

        <div
          style={{
            position: 'absolute',
            left: 68,
            bottom: 72,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 108,
              lineHeight: 0.85,
              letterSpacing: -7,
            }}
          >
            The Louvre
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              fontFamily: 'Arial, sans-serif',
              fontSize: 18,
              letterSpacing: 4,
              color: 'rgba(242,237,228,0.55)',
            }}
          >
            SCULPTURE · PAINTING · TIME
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            right: 82,
            bottom: 88,
            display: 'flex',
            width: 370,
            height: 360,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 184,
              top: 0,
              width: 2,
              height: 372,
              background:
                'linear-gradient(to bottom, rgba(201,168,106,0.35), #c9a86a)',
              transform: 'rotate(29deg)',
              transformOrigin: 'top',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 184,
              top: 0,
              width: 2,
              height: 372,
              background:
                'linear-gradient(to bottom, rgba(201,168,106,0.35), #c9a86a)',
              transform: 'rotate(-29deg)',
              transformOrigin: 'top',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              display: 'flex',
              width: 370,
              height: 2,
              background: '#c9a86a',
            }}
          />
        </div>
      </div>
    ),
    size,
  )
}
