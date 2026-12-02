const URL = 'https://www.childbereavementuk.org/news/show-garden-rhs-chelsea-flower-show-2027/';
const H = 'Child Bereavement UK’s Show Garden at RHS Chelsea Flower Show 2027';

export default ({ img, icon }) => ({
  path: '/news/show-garden-rhs-chelsea-flower-show-2027/',
  current: '/news/',
  title: 'Our Show Garden at RHS Chelsea Flower Show 2027 | Child Bereavement UK',
  desc: 'Child Bereavement UK will have a show garden by Andy Sturgeon at RHS Chelsea 2027, sponsored by Project Giving Back and supported by Westerleigh Group.',
  image: 'chelsea-show-garden',
  ogType: 'article',
  jsonld: [
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
      { '@type': 'ListItem', position: 2, name: 'News', item: 'https://www.childbereavementuk.org/news/' },
      { '@type': 'ListItem', position: 3, name: 'RHS Chelsea 2027', item: URL },
    ] },
    { '@type': 'NewsArticle', headline: H, mainEntityOfPage: URL, datePublished: '2026-11-14',
      image: 'https://www.childbereavementuk.org/img/chelsea-show-garden-1600.webp',
      author: { '@type': 'Person', name: 'Emma Rawle' }, publisher: { '@id': 'https://www.childbereavementuk.org/#org' } },
  ],
  body: `
<div class="wrap page-head" style="padding-bottom:0">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li><a href="/news/">News</a></li><li aria-current="page">RHS Chelsea 2027</li></ol></nav>
</div>
<section class="wrap page-hero" aria-labelledby="news-title">
  <div class="page-hero__text">
    <span class="eyebrow">News · Events</span>
    <h1 id="news-title" class="h-xl">${H}</h1>
    <div class="meta"><span>By Emma Rawle</span><time datetime="2026-11-14">14 November 2026</time><span>${icon('clock')} 4 min read</span></div>
  </div>
  <div class="page-hero__img">${img('chelsea-show-garden', 'Design for the Child Bereavement UK Garden at RHS Chelsea', { eager: true, sizes: '(max-width: 860px) 100vw, 48vw' })}</div>
</section>

<section class="section">
  <div class="wrap article">
    <aside class="toc" aria-label="On this page">
      <span class="eyebrow">On this page</span>
      <ol><li><a href="#announce">We’re going to Chelsea</a></li><li><a href="#garden">The garden</a></li><li><a href="#designer">About the designer</a></li><li><a href="#awareness">Raising awareness</a></li></ol>
      <div class="callout" style="margin-top:16px"><strong>17–22 May 2027</strong><span style="font-size:15px">RHS Chelsea Flower Show, London.</span></div>
    </aside>
    <article class="prose">
      <h2 id="announce" style="margin-top:0">We’re going to RHS Chelsea Flower Show 2027!</h2>
      <p>We’re thrilled to announce that Child Bereavement UK has been selected by Project Giving Back as one of just three charities it will support through a show garden at the world-renowned RHS Chelsea Flower Show, taking place from 17 to 22 May 2027.</p>
      <p>The garden is sponsored by Project Giving Back, the grant-making charity that has supported gardens for good causes at RHS Chelsea since 2022, and kindly supported by Westerleigh Group, crematorium operators who share our commitment to caring for bereaved families. It will help open significant conversations about grief, and show why no one should have to face bereavement alone.</p>
      <p>Designed by RHS Chelsea gold medal winner Andy Sturgeon, the garden will reflect how grief can make the world feel unfamiliar, as people navigate a deeply personal journey that can be hard to put into words. Through striking design and thoughtful planting, it will offer a welcoming space to pause and reflect.</p>

      <h2 id="garden">The Child Bereavement UK Garden</h2>
      <p>The garden reflects a shared commitment, with Westerleigh Group, to supporting bereaved families with empathy, comfort and peace of mind when it matters most. By combining the restorative power of nature with an important message about grief, it will encourage reflection, connection and conversation, and raise awareness of the support available to children, young people, parents and families.</p>
      <blockquote>The Child Bereavement UK Garden at RHS Chelsea is an important opportunity to raise awareness of the vital support our charity offers, helping us reach more people who need support so they don’t have to face their grief alone.<footer>Fergus Crow, Chief Executive, Child Bereavement UK</footer></blockquote>
      <p>The design highlights the importance of acknowledging and discussing grief, recognising that everyone’s experience is different and that there is no linear path through bereavement.</p>
      <blockquote>We’re particularly proud that this garden will have a legacy long beyond the 2027 show, when we give it a permanent home at one of our crematoria.<footer>Debbie Smith, CEO, Westerleigh Group</footer></blockquote>
      <p>The vision is a freely accessible community space for remembrance, reflection and connection, where people can come together and find comfort in nature.</p>

      <h2 id="designer">About the designer</h2>
      <figure>${img('hands-support', 'Two people holding hands in support', { sizes: '(max-width: 900px) 100vw, 720px' })}<figcaption>Andy’s own experience of bereavement, and that of his three children, is woven into the design.</figcaption></figure>
      <p>Andy Sturgeon has a personal connection to Child Bereavement UK, having received support after the death of his partner in 2009. Inspired by art and architecture, his work explores the relationship between plants, buildings and the wider landscape. He has won nine RHS Gold medals at Chelsea and three Best in Show awards.</p>

      <h2 id="awareness">Raising awareness of bereavement</h2>
      <p>By showing the garden at one of the world’s most celebrated horticultural events, and at its permanent home afterwards, we hope to normalise conversations about grief and show the vital role specialist support plays in helping children, young people and parents rebuild their lives.</p>
      <div class="callout"><h2 class="h-sm" style="margin:0">Grieving, or supporting someone who is?</h2><p style="margin:0">Our bereavement specialists are here Monday to Friday, 8am–8pm.</p><div class="hero__ctas"><a class="btn btn--ink" href="tel:+448000288840">${icon('phone')} 0800 02 888 40</a><a class="btn btn--line" href="/support/">Find support</a></div></div>
      <div class="share" aria-label="Share this story"><a class="btn btn--line" href="mailto:?subject=Child%20Bereavement%20UK%20at%20RHS%20Chelsea&body=${encodeURIComponent(URL)}">${icon('mail')} Email</a><a class="btn btn--line" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(URL)}">Facebook</a></div>
    </article>
  </div>
</section>

<section class="section--tight" aria-labelledby="latest-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Latest</span><h2 id="latest-title" class="h-lg">More news</h2></div><a class="btn btn--line" href="/news/">All news</a></div>
    <div class="bento">
      <a class="tile tile--butter span-4 reveal" href="/news/child-bereavement-uks-digital-innovation-wins-international-recognition"><span class="tag" style="background:var(--white)">Award</span><h3 class="h-sm">Digital innovation wins international recognition</h3></a>
      <a class="tile tile--peach span-4 reveal" href="/news/"><span class="tag" style="background:var(--white)">Education</span><h3 class="h-sm">Ask Me: Education celebrates its first anniversary, with more than 15,000 children and young people supported</h3></a>
      <a class="tile tile--sky span-4 reveal" href="/news/"><span class="tag" style="background:var(--white)">Youth voice</span><h3 class="h-sm">Youth Ambassador Daisy to share her voice at Parliament</h3></a>
    </div>
  </div>
</section>
`,
});
