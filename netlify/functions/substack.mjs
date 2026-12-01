const feedUrl = 'https://gbolahancoker.substack.com/feed'

export default async () => {
  try {
    const feed = await fetch(feedUrl, { signal: AbortSignal.timeout(5000) })
    if (!feed.ok) throw new Error(`Substack returned ${feed.status}`)

    return new Response(await feed.text(), {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=900, stale-while-revalidate=3600',
      },
    })
  } catch {
    return new Response('Substack feed unavailable', { status: 502 })
  }
}
