/** Minimal Media Session double for the lockscreen and notification tests. */
export class FakeMediaSession {
  metadata: FakeMediaMetadata | null = null
  playbackState: MediaSessionPlaybackState = 'none'
  handlers = new Map<string, (() => void) | null>()

  setActionHandler(action: string, handler: (() => void) | null) {
    this.handlers.set(action, handler)
  }

  trigger(action: string) {
    this.handlers.get(action)?.()
  }
}

export class FakeMediaMetadata {
  title?: string
  artist?: string
  album?: string

  constructor(init: { title?: string; artist?: string; album?: string } = {}) {
    this.title = init.title
    this.artist = init.artist
    this.album = init.album
  }
}

export function installFakeMediaSession(): {
  session: FakeMediaSession
  restore: () => void
} {
  const session = new FakeMediaSession()
  const hadSession = Object.prototype.hasOwnProperty.call(
    navigator,
    'mediaSession',
  )
  const previousSession = navigator.mediaSession
  const previousMetadata = globalThis.MediaMetadata

  Object.defineProperty(navigator, 'mediaSession', {
    configurable: true,
    value: session,
  })
  Object.defineProperty(globalThis, 'MediaMetadata', {
    configurable: true,
    writable: true,
    value: FakeMediaMetadata,
  })

  return {
    session,
    restore: () => {
      if (hadSession) {
        Object.defineProperty(navigator, 'mediaSession', {
          configurable: true,
          value: previousSession,
        })
      } else {
        Reflect.deleteProperty(navigator, 'mediaSession')
      }
      Object.defineProperty(globalThis, 'MediaMetadata', {
        configurable: true,
        writable: true,
        value: previousMetadata,
      })
    },
  }
}
