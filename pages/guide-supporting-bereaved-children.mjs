const URL = 'https://www.childbereavementuk.org/supporting-bereaved-children-and-young-people/';

const sections = [
  ['tell', 'How can I tell a child that someone has died?', `
<p>Telling a child of any age that someone has died should be done as soon as possible, ideally by someone who is closest to them. Use clear, age-appropriate language and avoid words and phrases like ‘gone’ or ‘passed away’, which can be confusing for children. Expect questions, and expect to answer the same question more than once.</p>
<p>See our guide: <a href="/explaining-to-a-child-that-someone-has-died">Explaining to a child that someone has died</a>.</p>`],
  ['grieve', 'How do children and young people grieve?', `
<p>How children and young people grieve is influenced by their age, understanding and experience. The way they react will vary greatly, as individual children absorb and process information differently.</p>
<p>Younger children cannot usually cope with strong emotions for too long and may appear to jump in and out of their grief, as if they are jumping in and out of a puddle. Watch our short animated film <a href="/puddle-jumping">Puddle Jumping</a> to find out more about how young children grieve and how adults can support them.</p>
<p>Young people may feel overwhelmed by their feelings. Our film <a href="/volcano">Volcano</a> helps children and young people cope with difficult feelings, including anger, and explains why it’s a good idea to release emotions now and then so they don’t build up.</p>`],
  ['age', 'How does age affect how they grieve?', `
<p>In children under five, when someone familiar dies, the overriding response will be a sense of loss. Even a baby might pick up on an emotionally charged atmosphere and sense that something important has changed. Babies and young children may be more demanding and need comforting more than usual.</p>
<p>Children over five gradually begin to understand that death is permanent and that the person who has died will not return. ‘Magical thinking’ at this age can mean some children believe their thoughts or actions caused the death, and they can feel guilty.</p>
<p>Adolescence is a time of great change, challenge and uncertainty. Dealing with a death on top of exams and growing up can feel overwhelming, and young people often tell us they feel misunderstood by friends and the adults around them. Let them know that difficult feelings are a natural reaction, and that it is fine if they would rather talk to another trusted adult.</p>
<figure>__IMG_AGE__<figcaption>For more, see <a href="/childrens-understanding-of-death">Children’s understanding of death at different ages</a>.</figcaption></figure>`],
  ['risks', 'What if my child is denying what happened or taking risks?', `
<p>Bereavement can be overwhelming and can bring huge changes alongside the other challenges of growing up. Young people may want to forget or deny the death, or how strongly they feel. They may feel ‘what’s the point?’ about school or social activities, and some may act impulsively or take risks. Stay close, keep talking and seek support if you are worried about their safety.</p>`],
  ['coming-back', 'What if they ask whether the person is coming back?', `
<p>Children may ask again and again, “When’s Nanny coming back?” or “Where has she gone?”, even when they have been told clearly what has happened. They may search for the ‘lost’ person, so a clear explanation of what ‘died’ means can help. Playing games where the person dies, or is still alive, is a normal way for children to make sense of it.</p>`],
  ['anxious', 'Is it normal for a child to feel anxious or insecure?', `
<p>When someone dies, a child’s sense of safety is rocked. They may cling to you or follow you everywhere, and may behave as if they are younger: very quiet or tearful, having temper flare-ups, or reluctant to do things they used to do with confidence.</p>
<p>Keep to normal routines, which help them feel safe, and tell them about plans for the days ahead: who will take them to school, when you will be home and who will look after them. Include them in simple decisions that affect them, and if the person who died was ill, answer fears about the illness with facts.</p>`],
  ['school', 'Is it normal for a child to avoid school?', `
<p>For some bereaved children, going to school can feel so emotionally overwhelming that they try to avoid it altogether. This is known as emotionally based school non-attendance (EBSNA). Bereavement can contribute, but the reasons are often more than one, so work with the school to understand what your child needs.</p>`],
  ['angry', 'Is it normal for a child to feel angry?', `
<p>Anger and other strong emotions are natural reactions to sad or shocking news. A child may feel angry at the person who died, at family, at themselves, or at the world in general.</p>
<p>Tell them it is understandable and OK to be angry, as long as they don’t hurt themselves or anyone else. Safe ways to release anger include hitting cushions, physical exercise, or messy painting. Some children like a ‘safe zone’ where they can go to calm down.</p>
<blockquote>Try not to make assumptions about how a young person might grieve. Give them the chance to express their feelings when they are ready.<footer>Child Bereavement UK bereavement specialist</footer></blockquote>`],
  ['protective', 'What if a child is feeling protective of others?', `
<p>As children realise that death is permanent, they also become aware that it happens to other people, including themselves. They may try to look after their important adults and siblings. It isn’t helpful to tell a child to be ‘brave’ or to ‘look after’ the family; let them be a child and grieve in their own way.</p>`],
  ['helps', 'What can help grieving children and young people?', `
<p>What helps will be unique to your child. Things that can help include:</p>
<ul>
  <li>Clear, honest and age-appropriate information</li>
  <li>Reassurance that they are not to blame</li>
  <li>Reassurance that a range of different feelings are OK</li>
  <li>Normal routines, and trusted adults who are clearly there for them</li>
  <li>Time to talk about what has happened, ask questions and build memories</li>
  <li>Being listened to and given time to grieve in their own way</li>
</ul>
<p>Helping a bereaved child build resilience matters. You can’t take away their sadness, but you can help them feel good about themselves and know they will be OK.</p>`],
];

