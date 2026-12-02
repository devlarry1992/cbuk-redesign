const faqs = [
  ['Do I need an appointment to speak to someone?', 'No. You can call, text, email or chat with a bereavement specialist whenever our lines are open. There are no appointments and no long waiting times.'],
  ['Who can contact the helpline?', 'Anyone. Our bereavement specialists support people who are grieving themselves, and people who are supporting someone else, including parents, carers, family members and professionals.'],
  ['What are your opening hours?', 'Our bereavement specialists are available Monday to Friday, 8am to 8pm, excluding bank holidays. Our office teams work 9am to 5pm, Monday to Friday.'],
  ['Can I use WhatsApp or text?', 'Yes. Message 07418 341 800 by text or WhatsApp. You must be 13 or older to receive support via WhatsApp.'],
  ['Is it free and confidential?', 'Yes. Our support is free, and what you share with us is treated in confidence.'],
];

export default ({ img, icon }) => ({
  path: '/contact-us/',
  current: '/contact-us/',
  title: 'Contact us | Child Bereavement UK',
  desc: 'Speak to a bereavement specialist free on 0800 02 888 40, by text or WhatsApp on 07418 341 800, by email or live chat. Plus contact details for our teams and media office.',
  image: 'helpline-specialist',
  jsonld: [
    { '@type': 'ContactPage', '@id': 'https://www.childbereavementuk.org/contact-us/#page', url: 'https://www.childbereavementuk.org/contact-us/', name: 'Contact us', about: { '@id': 'https://www.childbereavementuk.org/#org' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
      { '@type': 'ListItem', position: 2, name: 'Contact us', item: 'https://www.childbereavementuk.org/contact-us/' },
    ] },
    { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
  body: `
<div class="wrap page-head">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">Contact us</li></ol></nav>
  <h1 class="h-xl">We’re here when <span class="mark">you need us.</span></h1>
  <p class="lede">Whether you’re facing the death of someone important, are newly bereaved or have been grieving for some time, you can reach out to us. No appointment needed, no long wait. Just support when it’s needed.</p>
</div>

<section class="section--tight" aria-labelledby="talk-title" style="padding-top:0">
  <div class="wrap">
    <div class="bento">
      <div class="tile tile--sun feature span-8 reveal" style="min-height:420px">
        <div class="feature__text">
          <span class="tag" style="background:var(--white)">${icon('clock')} Open now: Mon to Fri, 8am to 8pm</span>
          <h2 id="talk-title" class="h-md">Speak with a bereavement specialist</h2>
          <p>Our trained specialists can help you through the tough days, the milestones and everything in between, whether it’s one conversation or regular support. They’re here for everyone, whether you’re personally bereaved or supporting someone who is.</p>
          <a class="btn" href="tel:+448000288840">${icon('phone')} Call free on 0800 02 888 40</a>
        </div>
        <div class="feature__img">${img('helpline-specialist', 'A Child Bereavement UK specialist answering the helpline', { sizes: '(max-width: 760px) 100vw, 33vw', eager: true })}</div>
      </div>
      <a class="tile tile--sage span-4 reveal" href="https://wa.me/447418341800"><div class="tile__top"><span class="tile__icon">${icon('whatsapp')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><p>Text or WhatsApp</p><p class="big">07418 341 800</p><p class="muted" style="color:var(--ink-2);font-size:14px;margin-top:6px">You must be 13 or older to receive support via WhatsApp.</p></div></div></a>
      <a class="tile tile--sky span-6 reveal" href="mailto:ask@childbereavementuk.org"><div class="tile__top"><span class="tile__icon">${icon('mail')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><p>Email</p><p class="big">ask@childbereavementuk.org</p></div></div></a>
      <a class="tile tile--lilac span-6 reveal" id="chat" href="#chat"><div class="tile__top"><span class="tile__icon">${icon('chat')}</span><span class="icon-btn">${icon('arrow')}</span></div><div class="tile__foot"><div><p>Live chat</p><p class="big">Chat with a specialist</p></div></div></a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="form-title">
  <div class="wrap bento">
    <div class="span-5 reveal" style="display:grid;gap:16px;align-content:start">
      <span class="eyebrow">Send us a message</span>
      <h2 id="form-title" class="h-lg">Prefer to write it down?</h2>
      <p class="lede">Tell us a little about what’s happened and how we can help. A bereavement specialist will reply, usually within one working day.</p>
      <p class="muted" style="font-size:15px">If you or someone else is in immediate danger, please call 999.</p>
    </div>
    <form class="tile span-7 reveal" action="/contact-us/thank-you/" method="post" style="gap:20px">
      <div class="form-grid">
        <div class="field"><label for="c-name">Your name</label><input id="c-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="c-email">Email address</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="c-phone">Phone (optional)</label><input id="c-phone" name="phone" type="tel" autocomplete="tel"></div>
        <div class="field"><label for="c-topic">I’m getting in touch about</label>
          <select id="c-topic" name="topic"><option>Bereavement support for me</option><option>Supporting a grieving child</option><option>Support for a young person</option><option>Professional advice or training</option><option>Something else</option></select></div>
        <div class="field full"><label for="c-msg">Your message</label><textarea id="c-msg" name="message" required></textarea></div>
      </div>
      <label class="consent"><input type="checkbox" name="consent" required> I’m happy for Child Bereavement UK to use these details to reply to me, in line with the privacy policy.</label>
      <button class="btn btn--sun" type="submit" style="justify-self:start">Send message</button>
    </form>
  </div>
</section>

<section class="section--tight" aria-labelledby="teams-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Other enquiries</span><h2 id="teams-title" class="h-md">Contacting our teams</h2></div><p class="muted" style="max-width:42ch">For anything other than bereavement support, please email in the first instance. Office hours are 9am to 5pm, Monday to Friday.</p></div>
    <div class="dir">
      <div class="tile reveal"><h3 class="h-sm">Administration and finance</h3><dl><dt>Email</dt><dd><a href="mailto:enquiries@childbereavementuk.org">enquiries@childbereavementuk.org</a></dd><dt>Phone</dt><dd><a href="tel:+441242515157">01242 515 157</a></dd></dl></div>
      <div class="tile reveal"><h3 class="h-sm">Media and press</h3><p class="muted" style="font-size:15px">Information, comment and interviews about childhood bereavement.</p><dl><dt>Email</dt><dd><a href="mailto:media@childbereavementuk.org">media@childbereavementuk.org</a></dd><dt>Phone</dt><dd><a href="tel:+441242515157">01242 515 157</a></dd></dl></div>
      <div class="tile reveal"><h3 class="h-sm">Supporter care</h3><p class="muted" style="font-size:15px">Donations, fundraising and gifts in memory.</p><dl><dt>Email</dt><dd><a href="mailto:supportercare@childbereavementuk.org">supportercare@childbereavementuk.org</a></dd><dt>Phone</dt><dd><a href="tel:+441242515157">01242 515 157</a></dd></dl></div>
      <div class="tile reveal"><h3 class="h-sm">Training</h3><p class="muted" style="font-size:15px">Courses and bespoke training for professionals.</p><dl><dt>Email</dt><dd><a href="mailto:training@childbereavementuk.org">training@childbereavementuk.org</a></dd></dl></div>
      <div class="tile reveal"><h3 class="h-sm">HR and recruitment</h3><dl><dt>Email</dt><dd><a href="mailto:HR@childbereavementuk.org">HR@childbereavementuk.org</a></dd><dd><a href="mailto:recruitment@childbereavementuk.org">recruitment@childbereavementuk.org</a></dd><dt>Phone</dt><dd><a href="tel:+441242515157">01242 515 157</a></dd></dl></div>
      <div class="tile reveal"><h3 class="h-sm">Complaints and feedback</h3><p class="muted" style="font-size:15px">See our <a href="/policies/">policies, terms and conditions</a> for full details.</p><dl><dt>Email</dt><dd><a href="mailto:enquiries@childbereavementuk.org">enquiries@childbereavementuk.org</a></dd></dl></div>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="visit-title">
  <div class="wrap bento">
    <div class="tile tile--butter span-5 reveal" style="justify-content:space-between;min-height:280px">
      <div class="tile__top"><span class="tile__icon">${icon('pin')}</span></div>
      <div><h2 id="visit-title" class="h-sm">Head office</h2><address style="font-style:normal;margin-top:8px;font-size:18px">Conway House<br>31-33 Worcester Street<br>Gloucester, GL1 3AJ</address></div>
    </div>
    <div class="span-7 faq reveal">
      <h2 class="h-md" style="margin-bottom:12px">Common questions</h2>
      ${faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}
    </div>
  </div>
</section>
`,
});
