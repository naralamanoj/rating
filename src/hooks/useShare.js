import toast from 'react-hot-toast'

export function useShare() {
  async function share({ title, text, url }) {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url })
      } catch (err) {
        if (err.name !== 'AbortError') {
          fallbackCopy(url)
        }
      }
    } else {
      fallbackCopy(url)
    }
  }

  function fallbackCopy(url) {
    navigator.clipboard
      .writeText(url)
      .then(() => toast.success('Link copied to clipboard!'))
      .catch(() => toast.error('Could not copy link'))
  }

  return { share }
}