export default ({ img, icon }) => {
  const body = sections.map(([id, h, html]) => `<h2 id="${id}">${h}</h2>${html.replace('__IMG_AGE__', img('young-person-thinking', 'A teenager sitting quietly, deep in thought', { sizes: '(max-width: 900px) 100vw, 720px' }))}`).join('\n');
  return {
    path: '/supporting-bereaved-children-and-young-people/',
    current: '/support/',
    title: 'Supporting bereaved children and young people | Child Bereavement UK',
    desc: 'Children grieve as deeply as adults but show it differently. How to tell a child someone has died, how grief changes with age, and what helps.',
    image: 'child-drawing',
    jsonld: [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.childbereavementuk.org/' },
        { '@type': 'ListItem', position: 2, name: 'Get support', item: 'https://www.childbereavementuk.org/support/' },
        { '@type': 'ListItem', position: 3, name: 'Supporting bereaved children and young people', item: URL },
      ] },
      { '@type': 'Article', headline: 'Supporting bereaved children and young people', mainEntityOfPage: URL,
        image: 'https://www.childbereavementuk.org/img/child-drawing-1600.webp',
        dateModified: '2026-07-30', author: { '@type': 'Organization', name: 'Child Bereavement UK' },
        publisher: { '@id': 'https://www.childbereavementuk.org/#org' } },
    ],
    body: `
<div class="wrap page-head" style="padding-bottom:0">
  <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li><a href="/support/">Get support</a></li><li aria-current="page">Supporting bereaved children</li></ol></nav>
</div>
<section class="wrap page-hero" aria-labelledby="guide-title">
  <div class="page-hero__text">
    <span class="eyebrow">Guide · For parents and carers</span>
    <h1 id="guide-title" class="h-xl">Supporting bereaved children and young people</h1>
    <p class="lede">Children and young people grieve just as deeply as adults, but they can show it in different ways. They learn how to grieve by watching the adults around them, and rely on those adults to support them.</p>
    <div class="meta"><span>${icon('clock')} 8 min read</span><span>Updated 30 July 2026</span><span>Reviewed by our bereavement specialists</span></div>
  </div>
  <div class="page-hero__img">${img('child-drawing', 'A child drawing a picture at a table', { eager: true, sizes: '(max-width: 860px) 100vw, 48vw' })}</div>
</section>

<section class="section">
  <div class="wrap article">
    <aside class="toc" aria-label="On this page">
      <span class="eyebrow">On this page</span>
      <ol>${sections.map(([id, h]) => `<li><a href="#${id}">${h}</a></li>`).join('')}</ol>
      <div class="callout" style="margin-top:16px"><strong>Need to talk it through?</strong><span style="font-size:15px">Our specialists are here Monday to Friday, 8am–8pm.</span><a class="btn btn--ink" href="tel:+448000288840">${icon('phone')} 0800 02 888 40</a></div>
    </aside>
    <article class="prose">
      <p>How a child or young person responds to a death will be influenced by their age and understanding, the relationship they had with the person who died, and how the person died.</p>
      <p>A range of reactions and emotions are common, and are likely to settle over time with reassurance, with acknowledging what has happened and how they feel, with clear and age-appropriate information, and with normal routines.</p>
      ${body}
      <div class="callout"><h2 class="h-sm" style="margin:0">You don’t have to work this out alone</h2><p style="margin:0">Call, text, WhatsApp, email or chat with a bereavement specialist. It’s free, and there’s no wait.</p><div class="hero__ctas"><a class="btn btn--ink" href="tel:+448000288840">${icon('phone')} 0800 02 888 40</a><a class="btn btn--line" href="/contact-us/">All ways to reach us</a></div></div>
      <div class="share" aria-label="Share this guide"><a class="btn btn--line" href="mailto:?subject=Supporting%20bereaved%20children&body=${encodeURIComponent(URL)}">${icon('mail')} Email</a><a class="btn btn--line" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(URL)}">Facebook</a></div>
    </article>
  </div>
</section>

<section class="section--tight" aria-labelledby="next-title">
  <div class="wrap">
    <div class="head reveal"><div><span class="eyebrow">Keep reading</span><h2 id="next-title" class="h-lg">Related guides</h2></div></div>
    <div class="bento">
      <a class="tile span-4 reveal" href="/childrens-understanding-of-death"><div class="tile__media">${img('child-thinking', 'A young girl resting her chin on her arms', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Guide</span><h3 class="h-sm">Children’s understanding of death at different ages</h3></a>
      <a class="tile span-4 reveal" href="/explaining-to-a-child-that-someone-has-died"><div class="tile__media">${img('parent-and-child', 'A parent and young child sitting together', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Guide</span><h3 class="h-sm">Explaining to a child that someone has died</h3></a>
      <a class="tile span-4 reveal" href="/when-a-grandparent-dies"><div class="tile__media">${img('hands-support', 'Two people holding hands in support', { sizes: '(max-width: 1000px) 100vw, 33vw' })}</div><span class="tag">Guide</span><h3 class="h-sm">When a grandparent dies</h3></a>
    </div>
  </div>
</section>
`,
  };
};
