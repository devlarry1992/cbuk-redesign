export default ({ img, icon }) => ({
  path: '/professionals/',
  current: '/professionals/',
  title: 'Bereavement training and guidance for professionals | Child Bereavement UK',
  desc: 'Bereavement training, guidance and resources for schools, health and social care professionals and employers supporting grieving children, young people and families.',
  image: 'medical-professionals',
  jsonld: [{ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
    { '@type': 'ListItem', position: 2, name: 'Professionals', item: 'https://www.childbereavementuk.org/professionals/' },
  ] }],
  body: `
<div class="wrap page-head" style="padding-bottom:0">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">Professionals</li></ol></nav>
</div>
<section class="wrap page-hero" aria-labelledby="pro-title">
  <div class="page-hero__text">
    <span class="eyebrow">For professionals</span>
    <h1 id="pro-title" class="h-xl">Confidence to <span class="mark">support grief</span> at work.</h1>
    <p class="lede">Training, guidance and resources for teachers, health and social care staff and employers, built on more than 30 years of supporting bereaved families.</p>
    <div class="hero__ctas"><a class="btn btn--sun" href="/training">Find training</a><a class="btn btn--line" href="mailto:training@childbereavementuk.org">${icon('mail')} training@childbereavementuk.org</a></div>
  </div>
  <div class="page-hero__img">${img('medical-professionals', 'Healthcare professionals in conversation', { eager: true, sizes: '(max-width: 860px) 100vw, 48vw' })}</div>
</section>

<section class="section" aria-labelledby="sector-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Your setting</span><h2 id="sector-title" class="h-lg">Guidance for where you work.</h2></div></div>
    <div class="bento">
      <a class="tile span-4 reveal" href="/schools"><div class="tile__media">${img('ask-me-education', 'A teacher talking with pupils', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">${icon('school')} Schools and education</span><h3 class="h-sm">Supporting bereaved pupils, and Ask Me: Education</h3></a>
      <a class="tile span-4 reveal" href="/healthcare-professionals"><div class="tile__media">${img('healthcare-guidance', 'A nurse speaking with a parent', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Health and social care</span><h3 class="h-sm">When a baby or child dies, or a parent is dying</h3></a>
      <a class="tile span-4 reveal" href="/bereavement-in-the-workplace"><div class="tile__media">${img('youth-team', 'Colleagues talking around a table', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Employers</span><h3 class="h-sm">Supporting bereaved employees</h3></a>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="ask-title">
  <div class="wrap bento">
    <div class="tile tile--butter feature span-12 reveal">
      <div class="feature__text">
        <span class="tag" style="background:var(--white)">Programme</span>
        <h2 id="ask-title" class="h-md">Ask Me: Education</h2>
        <p style="color:var(--ink-2)">Free training that helps school staff feel ready for the conversations bereaved pupils need. In its first year it has reached more than 15,000 children and young people.</p>
        <div class="hero__ctas"><a class="btn btn--ink" href="/ask-me-education">About the programme</a></div>
      </div>
      <div class="feature__img">${img('child-drawing', 'A child drawing in a classroom', { sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="train-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Learn with us</span><h2 id="train-title" class="h-lg">Training, three ways.</h2></div></div>
    <ol class="steps reveal">
      <li class="step"><span class="step__n">01</span><h3>Live online courses</h3><p class="muted">Interactive sessions led by our bereavement specialists, booked individually.</p></li>
      <li class="step"><span class="step__n">02</span><h3>In-house training</h3><p class="muted">Sessions tailored to your team, delivered at your setting or online.</p></li>
      <li class="step"><span class="step__n">03</span><h3>E-learning</h3><p class="muted">Self-paced modules your staff can complete when it suits them.</p></li>
      <li class="step"><span class="step__n">04</span><h3>On-demand webinars</h3><p class="muted">Recorded talks on topics from traumatic bereavement to returning to school.</p></li>
    </ol>
  </div>
</section>

<section class="section--tight" aria-labelledby="res-title">
  <div class="wrap bento">
    <div class="tile span-6 reveal"><div class="tile__top"><span class="tile__icon">${icon('book')}</span></div><h2 id="res-title" class="h-sm">Most-used professional guides</h2>
      <ul class="links"><li><a href="/supporting-bereaved-children-and-young-people/">Supporting bereaved children and young people</a></li><li><a href="/explaining-death-and-dying-to-children">Explaining death and dying to children</a></li><li><a href="/traumatic-bereavement">Traumatic bereavement</a></li><li><a href="/downloadable-resources">Downloadable resources</a></li></ul></div>
    <div class="tile tile--ink span-6 reveal" style="display:grid;align-content:space-between;gap:20px"><h2 class="h-sm" style="color:var(--white)">Talk to our training team</h2><p style="color:rgb(255 255 255 / .72)">Not sure what fits your setting? Tell us about your team and we’ll suggest a route.</p><div class="hero__ctas"><a class="btn btn--sun" href="mailto:training@childbereavementuk.org">${icon('mail')} Email the team</a></div></div>
  </div>
</section>
`,
});
