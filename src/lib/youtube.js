// Returns the 11 character video ID from any common YouTube link, or null.
export function getVideoId(input = '') {
  const text = input.trim()
  if (/^[\w-]{11}$/.test(text)) return text
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`)
    const host = url.hostname.replace(/^(www\.|m\.|music\.)/, '')
    const parts = url.pathname.split('/').filter(Boolean)
    let id = null
    if (host === 'youtu.be') id = parts[0]
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = url.searchParams.get('v') || (['shorts', 'embed', 'live', 'v'].includes(parts[0]) ? parts[1] : null)
    }
    return /^[\w-]{11}$/.test(id || '') ? id : null
  } catch {
    return null
  }
}

export const isVertical = (video) => video.vertical ?? /\/shorts\//i.test(video.link)

export const thumbUrl = (id, size = 'maxresdefault') => `https://img.youtube.com/vi/${id}/${size}.jpg`

export const embedUrl = (id, extra = {}) =>
  `https://www.youtube-nocookie.com/embed/${id}?` +
  new URLSearchParams({ autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1, ...extra })
