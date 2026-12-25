// Cloudflare Pages Function: POST /api/contact emails the brief to you through Resend.
// Needs two environment variables: RESEND_API_KEY and CONTACT_TO.
export async function onRequestPost({ request, env }) {
  let data
  try {
    data = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }

  const clean = (value, max) => String(value ?? '').trim().slice(0, max)
  const oneLine = (value, max) => clean(value, max).replace(/[\r\n]+/g, ' ')
  const name = oneLine(data?.name, 100)
  const email = clean(data?.email, 200)
  const service = oneLine(data?.service, 60)
  const details = clean(data?.details, 4000)

  if (data?.website) return Response.json({ ok: true }) // hidden field only bots fill in
  if (!name || !details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Missing or invalid fields' }, { status: 400 })
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO) {
    console.error('RESEND_API_KEY or CONTACT_TO is not set')
    return Response.json({ error: 'Email is not set up' }, { status: 500 })
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: env.CONTACT_TO,
      reply_to: email,
      subject: `New ${service} enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${details}`,
    }),
  })
  if (!res.ok) {
    console.error(res.status, await res.text())
    return Response.json({ error: 'Could not send' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
