export default ({ img, icon }) => ({
  path: '/about-us/',
  current: '/about-us/',
  title: 'About Child Bereavement UK | Our story, mission and people',
  desc: 'Child Bereavement UK helps children and young people (up to age 25), parents and families to rebuild their lives when a child grieves or when a child dies.',
  image: 'youth-team',
  jsonld: [{ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
    { '@type': 'ListItem', position: 2, name: 'About us', item: 'https://www.childbereavementuk.org/about-us/' },
  ] }, { '@type': 'AboutPage', name: 'About Child Bereavement UK', about: { '@id': 'https://www.childbereavementuk.org/#org' } }],
  body: `
<div class="wrap page-head" style="padding-bottom:0">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">About us</li></ol></nav>
</div>
<section class="wrap page-hero" aria-labelledby="about-title">
  <div class="page-hero__text">
    <span class="eyebrow">About us</span>
    <h1 id="about-title" class="h-xl">Here when a child grieves, or <span class="mark">a child dies.</span></h1>
    <p class="lede">Child Bereavement UK helps children and young people up to the age of 25, parents and families to rebuild their lives when a child grieves or when a child dies. We also train professionals to give families the best possible care.</p>
  </div>
  <div class="page-hero__img">${img('youth-team', 'Members of our youth team together', { eager: true, sizes: '(max-width: 860px) 100vw, 48vw' })}</div>
</section>

<section class="section" aria-labelledby="believe-title">
  <div class="wrap bento">
    <div class="tile tile--butter span-7 reveal" style="display:grid;gap:16px;align-content:end;min-height:320px">
      <span class="eyebrow">What we believe</span>
      <h2 id="believe-title" class="h-lg">No one should face grief alone.</h2>
      <p style="color:var(--ink-2)">Every bereaved child, young person and family should have access to the support they need, when they need it, wherever they live.</p>
    </div>
    <div class="tile span-5 reveal" style="padding:0;overflow:hidden;min-height:320px">${img('hands-support', 'Two people holding hands', { sizes: '(max-width: 1000px) 100vw, 42vw' })}</div>
  </div>
</section>

<section class="section--tight" aria-labelledby="what-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">What we do</span><h2 id="what-title" class="h-lg">Four things, done well.</h2></div></div>
    <ol class="steps reveal">
      <li class="step"><span class="step__n">01</span><h3>Specialist support</h3><p class="muted">Free sessions, groups and a helpline run by trained bereavement specialists.</p></li>
      <li class="step"><span class="step__n">02</span><h3>Guidance for everyone</h3><p class="muted">Films, guides and resources reaching millions online every year.</p></li>
      <li class="step"><span class="step__n">03</span><h3>Training professionals</h3><p class="muted">Helping schools, hospitals and workplaces respond with confidence.</p></li>
      <li class="step"><span class="step__n">04</span><h3>Speaking up</h3><p class="muted">Campaigning so support never comes down to luck or postcode.</p></li>
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="impact-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Our impact</span><h2 id="impact-title" class="h-lg">Last year, together.</h2></div><a class="btn btn--line" href="/annual-report">Annual report</a></div>
    <div class="stats">
      <div class="stat tile--sun reveal"><strong>130,000</strong><p>bereaved children, young people and parents supported</p></div>
      <div class="stat tile--peach reveal"><strong>£6.7m</strong><p>raised from our generous supporters</p></div>
      <div class="stat tile--sky reveal"><strong>3.5m</strong><p>people reached through our digital support</p></div>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="people-title">
  <div class="wrap bento">
    <div class="tile tile--ink feature span-12 reveal">
      <div class="feature__text">
        <span class="tag" style="background:var(--sun)">Our people</span>
        <h2 id="people-title" class="h-md">Led by people who listen</h2>
        <p style="color:rgb(255 255 255 / .72)">Our Chief Executive Fergus Crow leads a team of bereavement specialists, trainers and fundraisers, alongside Youth Ambassadors who make sure young people’s voices shape everything we do.</p>
        <ul class="links" style="color:var(--white)">
          <li><a href="/our-people" style="border-color:rgb(255 255 255 / .16)">Trustees and leadership</a></li>
          <li><a href="/youth-ambassadors" style="border-color:rgb(255 255 255 / .16)">Youth Ambassadors</a></li>
          <li><a href="/vacancies" style="border-color:rgb(255 255 255 / .16)">Work with us</a></li>
          <li><a href="/news/" style="border-color:rgb(255 255 255 / .16)">News and media</a></li>
        </ul>
      </div>
      <div class="feature__img">${img('specialist-conversation', 'A bereavement specialist in conversation', { sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="facts-title">
  <div class="wrap bento">
    <div class="tile span-6 reveal"><h2 id="facts-title" class="h-sm">Registered charity</h2><p class="muted">England and Wales 1061359, Scotland SC041140. Conway House, 31–33 Worcester Street, Gloucester GL1 3AJ.</p><ul class="links"><li><a href="/policies">Policies, terms and conditions</a></li><li><a href="/contact-us/">Contact us</a></li></ul></div>
    <div class="tile tile--sage span-6 reveal" style="display:grid;align-content:space-between;gap:20px"><h2 class="h-sm">Patron and supporters</h2><p style="color:var(--ink-2)">Our work is made possible by families, volunteers, companies and trusts who give their time and money so that support stays free.</p><a class="btn btn--ink" href="/get-involved/" style="justify-self:start">Get involved ${icon('arrow')}</a></div>
  </div>
</section>
`,
});
