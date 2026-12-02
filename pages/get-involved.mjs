const events = [
  ['brighton-marathon', 'Brighton Marathon', 'Brighton · 26.2 miles', '4 Apr 2027'],
  ['london-brighton-ultra', 'London 2 Brighton Challenge', 'London to Brighton · 100km, 56km or 27km', '29 May 2027'],
  ['skydive-tandem', 'Tandem skydives', 'Airfields across the UK', 'Year round'],
  ['bungee-jump', 'Bungee jumps', 'Venues across the UK', 'Year round'],
];

export default ({ img, icon }) => ({
  path: '/get-involved/',
  current: '/get-involved/',
  title: 'Fundraise, volunteer, take on a challenge | Child Bereavement UK',
  desc: 'Run, jump, walk, volunteer or fundraise your way. Every pound helps bereaved children, young people and families get the support they need.',
  image: 'london-brighton-ultra',
  jsonld: [
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
      { '@type': 'ListItem', position: 2, name: 'Get involved', item: 'https://www.childbereavementuk.org/get-involved/' },
    ] },
    ...events.slice(0, 2).map(([, name, loc, date]) => ({ '@type': 'Event', name, startDate: new Date(date).toISOString().slice(0, 10),
      location: { '@type': 'Place', name: loc.split(' · ')[0], address: loc.split(' · ')[0] },
      organizer: { '@id': 'https://www.childbereavementuk.org/#org' }, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode' })),
  ],
  body: `
<div class="wrap page-head" style="padding-bottom:0">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">Get involved</li></ol></nav>
</div>
<section class="wrap page-hero" aria-labelledby="gi-title">
  <div class="page-hero__text">
    <span class="eyebrow">Get involved</span>
    <h1 id="gi-title" class="h-xl">Do something <span class="mark">big</span> for grieving families.</h1>
    <p class="lede">Nearly all our income comes from people like you. Pick a challenge, fundraise your way, or give your time.</p>
    <div class="hero__ctas"><a class="btn btn--sun" href="#events">Find a challenge</a><a class="btn btn--line" href="/donate/">${icon('heart')} Donate</a></div>
  </div>
  <div class="page-hero__img">${img('london-brighton-ultra', 'Walkers on the London 2 Brighton Challenge', { eager: true, sizes: '(max-width: 860px) 100vw, 48vw' })}</div>
</section>

<section class="section" aria-labelledby="ways-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Ways to help</span><h2 id="ways-title" class="h-lg">Choose your way in.</h2></div></div>
    <div class="bento">
      <a class="tile tile--butter span-3 reveal" href="#events"><div class="tile__top"><span class="tile__icon">${icon('pin')}</span><span class="icon-btn">${icon('arrow')}</span></div><h3 class="h-sm">Events and challenges</h3><p class="muted" style="color:var(--ink-2)">Marathons, treks, skydives and more.</p></a>
      <a class="tile tile--peach span-3 reveal" href="/fundraise-your-way"><div class="tile__top"><span class="tile__icon">${icon('heart')}</span><span class="icon-btn">${icon('arrow')}</span></div><h3 class="h-sm">Fundraise your way</h3><p class="muted" style="color:var(--ink-2)">Bake sales, quizzes, shaves: we’ll send a pack.</p></a>
      <a class="tile tile--sky span-3 reveal" href="/volunteer"><div class="tile__top"><span class="tile__icon">${icon('users')}</span><span class="icon-btn">${icon('arrow')}</span></div><h3 class="h-sm">Volunteer</h3><p class="muted" style="color:var(--ink-2)">Give time at events, in groups or in your community.</p></a>
      <a class="tile tile--lilac span-3 reveal" href="/corporate-partnerships"><div class="tile__top"><span class="tile__icon">${icon('school')}</span><span class="icon-btn">${icon('arrow')}</span></div><h3 class="h-sm">Corporate partners</h3><p class="muted" style="color:var(--ink-2)">Charity of the year, matched giving and staff challenges.</p></a>
    </div>
  </div>
</section>

<section class="section--tight" id="events" aria-labelledby="events-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Upcoming</span><h2 id="events-title" class="h-lg">Events and challenges.</h2></div><a class="btn btn--line" href="/events">All events</a></div>
    <div class="rows reveal">
      ${events.map(([, name, loc, date]) => `<a class="row" href="/events"><span class="row__date">${date}</span><div><h3>${name}</h3><p>${loc}</p></div><span class="icon-btn">${icon('arrow')}</span></a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="chelsea-title">
  <div class="wrap bento">
    <a class="tile tile--sage feature span-12 reveal" href="/news/show-garden-rhs-chelsea-flower-show-2027/">
      <div class="feature__text">
        <span class="tag" style="background:var(--white)">17–22 May 2027</span>
        <h2 id="chelsea-title" class="h-md">We’re going to RHS Chelsea</h2>
        <p style="color:var(--ink-2)">A show garden by Andy Sturgeon that opens conversations about grief, with a permanent home after the show.</p>
        <span class="btn btn--ink">Read the story ${icon('arrow')}</span>
      </div>
      <div class="feature__img">${img('chelsea-show-garden', 'Design for the Child Bereavement UK show garden', { sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
    </a>
  </div>
</section>

<section class="section--tight"><div class="wrap"><div class="talkbar reveal">${img('volunteer-heart', '', { sizes: '52px', cls: 'talkbar__avatar' })}<p><strong>Got an idea of your own?</strong><span>Our supporter care team will help you plan it.</span></p><a class="btn btn--sun" href="mailto:supportercare@childbereavementuk.org">${icon('mail')} Get in touch</a></div></div></section>
`,
});
