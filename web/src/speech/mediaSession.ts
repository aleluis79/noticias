import type { SpeechStatus } from './useArticleSpeech'

const APP_NAME = 'Noticias Argentinas'

function getMediaSession(): MediaSession | null {
  if (typeof navigator === 'undefined') {
    return null
  }

  return navigator.mediaSession ?? null
}

/**
 * Publishes the current article to the lock screen and the media notification.
 * Metadata is best-effort: browsers without Media Session keep playing.
 */
export function updateNowPlaying(title: string, author: string | null) {
  const session = getMediaSession()
  if (!session || typeof MediaMetadata === 'undefined') {
    return
  }

  try {
    session.metadata = new MediaMetadata({
      title,
      artist: author ?? APP_NAME,
      album: APP_NAME,
    })
  } catch {
    // Some browsers expose Media Session but reject custom metadata.
  }
}

export function updatePlaybackState(status: SpeechStatus) {
  const session = getMediaSession()
  if (!session) {
    return
  }

  try {
    session.playbackState = status === 'idle' ? 'none' : status
  } catch {
    // Playback state is only a hint for the system UI.
  }
}

export interface MediaSessionHandlers {
  play: () => void
  pause: () => void
  stop: () => void
}

const HANDLED_ACTIONS = ['play', 'pause', 'stop'] as const

/** Wires the lock-screen buttons to the reader controls. */
export function setMediaSessionHandlers(
  handlers: MediaSessionHandlers | null,
) {
  const session = getMediaSession()
  if (!session || typeof session.setActionHandler !== 'function') {
    return
  }

  for (const action of HANDLED_ACTIONS) {
    try {
      session.setActionHandler(action, handlers?.[action] ?? null)
    } catch {
      // Browsers support only a subset of actions; skip the rest.
    }
  }
}
