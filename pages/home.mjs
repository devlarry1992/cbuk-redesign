export default ({ img, icon }) => ({
  path: '/',
  current: '/',
  title: 'Child Bereavement UK | Support when a child grieves or a child dies',
  desc: 'Free, confidential support for children, young people, parents and families when a child grieves or when a child dies. Call 0800 02 888 40, Monday to Friday, 8am to 8pm.',
  image: 'find-support',
  intro: true,
  jsonld: [
    { '@type': 'WebSite', '@id': 'https://www.childbereavementuk.org/#site', url: 'https://www.childbereavementuk.org/', name: 'Child Bereavement UK', publisher: { '@id': 'https://www.childbereavementuk.org/#org' },
      potentialAction: { '@type': 'SearchAction', target: 'https://www.childbereavementuk.org/search/?q={query}', 'query-input': 'required name=query' } },
  ],
  body: `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__mosaic" aria-hidden="true">
    <div class="hero__frame">${img('find-support', '', { eager: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</div>
    <div class="hero__frame">${img('child-thinking', '', { eager: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</div>
    <div class="hero__frame">${img('young-person-thinking', '', { eager: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</div>
    <div class="hero__frame">${img('young-boy', '', { eager: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</div>
  </div>
  <div class="wrap hero__body">
    <span class="eyebrow hero__in" style="color:rgb(255 255 255 / .8);--enter-delay:.15s">Free bereavement support across the UK</span>
    <h1 id="hero-title" class="h-xl"><span class="clip"><span class="line-up" style="--line-delay:.2s">No one should</span></span> <span class="clip"><span class="line-up" style="--line-delay:.3s">grieve alone.</span></span></h1>
    <p class="lede hero__in" style="--enter-delay:.45s">We help children, young people, parents and families to rebuild their lives when a child grieves or when a child dies.</p>
    <div class="hero__ctas hero__in" style="--enter-delay:.55s">
      <a class="btn btn--sun" href="#find-support">Find the right support</a>
      <a class="btn btn--ghost" href="tel:+448000288840">${icon('phone')} Call 0800 02 888 40</a>
    </div>
    <dl class="hero__strip hero__in" style="--enter-delay:.7s">
      <div><dt>Helpline</dt><dd><a href="tel:+448000288840">0800 02 888 40</a></dd></div>
      <div><dt>Open</dt><dd>Mon to Fri, 8am to 8pm</dd></div>
      <div><dt>Text or WhatsApp</dt><dd><a href="https://wa.me/447418341800">07418 341 800</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:ask@childbereavementuk.org">ask@childbereavementuk.org</a></dd></div>
    </dl>
  </div>
</section>

<section class="section" id="find-support" aria-labelledby="finder-title">
  <div class="wrap">
    <div class="head reveal">
      <div><span class="eyebrow">Find support</span><h2 id="finder-title" class="h-lg">Two questions, and we’ll point you <span class="mark">the right way.</span></h2></div>
      <p class="lede" style="max-width:38ch">Whatever brought you here, there is support for you. Nothing you choose here is saved or shared.</p>
    </div>
    <form class="finder reveal" id="finder" onsubmit="return false">
      <div class="finder__panel">
        <fieldset>
          <legend><span>01</span>Who are you looking for support for?</legend>
          <div class="chips">
            <label class="chip"><input type="radio" name="who" value="parent" checked><span>Me, my baby or child has died</span></label>
            <label class="chip"><input type="radio" name="who" value="carer"><span>A child I care for is grieving</span></label>
            <label class="chip"><input type="radio" name="who" value="young"><span>Me, I’m a young person</span></label>
            <label class="chip"><input type="radio" name="who" value="professional"><span>I’m a professional</span></label>
          </div>
        </fieldset>
        <fieldset>
          <legend><span>02</span>How would you like help?</legend>
          <div class="chips">
            <label class="chip"><input type="radio" name="how" value="talk" checked><span>Talk to someone now</span></label>
            <label class="chip"><input type="radio" name="how" value="read"><span>Read at my own pace</span></label>
            <label class="chip"><input type="radio" name="how" value="watch"><span>Watch and listen</span></label>
          </div>
        </fieldset>
        <p class="muted" style="font-size:14px">If you are worried about your safety or someone else’s right now, call 999.</p>
      </div>
      <div class="finder__result" data-result aria-live="polite">
        <span class="num" data-num>01</span>
        <h3 class="h-md" data-title>Support for parents whose baby or child has died</h3>
        <p data-note>Call 0800 02 888 40, Monday to Friday, 8am to 8pm.</p>
        <ul data-list></ul>
        <a class="btn" data-cta href="tel:+448000288840">${icon('arrow')} Call 0800 02 888 40</a>
      </div>
    </form>
  </div>
</section>

<section class="section--tight" aria-labelledby="ways-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Talk to a bereavement specialist</span><h2 id="ways-title" class="h-md">No appointment, no waiting list. Just support when you need it.</h2></div></div>
    <div class="bento">
      <a class="tile tile--sun span-3 reveal" href="tel:+448000288840"><div class="tile__top"><span class="tile__icon">${icon('phone')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><p class="muted" style="color:var(--ink-2)">Call free</p><p class="big">0800 02 888 40</p></div></div></a>
      <a class="tile tile--sage span-3 reveal" href="https://wa.me/447418341800"><div class="tile__top"><span class="tile__icon">${icon('whatsapp')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><p class="muted" style="color:var(--ink-2)">Text or WhatsApp, 13+</p><p class="big">07418 341 800</p></div></div></a>
      <a class="tile tile--sky span-3 reveal" href="mailto:ask@childbereavementuk.org"><div class="tile__top"><span class="tile__icon">${icon('mail')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><p class="muted" style="color:var(--ink-2)">Email</p><p class="big">Write to us</p></div></div></a>
      <a class="tile tile--lilac span-3 reveal" href="/contact-us/#chat"><div class="tile__top"><span class="tile__icon">${icon('chat')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><p class="muted" style="color:var(--ink-2)">Live chat</p><p class="big">Chat with us</p></div></div></a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="now-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Happening now</span><h2 id="now-title" class="h-lg">This Christmas, every gift is doubled.</h2></div><a class="btn btn--line" href="/news/">All news</a></div>
    <div class="bento">
      <a class="tile tile--butter feature feature--video span-8 reveal" href="/givehope/">
        <div class="feature__text"><span class="tag" style="background:var(--white)">Christmas appeal</span><h3 class="h-md">Give the gift of hope to a grieving child or parent</h3><p>Your donation today will be doubled, and give a spark of hope to a grieving child, young person or parent this Christmas.</p><span class="btn btn--red">${icon('heart')} Give hope today</span></div>
        <div class="feature__img"><video src="/video/give-hope.mp4" poster="/video/give-hope-poster.webp" autoplay muted loop playsinline preload="metadata" aria-label="Give the Gift of Hope Christmas appeal film"></video></div>
      </a>
      <a class="tile span-4 reveal" href="/news/show-garden-rhs-chelsea-flower-show-2027/">
        <div class="tile__media">${img('chelsea-show-garden', 'Design for the Child Bereavement UK show garden at RHS Chelsea Flower Show 2027', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div>
        <span class="tag">RHS Chelsea 2027</span><h3 class="h-sm">We’re going to the RHS Chelsea Flower Show</h3>
        <p class="muted">A show garden by Andy Sturgeon, shining a light on bereavement. Sponsored by Project Giving Back.</p>
      </a>
      <a class="tile span-6 reveal" href="/askme/">
        <div class="tile__media">${img('ask-me-education', 'Pupils raising their hands for the Ask Me: Education campaign', { sizes: '(max-width: 1000px) 100vw, 50vw' })}</div>
        <span class="tag">Ask Me: Education</span><h3 class="h-sm">Will your school offer compassionate grief support to every bereaved student?</h3>
        <p class="muted">Free bereavement plans, guides and resources for schools. More than 15,000 children and young people supported in the first year.</p>
      </a>
      <a class="tile tile--ink tile--globe span-6 reveal" href="/news/child-bereavement-uks-digital-innovation-wins-international-recognition">
        <div class="globe" aria-hidden="true"><canvas data-globe></canvas></div>
        <script type="module" src="/js/globe.js"></script>
        <span class="tag" style="background:var(--sun)">News</span>
        <h3 class="h-md" style="margin-top:auto">Our digital support wins international recognition</h3>
        <p style="color:rgb(255 255 255 / .7)">Child Bereavement UK’s digital systems have been recognised for their global humanitarian impact.</p>
        <div class="tile__foot"><span></span><span class="icon-btn">${icon('arrow')}</span></div>
      </a>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="how-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">How support works</span><h2 id="how-title" class="h-lg">One conversation can be the start.</h2></div></div>
    <ol class="steps reveal" style="list-style:none;margin:0;padding:0">
      <li class="step"><span class="step__n">01</span><h3>Reach out</h3><p class="muted">Call, text, email or chat. Whether you are newly bereaved or have been grieving for years.</p></li>
      <li class="step"><span class="step__n">02</span><h3>Talk it through</h3><p class="muted">A trained bereavement specialist listens, and helps you work out what would help.</p></li>
      <li class="step"><span class="step__n">03</span><h3>Ongoing support</h3><p class="muted">One conversation or regular sessions, through the tough days, the milestones and everything in between.</p></li>
      <li class="step"><span class="step__n">04</span><h3>Never on your own</h3><p class="muted">Groups, films and guides for every age, so the whole family has somewhere to turn.</p></li>
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="stories-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Family stories</span><h2 id="stories-title" class="h-lg">In their own words.</h2></div><a class="btn btn--line" href="/stories/">See all stories</a></div>
    <div class="rail reveal">
      <a class="story" href="/stories/keeley/"><div class="story__img">${img('story-keeley', 'Keeley', { sizes: '(max-width: 760px) 80vw, 25vw' })}</div><span class="tag">Young person</span><h3>Keeley</h3><p class="muted">Keeley talks about her mother’s death, the support she received and being part of our young people’s group.</p></a>
      <a class="story" href="/stories/kayleigh/"><div class="story__img">${img('story-kayleigh', 'Kayleigh', { sizes: '(max-width: 760px) 80vw, 25vw', cls: 'pos-right' })}</div><span class="tag">Young person</span><h3>Kayleigh</h3><p class="muted">Kayleigh’s mum died from cancer when she was 14. She shares how she has been supported.</p></a>
      <a class="story" href="/stories/eamonn-and-jenna/"><div class="story__img">${img('story-eamonn-jenna', 'Eamonn and his daughter Jenna', { sizes: '(max-width: 760px) 80vw, 25vw' })}</div><span class="tag">Family</span><h3>Eamonn and Jenna</h3><p class="muted">Eamonn’s wife Sasha died when their daughters were 8 and 5. They talk about the impact on their family.</p></a>
      <a class="story" href="/stories/melissa-and-theo/"><div class="story__img">${img('story-melissa-theo', 'Melissa and her son Theo', { sizes: '(max-width: 760px) 80vw, 25vw' })}</div><span class="tag">Family</span><h3>Melissa and Theo</h3><p class="muted">Melissa and her son talk about how her cousin Lawrence’s death affected them, and the support they found.</p></a>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="impact-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Our impact</span><h2 id="impact-title" class="h-lg">Your support makes this possible.</h2></div></div>
    <div class="stats">
      <div class="stat tile--sun reveal"><strong>130,000</strong><p>bereaved children, young people and parents supported</p></div>
      <div class="stat tile--peach reveal"><strong>£6.7m</strong><p>raised from our generous supporters</p></div>
      <div class="stat tile--sky reveal"><strong>3.5m</strong><p>people reached through our digital support</p></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="guide-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">From our specialists</span><h2 id="guide-title" class="h-lg">Guidance you can trust.</h2></div><a class="btn btn--line" href="/blog/">Read the blog</a></div>
    <div class="bento">
      <a class="tile tile--lilac feature span-12 reveal" href="/blog/grief-feels-like-fear/">
        <div class="feature__text"><span class="tag" style="background:var(--white)">Blog</span><h3 class="h-md">“Grief feels like fear”</h3><p>Julia Samuel, Founder Patron of Child Bereavement UK, explains why grief feels like fear and what can help.</p><span class="btn">Read Julia’s piece</span></div>
        <div class="feature__img">${img('julia-samuel', 'Julia Samuel, Founder Patron of Child Bereavement UK', { sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
      </a>
      <a class="tile span-4 reveal" href="/professionals/when-a-baby-or-child-has-died/"><div class="tile__media">${img('medical-professionals', 'A health professional supporting a young person', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">For professionals</span><h3 class="h-sm">When a baby or child has died: guidance for medical professionals</h3></a>
      <a class="tile span-4 reveal" href="/professionals/supporting-children-in-hospital/"><div class="tile__media">${img('healthcare-guidance', 'A child looking out of a window', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">For professionals</span><h3 class="h-sm">Supporting children when someone has died in hospital</h3></a>
      <a class="tile span-4 reveal" href="/professionals/traumatic-bereavement/"><div class="tile__media">${img('traumatic-bereavement', 'Illustration of three young people talking outside a school', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">For professionals</span><h3 class="h-sm">Traumatic bereavement resources from the UK Trauma Council</h3></a>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="involved-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Get involved</span><h2 id="involved-title" class="h-lg">Find your next challenge.</h2></div><a class="btn btn--line" href="/events/">Calendar of events</a></div>
    <div class="rows reveal">
      <a class="row" href="/events/brighton-marathon/"><span class="row__date">4 Apr 2027</span><div><h3>Brighton Marathon</h3><p>East Sussex. Charity places available.</p></div><span class="icon-btn">${icon('arrow')}</span></a>
      <a class="row" href="/events/london-to-brighton/"><span class="row__date">29 May 2027</span><div><h3>London 2 Brighton Ultra Challenge</h3><p>Walk, jog or run 100km, 75km, 50km or 25km over 29 to 30 May.</p></div><span class="icon-btn">${icon('arrow')}</span></a>
      <a class="row" href="/events/charity-skydives/"><span class="row__date">Any date</span><div><h3>Skydives</h3><p>Take the leap for grieving families, at airfields across the UK.</p></div><span class="icon-btn">${icon('arrow')}</span></a>
      <a class="row" href="/events/bungee-jumps/"><span class="row__date">Any date</span><div><h3>Bungee jumps</h3><p>A short, sharp thrill that raises vital funds.</p></div><span class="icon-btn">${icon('arrow')}</span></a>
    </div>
    <div class="bento" style="margin-top:12px">
      <a class="tile tile--peach span-4 reveal" href="/fundraise/"><div class="tile__media">${img('brighton-marathon', 'A runner smiling during the Brighton Marathon', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><h3 class="h-sm">Fundraise for us</h3><p class="muted" style="color:var(--ink-2)">Raise funds your way and help families reach vital support.</p></a>
      <a class="tile tile--sky span-4 reveal" href="/voice-participation/"><div class="tile__media">${img('youth-team', 'Young people working together around a table', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><h3 class="h-sm">Join our Youth Team</h3><p class="muted" style="color:var(--ink-2)">Use your voice to shape our services and support others.</p></a>
      <a class="tile tile--sage span-4 reveal" href="/volunteer/"><div class="tile__media">${img('volunteer-heart', 'A supporter making a heart shape with their hands', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><h3 class="h-sm">Volunteer with us</h3><p class="muted" style="color:var(--ink-2)">Help us reach more families with compassionate, tailored support.</p></a>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="wrap">
    <div class="talkbar reveal">
      ${img('helpline-specialist', '', { sizes: '52px', cls: 'talkbar__avatar' })}
      <p><strong>Not sure where to start?</strong><span>That’s okay. Tell us what’s happened and we’ll work it out together.</span></p>
      <a class="btn btn--sun" href="tel:+448000288840">${icon('phone')} 0800 02 888 40</a>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="donate-title">
  <div class="wrap">
    <div class="band reveal">
      ${img('donate-smile', '', { sizes: '100vw' })}
      <span class="eyebrow" style="color:rgb(255 255 255 / .8)">Donate</span>
      <h2 id="donate-title" class="h-lg">Help a grieving family find hope for tomorrow.</h2>
      <form action="/donate/" method="get" style="display:grid;gap:16px">
        <div class="amounts chips" data-amounts role="radiogroup" aria-label="Donation amount">
          <label class="chip"><input type="radio" name="amount" value="10"><span>£10</span></label>
          <label class="chip"><input type="radio" name="amount" value="25" checked><span>£25</span></label>
          <label class="chip"><input type="radio" name="amount" value="50"><span>£50</span></label>
          <label class="chip"><input type="radio" name="amount" value="100"><span>£100</span></label>
        </div>
        <button class="btn btn--sun" type="submit" data-give style="justify-self:start">Give £25 today</button>
      </form>
    </div>
  </div>
</section>
`,
});
