const crumbs = (name, path) => ({ '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
  { '@type': 'ListItem', position: 2, name, item: 'https://www.childbereavementuk.org' + path },
] });

export default ({ img, icon }) => ({
  path: '/support/',
  current: '/support/',
  title: 'Bereavement support for families | Child Bereavement UK',
  desc: 'Free bereavement support when a child grieves or a child dies: our helpline, services, guides and films for parents, children and young people.',
  image: 'counselling-session',
  jsonld: [crumbs('Get support', '/support/')],
  body: `
<div class="wrap page-head" style="padding-bottom:0">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">Get support</li></ol></nav>
</div>
<section class="wrap page-hero" aria-labelledby="support-title">
  <div class="page-hero__text">
    <span class="eyebrow">Get support</span>
    <h1 id="support-title" class="h-xl">Support, <span class="mark">your way.</span></h1>
    <p class="lede">Whether you’re facing the death of someone important, are newly bereaved or have been grieving for years, there is support here for you and your family. All of it is free.</p>
    <div class="hero__ctas"><a class="btn btn--sun" href="tel:+448000288840">${icon('phone')} 0800 02 888 40</a><a class="btn btn--line" href="/#find-support">Help me choose</a></div>
  </div>
  <div class="page-hero__img">${img('counselling-session', 'A bereavement specialist supporting a family', { eager: true, sizes: '(max-width: 860px) 100vw, 48vw' })}</div>
</section>

<section class="section" aria-labelledby="who-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Who is grieving?</span><h2 id="who-title" class="h-lg">Start with your situation.</h2></div></div>
    <div class="bento">
      <a class="tile tile--butter span-4 reveal" href="/Listing/Default.aspx?CategoryTitle=bereaved-of-a-baby"><div class="tile__top"><span class="tile__icon">${icon('heart')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><h3 class="h-sm">When a baby has died</h3><p class="muted" style="color:var(--ink-2)">For parents and families after the death of a baby.</p></div></div></a>
      <a class="tile tile--peach span-4 reveal" href="/Listing/Default.aspx?CategoryTitle=bereaved-of-a-child"><div class="tile__top"><span class="tile__icon">${icon('heart')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><h3 class="h-sm">When a child has died</h3><p class="muted" style="color:var(--ink-2)">Support for parents grieving a child of any age.</p></div></div></a>
      <a class="tile tile--sky span-4 reveal" href="/supporting-bereaved-children-and-young-people/"><div class="tile__top"><span class="tile__icon">${icon('users')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><h3 class="h-sm">Supporting a grieving child</h3><p class="muted" style="color:var(--ink-2)">For parents, carers and family helping a child through grief.</p></div></div></a>
      <a class="tile tile--lilac span-3 reveal" href="/Listing/Default.aspx?CategoryTitle=support-for-young-people"><h3 class="h-sm">Young people</h3><p class="muted" style="color:var(--ink-2)">Guidance, films and groups made with young people.</p></a>
      <a class="tile tile--sage span-3 reveal" href="/Listing/Default.aspx?CategoryTitle=children"><h3 class="h-sm">Children</h3><p class="muted" style="color:var(--ink-2)">Gentle activities and films for younger children.</p></a>
      <a class="tile span-3 reveal" href="/Listing/Default.aspx?CategoryTitle=someone-is-not-expected-to-live"><h3 class="h-sm">Someone is not expected to live</h3><p class="muted">Preparing children and yourself for a death that is coming.</p></a>
      <a class="tile span-3 reveal" href="/Listing/Default.aspx?CategoryTitle=adults-bereaved-as-children"><h3 class="h-sm">Adults bereaved as children</h3><p class="muted">How a childhood bereavement can shape adult life.</p></a>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="services-title">
  <div class="wrap bento">
    <div class="tile tile--ink feature span-12 reveal">
      <div class="feature__text">
        <span class="tag" style="background:var(--sun)">Our services</span>
        <h2 id="services-title" class="h-md">Talk to someone who understands</h2>
        <p style="color:rgb(255 255 255 / .72)">One-to-one sessions, groups and our helpline, run by trained bereavement specialists. No appointment needed to get started.</p>
        <ul class="links" style="color:var(--white)">
          <li><a href="/Pages/Category/child-bereavement-uk-support-services/" style="border-color:rgb(255 255 255 / .16)">Our support services</a></li>
          <li><a href="/making-a-referral" style="border-color:rgb(255 255 255 / .16)">Make a referral</a></li>
          <li><a href="/on-demand" style="border-color:rgb(255 255 255 / .16)">On-demand webinars</a></li>
          <li><a href="https://www.childbereavementuk.org/other-support-organisations-near-you" style="border-color:rgb(255 255 255 / .16)">Find support near you</a></li>
        </ul>
      </div>
      <div class="feature__img">${img('specialist-conversation', 'A bereavement specialist listening to a young person', { sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="read-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Read, watch, listen</span><h2 id="read-title" class="h-lg">Guidance at your own pace.</h2></div><a class="btn btn--line" href="/all-information-by-topic">All topics</a></div>
    <div class="bento">
      <a class="tile span-4 reveal" href="/supporting-bereaved-children-and-young-people/"><div class="tile__media">${img('child-drawing', 'A child drawing a picture', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Most read</span><h3 class="h-sm">Supporting bereaved children and young people</h3></a>
      <a class="tile span-4 reveal" href="/childrens-understanding-of-death"><div class="tile__media">${img('child-thinking', 'A young girl resting her chin on her arms', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Guide</span><h3 class="h-sm">Children’s understanding of death at different ages</h3></a>
      <a class="tile span-4 reveal" href="/explaining-to-a-child-that-someone-has-died"><div class="tile__media">${img('parent-and-child', 'A parent and young child sitting together', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Guide</span><h3 class="h-sm">Explaining to a child that someone has died</h3></a>
      <div class="tile tile--butter span-6 reveal"><div class="tile__top"><span class="tile__icon">${icon('play')}</span></div><h3 class="h-sm">Films</h3>
        <ul class="links"><li><a href="/Listing/Default.aspx?CategoryTitle=short-animated-films">Short animated films</a></li><li><a href="/Listing/Default.aspx?CategoryTitle=short-guidance-films">Short guidance films</a></li><li><a href="/Listing/Default.aspx?CategoryTitle=families-experiences">Families’ experiences</a></li><li><a href="/Listing/Default.aspx?CategoryTitle=young-peoples-films">Young people’s films</a></li></ul></div>
      <div class="tile tile--sky span-6 reveal"><div class="tile__top"><span class="tile__icon">${icon('book')}</span></div><h3 class="h-sm">Resources</h3>
        <ul class="links"><li><a href="/downloadable-resources">Downloadable resources</a></li><li><a href="/Blogs/quick-guides">Quick guides</a></li><li><a href="/Listing/Default.aspx?CategoryTitle=books-resources">Books and resources</a></li><li><a href="/Listing/Default.aspx?CategoryTitle=bereavement-support-resources-in-other-languages">Resources in other languages</a></li></ul></div>
    </div>
  </div>
</section>

<section class="section--tight"><div class="wrap"><div class="talkbar reveal">${img('helpline-specialist', '', { sizes: '52px', cls: 'talkbar__avatar' })}<p><strong>Not sure where to start?</strong><span>Tell us what’s happened and we’ll work it out together.</span></p><a class="btn btn--sun" href="tel:+448000288840">${icon('phone')} 0800 02 888 40</a></div></div></section>
`,
});
