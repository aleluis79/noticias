import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  setMediaSessionHandlers,
  updateNowPlaying,
  updatePlaybackState,
} from './mediaSession'
import { installFakeMediaSession } from '../test/fakeMediaSession'

let restore: (() => void) | null = null

afterEach(() => {
  restore?.()
  restore = null
})

function install() {
  const handle = installFakeMediaSession()
  restore = handle.restore
  return handle.session
}

describe('mediaSession', () => {
  it('publishes the article on the lockscreen', () => {
    const session = install()

    updateNowPlaying('El título de la nota', 'Ana Pérez')

    expect(session.metadata).toMatchObject({
      title: 'El título de la nota',
      artist: 'Ana Pérez',
      album: 'Noticias Argentinas',
    })
  })

  it('falls back to the app name when there is no author', () => {
    const session = install()

    updateNowPlaying('El título de la nota', null)

    expect(session.metadata?.artist).toBe('Noticias Argentinas')
  })

  it('mirrors the reader status in the system controls', () => {
    const session = install()

    updatePlaybackState('playing')
    expect(session.playbackState).toBe('playing')

    updatePlaybackState('paused')
    expect(session.playbackState).toBe('paused')

    updatePlaybackState('idle')
    expect(session.playbackState).toBe('none')
  })

  it('wires and clears the lockscreen buttons', () => {
    const session = install()
    const handlers = { play: vi.fn(), pause: vi.fn(), stop: vi.fn() }

    setMediaSessionHandlers(handlers)
    session.trigger('play')
    session.trigger('pause')
    session.trigger('stop')

    expect(handlers.play).toHaveBeenCalledOnce()
    expect(handlers.pause).toHaveBeenCalledOnce()
    expect(handlers.stop).toHaveBeenCalledOnce()

    setMediaSessionHandlers(null)
    expect(session.handlers.get('play')).toBeNull()
    expect(session.handlers.get('pause')).toBeNull()
    expect(session.handlers.get('stop')).toBeNull()
  })

  it('does nothing when Media Session is unavailable', () => {
    expect(() => {
      updateNowPlaying('Sin soporte', null)
      updatePlaybackState('playing')
      setMediaSessionHandlers({ play: vi.fn(), pause: vi.fn(), stop: vi.fn() })
    }).not.toThrow()
  })
})
