const ways = [
  ['Give hope', 'Our Christmas appeal: help a grieving family through the holidays.', '/give-hope', 'tile--butter'],
  ['Giving in memory', 'Remember someone special with a tribute fund or in-memory gifts.', '/giving-in-memory', 'tile--peach'],
  ['Gift in your will', 'A gift that supports families for years to come.', '/gifts-in-wills', 'tile--sky'],
  ['Make a Difference draw', 'Play our weekly draw for the chance to win, every week.', '/make-a-difference-draw', 'tile--lilac'],
  ['Payroll giving', 'Give straight from your salary, before tax.', '/payroll-giving', ''],
  ['Philanthropy', 'Fund a service, a region or a new programme.', '/philanthropy', ''],
  ['Trusts and foundations', 'Partner with us on projects that change practice.', '/trusts-and-foundations', ''],
  ['Corporate partner', 'Make your company part of the story.', '/corporate-partnerships', ''],
];

export default ({ img, icon }) => ({
  path: '/donate/',
  current: '',
  title: 'Donate to Child Bereavement UK | Help a grieving family today',
  desc: 'Your donation helps a bereaved child, young person or family get free specialist support. Give once, monthly, in memory or through a gift in your will.',
  image: 'donate-smile',
  jsonld: [
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
      { '@type': 'ListItem', position: 2, name: 'Donate', item: 'https://www.childbereavementuk.org/donate/' },
    ] },
    { '@type': 'DonateAction', recipient: { '@id': 'https://www.childbereavementuk.org/#org' }, target: 'https://www.childbereavementuk.org/donate/' },
  ],
  body: `
<div class="wrap page-head" style="padding-bottom:0">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">Donate</li></ol></nav>
</div>
<section class="wrap page-hero" aria-labelledby="don-title">
  <div class="page-hero__text">
    <span class="eyebrow">Donate</span>
    <h1 id="don-title" class="h-xl">No family should <span class="mark">grieve alone.</span></h1>
    <p class="lede">We receive no government funding for most of what we do. Your gift keeps our helpline open and our specialists there for the families who need them.</p>
  </div>
  <div class="page-hero__img">${img('donate-smile', 'A smiling child with a parent', { eager: true, sizes: '(max-width: 860px) 100vw, 48vw' })}</div>
</section>

<section class="section--tight" aria-labelledby="give-title">
  <div class="wrap">
    <div class="band reveal">
      ${img('hands-support', '', { sizes: '100vw' })}
      <span class="eyebrow" style="color:rgb(255 255 255 / .8)">Give today</span>
      <h2 id="give-title" class="h-lg">Make a donation</h2>
      <p style="color:rgb(255 255 255 / .8)">Choose an amount, once or every month.</p>
      <form action="/donate/" method="get" style="display:grid;gap:16px">
        <div class="amounts chips" role="radiogroup" aria-label="How often"><label class="chip"><input type="radio" name="freq" value="once"><span>Once</span></label><label class="chip"><input type="radio" name="freq" value="monthly" checked><span>Monthly</span></label></div>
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

<section class="section" aria-labelledby="impact-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Where it goes</span><h2 id="impact-title" class="h-lg">What your gift does.</h2></div></div>
    <div class="stats">
      <div class="stat tile--sun reveal"><strong>130,000</strong><p>people supported by our services and resources last year</p></div>
      <div class="stat tile--peach reveal"><strong>£6.7m</strong><p>raised by supporters to keep support free</p></div>
      <div class="stat tile--sky reveal"><strong>3.5m</strong><p>visits to our online guidance and films</p></div>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="other-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">More ways to give</span><h2 id="other-title" class="h-lg">Give in the way that suits you.</h2></div></div>
    <div class="bento">
      ${ways.map(([h, p, href, cls]) => `<a class="tile ${cls} span-3 reveal" href="${href}"><div class="tile__top"><span></span><span class="icon-btn">${icon('arrow')}</span></div><h3 class="h-sm">${h}</h3><p class="muted"${cls ? ' style="color:var(--ink-2)"' : ''}>${p}</p></a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section"><div class="wrap"><div class="talkbar reveal">${img('helpline-specialist', '', { sizes: '52px', cls: 'talkbar__avatar' })}<p><strong>Questions about giving?</strong><span>Supporter care: 01242 515 157, Mon–Fri 9am–5pm.</span></p><a class="btn btn--sun" href="mailto:supportercare@childbereavementuk.org">${icon('mail')} Email us</a></div></div></section>
`,
});
