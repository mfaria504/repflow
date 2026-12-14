"use client";

import { useEffect } from "react";


export default function Home() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/agency/setup.js";
    document.body.appendChild(script);
    return () => script.remove();
  }, []);
  return (
<div id="rf">
<link rel="stylesheet" href="/agency/home.css" />
<header id="top"><div className="wrap bar"><a href="#top"><img className="logo" src="/agency/mark.svg" alt="RepFlow" /></a>
<nav id="links"><a href="#what">What we build</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQs</a></nav>
<a className="btn black" href="#assessment">Talk to Matt</a>
<button className="menu" aria-label="Toggle menu" aria-expanded="false" aria-controls="links">☰</button>
</div></header>
<main>
<section className="wrap hero"><div>
<div className="tag">For manufacturers’ rep agencies</div>
<h1>Stop rekeying<br />orders. Know<br /><em>what you’re owed.</em></h1>
<p>We build custom tools that read emailed POs, prepare orders for review and check commissions against invoices. Keep the systems your team already uses.</p>
<div className="actions"><a className="btn" href="#assessment">Show us a task</a><button className="watch"><span className="play"></span>Watch the film <small>0:36</small></button></div>
</div><img className="art" src="/agency/works.webp" width="1402" height="1122" alt="A purchase order travels from the factory to delivery and a checked invoice." /></section>
<section id="what"><div className="wrap choices">
<button data-i="0"><svg viewBox="0 0 48 48"><path d="M9 42V5h20l9 9v10M29 5v10h9M16 16h6M16 23h12M16 30h5M9 42h13"/><circle cx="34" cy="34" r="10"/><path className="accent" d="m29 34 4 4 6-8"/></svg><span>Order entry<small>Match POs to quotes</small></span></button>
<button data-i="1"><svg viewBox="0 0 48 48"><path d="M7 42V5h28v13M7 42h13M14 14h13M14 21h6M14 28h3"/><circle cx="32" cy="32" r="12"/><path className="accent" d="M36 28c-1-3-8-3-8 1 0 4 8 2 8 6 0 4-7 4-8 1m4-12v2m0 12v2"/></svg><span>Commission checks<small>Find missing or short payments</small></span></button>
<button data-i="2"><svg viewBox="0 0 48 48"><path d="M5 41h38M9 34v-9h6v9m6 0V19h6v15m6 0V13h6v21"/><path className="accent" d="m6 17 11-7 6 3L38 4"/></svg><span>Sales visibility<small>See direct orders across lines</small></span></button>
</div></section>
<section className="wrap split space" id="examples"><div><div className="tag">Try a sample</div><h2 id="sampleTitle"></h2><p id="sampleCopy"></p><div className="switch"><button data-i="0">Orders</button><button data-i="1">Commissions</button><button data-i="2">Sales</button></div></div>
<div className="sheet" id="sheet"></div></section>
<section id="field-report"><div className="wrap split space"><div><div className="tag">From the field &nbsp; / &nbsp; HVAC</div><h2>One PO can ship three times.</h2></div><div><p>At a New England HVAC rep agency, one purchase order could turn into several factory orders. The inside team needed to see what was still open without counting the same sale twice.</p><p>We built a view that groups those orders under the original PO. The team can separate active orders from closed ones and use invoices to count sales.</p></div></div></section>
<section className="wrap space" id="how"><div className="tag">How it works</div><h2>Start with one task.</h2>
<div className="steps"><article><h3>Show us the work</h3><p>Walk Matt through a task your team repeats. Start with a blank form or a redacted example. We can arrange an NDA before you share records.</p></article>
<article><h3>Test a sample</h3><p>We check how your system takes in data and agree on a small test. Your team compares the result with an order or statement it already knows.</p></article>
<article><h3>Decide together</h3><p>Review the exceptions, costs and time saved with your team. If the numbers work, we build the tool, train your staff and maintain it.</p></article></div>
<button className="brief">Print a one-page team brief</button></section>
<section id="pricing"><div className="wrap split space"><div><div className="tag">Pricing</div><h2>What’s one task costing you?</h2><p>We quote each build separately. We’ll break out the one-time build fee, ongoing support and any software costs so you can compare them with the work you do today.</p></div>
<div className="sheet"><h3>Monthly order entry cost</h3><p>Adjust the example to fit your team.</p><label>POs per day<input type="number" min="0" defaultValue="25" /></label><label>Minutes per PO<input type="number" min="0" defaultValue="6" /></label><label>Hourly cost ($)<input type="number" min="0" defaultValue="30" /></label><output id="cost"></output><small>Based on 20 workdays. Some review time remains.</small></div></div></section>
<section className="wrap split space" id="faq"><h2>Questions from rep teams</h2><div>
<details open><summary>Do we need to change systems?</summary><p>You can keep your CRM, ERP and accounting tools. Whether you use RepFabric, Oasis, Odoo or QuickBooks, we first check what your setup allows. An import file may be enough. We confirm access before promising a connection.</p></details>
<details><summary>What if the PO goes straight to the factory?</summary><p>We can start with invoices or manufacturer reports. If a report only shows customer totals, we can show those totals and flag missing detail. We can’t reconstruct SKUs the factory never sends.</p></details>
<details><summary>What if a job name or quantity changes?</summary><p>We can compare PO numbers, part numbers and amounts, then route uncertain matches to your team. You decide who approves a change before it reaches a customer or a factory.</p></details>
<details><summary>How do we check a commission?</summary><p>We agree on eligible sales, rates, splits, credits and payment timing for one line. Then we compare what’s due with the statement and list the invoices that need a second look.</p></details>
<details><summary>Who maintains the tool?</summary><p>RepFlow handles updates and troubleshooting under the support arrangement you choose. We’ll agree on documentation, access and who to contact before launch.</p></details>
</div></section>
<section id="assessment"><div className="wrap split space"><div><div className="tag">Talk to Matt</div><h2>What’s your team still doing by hand?</h2><p>Tell me which system you use and where the work piles up. I’ll suggest one thing we could test together.</p><a href="mailto:matt@repflow.com">matt@repflow.com</a></div>
<form data-live=""><label>Name<input name="name" required maxLength={200} autoComplete="name" /></label><label>Agency<input name="agency" required maxLength={200} autoComplete="organization" /></label><label>Work email<input type="email" name="email" required maxLength={320} autoComplete="email" /></label><label>What would you like to fix?<textarea name="message" rows={3} required maxLength={2000} placeholder="We key distributor POs into Oasis by hand."></textarea></label><small>Leave out confidential pricing and customer information.</small><button className="btn" type="submit">Send to Matt</button><output id="status"></output></form></div></section>
</main>
<footer className="wrap bar"><a href="#top"><img className="logo" src="/agency/mark.svg" alt="RepFlow" /></a><span>© 2026 RepFlow</span><a href="#top">Back to top</a></footer>
<dialog aria-label="RepFlow explainer"><button className="close" aria-label="Close video">×</button><video controls playsInline preload="none" src="/agency/repflow.mp4"></video></dialog>
<section className="print"><img src="/agency/mark.svg" width="150" alt="RepFlow" /><h2>One task to test with RepFlow</h2><h3 id="topic"></h3><p id="detail"></p><h3>What we’ll check</h3><p>Compare a redacted example to a known result. Confirm how data gets into our current system, which exceptions need approval and who will handle them.</p><h3>Current cost of manual order entry</h3><p id="estimate"></p><h3>Before approving a build</h3><p>Review the setup fee, monthly support, software expenses, access permissions, ownership and handoff plan. Confirm an NDA before sharing sensitive files.</p><p>Matt Faria · matt@repflow.com · repflow.com</p></section>
</div>
  );
}
