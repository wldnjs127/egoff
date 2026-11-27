import { useEffect, useState } from 'react'
import { fetchFestivals } from '../data/festivalApi.js'

export default function useFestivalRequest(path) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)
  const key = `${path}:${attempt}`

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const timeout = setTimeout(() => controller.abort(), 15000)
    fetchFestivals(path, controller.signal)
      .then((data) => { if (active) setResult({ key, status: 'ready', data }) })
      .catch((error) => { if (active) setResult({ key, status: error.status === 404 ? 'missing' : 'error', data: null }) })
      .finally(() => clearTimeout(timeout))
    return () => { active = false; clearTimeout(timeout); controller.abort() }
  }, [path, key])

  return { ...(result?.key === key ? result : { status: 'loading', data: null }), retry: () => setAttempt((value) => value + 1) }
}
