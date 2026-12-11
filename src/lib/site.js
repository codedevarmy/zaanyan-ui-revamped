const ROOT = 'https://zaanyantravels.com/wp-content/uploads/2026/';
const IMG = {
  logo: '/images/zaanyan-logo.png',
  hero: ROOT + '08/masa-hu-wUlHYUMcz7U-unsplash-scaled.jpg',
  egypt: ROOT + '09/noha-badawi-zRv06yXd-wY-unsplash-scaled.jpg',
  dubai: ROOT + '03/BUGGY.jpg',
  vietnam: ROOT + '07/chu-chu-fFghADH20qk-unsplash-scaled.jpg',
  singapore: ROOT + '09/kristijan-arsov-gKOs8E4BubE-unsplash-scaled.jpg',
  malaysia: ROOT + '09/izuddin-helmi-adnan-1e71PSox7m8-unsplash.jpg',
  azerbaijan: ROOT + '09/orkhan-farmanli-l_VCR_9aZvg-unsplash-scaled.jpg',
  thailand: ROOT + '07/sumit-chinchane-jWKk-0ZBUyg-unsplash-scaled.jpg',
  indonesia:
    ROOT + '07/sebastian-pena-lambarri-U_i6h9Y50wQ-unsplash-scaled.jpg',
  australia: ROOT + '09/stas-kulesh-K7SpoL5UOdM-unsplash-scaled.jpg',
  almaty: ROOT + '09/polina-skaia-ToJNyWpDn9I-unsplash-scaled.jpg',
  georgia: ROOT + '07/diane-picchiottino-bWelJNFkGnw-unsplash-scaled.jpg',
  maldives: ROOT + '07/mike-swigunski-k9Zeq6EH_bk-unsplash-scaled.jpg',
  services: ROOT + '07/international_holidays-scaled.jpg',
  custom: ROOT + '07/customized_tours-scaled.jpg',
  luxury: ROOT + '07/luxury_tours-scaled.jpg',
  partners: ROOT + '07/oxana-v-qoAIlAmLJBU-unsplash-scaled.jpg',
  plane:
    'https://images.unsplash.com/photo-1603309040631-772df9922ef0?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  uzbek:
    'https://zaanyantravels.com/wp-content/uploads/2026/10/dmitriy-efimov-IyeWrvpt7sQ-unsplash-1024x512.jpg',
};
const destinations = [
  [
    'Egypt',
    '5,000 years in the making, ready for you.',
    IMG.egypt,
    'Ancient wonders',
  ],
  [
    'Dubai',
    'Desert dunes, gold souks and record-breaking skylines.',
    IMG.dubai,
    'City & desert',
  ],
  [
    'Vietnam',
    'Emerald bays, lantern-lit old towns and Mekong mornings.',
    IMG.vietnam,
    'Culture & coast',
  ],
  [
    'Singapore',
    'A garden city of light, flavour and effortless days.',
    IMG.singapore,
    'City break',
  ],
  [
    'Malaysia',
    'Rainforest, island coastline and a futuristic skyline.',
    IMG.malaysia,
    'Island escape',
  ],
  [
    'Azerbaijan',
    'Ancient fire temples meet the glass curves of Baku.',
    IMG.azerbaijan,
    'Newly added',
  ],
  [
    'Thailand',
    'Island beaches by day, street-food markets by night.',
    IMG.thailand,
    'Island life',
  ],
  [
    'Indonesia',
    'Volcano sunrises, rice terraces and temple mornings.',
    IMG.indonesia,
    'Slow travel',
  ],
  [
    'Australia',
    'Reef, coastline and the long open road.',
    IMG.australia,
    'Outdoors',
  ],
  [
    'Almaty',
    'Alpine lakes and wide streets beneath the Tien Shan.',
    IMG.almaty,
    'Newly added',
  ],
  [
    'Georgia',
    'Caucasus peaks, cave towns and Tbilisi’s old quarter.',
    IMG.georgia,
    'Mountain culture',
  ],
  [
    'Maldives',
    'Quiet atolls, house reefs and water you can see through.',
    IMG.maldives,
    'Barefoot luxury',
  ],
  [
    'Uzbekistan',
    'Mountain air and open skies beyond Tashkent.',
    IMG.uzbek,
    'Mountain escape',
  ],
];

const tourPackages = [
  {
    title: 'Amirsoy, Chimgan & Charvak',
    destination: 'Uzbekistan',
    style: 'Nature & outdoors',
    days: 5,
    image: IMG.uzbek,
    summary:
      'Mountain resort views, outdoor activities and a day beside the reservoir.',
    path: '/tours/tashkent-amirsoy-chimgan-charvak',
  },
  {
    title: 'Cairo & the Nile',
    destination: 'Egypt',
    style: 'Culture & history',
    days: 7,
    image: IMG.egypt,
    summary:
      'A first look at ancient landmarks, Cairo streets and a slower stretch along the Nile.',
  },
  {
    title: 'Dubai: City & Desert',
    destination: 'Dubai',
    style: 'City & desert',
    days: 5,
    image: IMG.dubai,
    summary:
      'Pair skyline days with time in the desert and space to set your own pace.',
  },
  {
    title: 'Vietnam: Hanoi to the Bay',
    destination: 'Vietnam',
    style: 'Culture & coast',
    days: 8,
    image: IMG.vietnam,
    summary:
      'Old-quarter wandering, local flavours and time around the limestone coast.',
  },
  {
    title: 'Tbilisi & the Caucasus',
    destination: 'Georgia',
    style: 'Mountain & culture',
    days: 7,
    image: IMG.georgia,
    summary:
      'City lanes, regional food and an unhurried route towards the mountains.',
  },
  {
    title: 'Almaty & the Tien Shan',
    destination: 'Almaty',
    style: 'Nature & outdoors',
    days: 5,
    image: IMG.almaty,
    summary:
      'A city base with room for mountain scenery and fresh-air day trips.',
  },
  {
    title: 'Maldives: Island Time',
    destination: 'Maldives',
    style: 'Island escape',
    days: 5,
    image: IMG.maldives,
    summary:
      'A restful island stay with time for the reef, the water and doing very little.',
  },
  {
    title: 'Thailand: Old Town to Shore',
    destination: 'Thailand',
    style: 'Culture & coast',
    days: 8,
    image: IMG.thailand,
    summary:
      'Blend market mornings, cultural stops and a few slower days by the sea.',
  },
  {
    title: 'Australia: Coast & Country',
    destination: 'Australia',
    style: 'Road trip',
    days: 12,
    image: IMG.australia,
    summary:
      'A flexible longer route that leaves room for coastline, open roads and local stops.',
  },
  {
    title: 'Singapore: A City Break',
    destination: 'Singapore',
    style: 'City break',
    days: 4,
    image: IMG.singapore,
    summary:
      'A compact city stay with neighbourhood food, gardens and easy-going days.',
  },
];

const days = [
  [
    'Arrival in Tashkent',
    'Transfer to your pre-booked hotel and check in. The rest of the day is yours to settle in.',
    ['Airport meet & greet', 'Private hotel transfer', 'Free time'],
  ],
  [
    'A day at Amirsoy',
    'Take in the mountain scenery at Amirsoy resort, with time for a walk and a cable-car ride.',
    ['Visit Amirsoy', 'Walk / hiking', 'Cable car ride', 'Resort activities'],
  ],
  [
    'Full-day Chimgan tour',
    'Explore Chimgan at your own pace. Choose from a range of outdoor activities in the mountain area.',
    [
      'Walk / hiking',
      'Horse riding',
      'Quad bike ride',
      'Horse-drawn carriage',
      'Mountain bike',
    ],
  ],
  [
    'Charvak Reservoir',
    'Enjoy a relaxed day by the water, with time for sightseeing and optional activities.',
    ['Boat cruise', 'Sightseeing', 'Walk / swimming', 'Jet skiing'],
  ],
  [
    'Departure',
    'Have breakfast at the hotel, then transfer to the airport for your onward flight.',
    ['Breakfast', 'Airport transfer'],
  ],
];
function route() {
  return location.pathname.replace(/\/$/, '') || '/';
}
function navigate(path) {
  history.pushState({}, '', path);
  window.scrollTo(0, 0);
  render();
}
function link(path, text, cls = '') {
  return `<a class="${cls}" href="${path}" data-link>${text}</a>`;
}
function header() {
  return `<div class="topline"><div class="container topline-inner"><span>Thoughtful journeys. Personal service.</span><div class="topline-right"><a href="tel:+918886604660">+91 88866 04660</a><a href="mailto:info@zaanyantravels.com">Speak to a travel planner ↗</a></div></div></div><header class="site-header"><div class="container nav"><a class="brand" href="/" data-link aria-label="Zaanyan Travels home"><img src="${IMG.logo}" alt="Zaanyan Travels" /></a><nav class="navlinks" id="navlinks"><a href="/" data-link>Home</a><a href="/destinations" data-link>Destinations</a><a href="/tours" data-link>Tours</a><a href="/contact" data-link>Contact</a><span class="partner-menu-mount" id="partner-menu-mount"><a href="/b2b-partner" data-link>Partner access</a></span></nav><div class="nav-actions"><a class="btn btn-outline" href="tel:+918886604660">Talk to us</a><a class="btn btn-primary" href="/#plan" data-scroll>Plan my trip <span>↗</span></a><button class="menu-button" id="menuButton" aria-label="Open navigation" aria-expanded="false">☰</button></div></div></header>`;
}
function footer() {
  return `<section class="cta-strip"><div class="container cta-strip-inner"><div><span class="section-kicker">Your next trip starts with a conversation</span><h2>Where would you like to go?</h2><p>Tell us what you have in mind. We’ll shape the journey around you.</p></div><a class="btn btn-primary" href="mailto:info@zaanyantravels.com?subject=Plan%20my%20trip">Plan my trip ↗</a></div></section><footer class="site-footer"><div class="container"><div class="footer-grid"><div class="footer-brand"><img src="${IMG.logo}" alt="Zaanyan Travels"/><p>Handcrafted international holidays, planned by one team from the first call to the flight home.</p><a href="tel:+918886604660">+91 88866 04660</a></div><div class="footer-col"><h4>Explore</h4>${link('/destinations', 'Destinations')}${link('/destinations/uzbekistan', 'Uzbekistan tours')}${link('/tours/tashkent-amirsoy-chimgan-charvak', 'Amirsoy & Charvak tour')}</div><div class="footer-col"><h4>Zaanyan</h4><a href="/#services" data-scroll>What we do</a><a href="/#partner" data-scroll>Agent partnership</a><a href="/contact" data-link>Contact us</a></div><div class="footer-col"><h4>Talk to us</h4><a href="mailto:info@zaanyantravels.com">info@zaanyantravels.com</a><a href="tel:+918886604660">+91 88866 04660</a><span style="font-size:11px;color:#aabbb0">India · International travel specialists</span></div></div><div class="footer-bottom"><span>© 2026 Zaanyan Travels. A unit of Zaanyan Services LLP.</span><span>Made for journeys worth remembering.</span></div></div></footer>`;
}
function destCard(d, i) {
  const slug = d[0].toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `<a class="dest-card ${i === 0 ? 'tall' : ''} ${i === 5 ? 'wide' : ''}" href="/destinations/${slug}" data-link><img loading="lazy" src="${d[2]}" alt="${d[0]} travel"/><div class="dest-card-copy"><span class="label">${d[3]}</span><h3>${d[0]}</h3><p>${d[1]}</p></div><span class="arrow">↗</span></a>`;
}
function home() {
  return `<main id="main"><section class="hero"><img class="hero-bg" src="${IMG.hero}" alt="A distant travel horizon"/><div class="hero-content"><span class="eyebrow">Curated international journeys</span><h1>Start dreaming<br/>here.</h1><p class="hero-copy">Handcrafted holidays across 21 destinations, planned by one team from your first call to the flight home.</p><div class="hero-ctas"><a class="btn btn-gold" href="/destinations" data-link>Explore destinations <span>↗</span></a><a class="btn btn-white" href="/#plan" data-scroll>Plan my trip</a></div><div class="hero-note"><div class="stat"><strong>21</strong><span>destinations</span></div><div class="stat"><strong>24h</strong><span>quotation turnaround</span></div><div><strong>1</strong><span>team, start to finish</span></div></div></div><div class="floating-tag"><b>Travel, thought through.</b>Made around your kind of trip.</div></section><div class="intro-band"><div class="container intro-band-inner"><p>Good trips feel personal. We make the planning feel that way, too.</p><div class="intro-points"><span>Clear pricing</span><span>Direct local partners</span><span>A real person to call</span></div></div></div><section class="section" id="destinations"><div class="container"><div class="section-head"><div><span class="eyebrow">Find your somewhere</span><h2>Where to next?</h2></div><p>From first-time favourites to far-flung corners, every journey starts with the place you can’t stop thinking about.</p></div><div class="dest-grid">${destinations.slice(0, 6).map(destCard).join('')}</div><div style="text-align:center;margin-top:32px">${link('/destinations', 'See all destinations ↗', 'btn btn-outline')}</div></div></section><section class="section services" id="services"><div class="container"><div class="section-head"><div><span class="eyebrow">One team, all the details</span><h2>Travel handled,<br/>end to end.</h2></div><p>From finding the right itinerary to sorting the small details, our travel team stays close to the whole journey.</p></div><div class="service-grid"><div class="service"><div class="service-icon">◌</div><h3>International holidays</h3><p>Handcrafted trips across a growing list of destinations.</p></div><div class="service"><div class="service-icon">⌁</div><h3>Customised tours</h3><p>Itineraries shaped around your dates, pace and budget.</p></div><div class="service"><div class="service-icon">✧</div><h3>Premium & luxury</h3><p>Elevated stays, private guiding and considered touches.</p></div><div class="service"><div class="service-icon">↗</div><h3>Agent partnership</h3><p>Join our B2B network and access partner net rates.</p></div></div></div></section><section class="section"><div class="container split-story"><div class="story-image"><img src="${IMG.custom}" alt="A traveller looking out across a destination" loading="lazy"/></div><div class="story-copy"><span class="eyebrow">A better way to travel</span><h2>Thoughtful from the first call.</h2><p>We believe the best journeys are shaped around the people taking them. So we start by listening, then build a trip that makes sense for you.</p><div class="reason-list"><div class="reason"><span class="num">01</span><div><h3>Curated, not catalogued</h3><p>Built around your interests, pace and budget.</p></div></div><div class="reason"><span class="num">02</span><div><h3>Local knowledge, direct connections</h3><p>Ground partners who know their destinations well.</p></div></div><div class="reason"><span class="num">03</span><div><h3>Pricing you can read</h3><p>Inclusions and exclusions made clear, up front.</p></div></div><div class="reason"><span class="num">04</span><div><h3>A person to reach</h3><p>One point of contact before, during and after the trip.</p></div></div></div><a class="btn btn-primary" href="/#plan" data-scroll>Tell us what you’re dreaming of ↗</a></div></div></section><section class="section" style="padding-top:32px"><div class="container"><div class="section-head"><div><span class="eyebrow">Travel your way</span><h2>Made for the moments<br/>you’ll remember.</h2></div><p>Tell us what matters to you. We’ll find a way to make room for it in the itinerary.</p></div><div class="experience-grid"><a class="experience" href="/destinations" data-link><img src="${IMG.luxury}" alt="A considered luxury escape" loading="lazy"/><div class="experience-copy"><span class="section-kicker" style="color:#f0d584">Slow down</span><h3>Luxury escapes</h3><p>Five-star stays and thoughtful little extras.</p></div></a><a class="experience" href="/destinations" data-link><img src="${IMG.almaty}" alt="Family mountain holiday" loading="lazy"/><div class="experience-copy"><span class="section-kicker" style="color:#f0d584">Go together</span><h3>Family holidays</h3><p>Well-paced trips with room for everyone.</p></div></a><a class="experience" href="/destinations/uzbekistan" data-link><img src="${IMG.azerbaijan}" alt="A trip for two" loading="lazy"/><div class="experience-copy"><span class="section-kicker" style="color:#f0d584">Just the two of you</span><h3>Honeymoons</h3><p>Private getaways for your new beginning.</p></div></a></div></div></section><section class="section partner" id="partner"><div class="container partner-inner"><div><span class="eyebrow">For travel agents & operators</span><h2>Your brand up front.<br/>Our team behind it.</h2><p>Sell our inventory under your own brand on partner net rates, with quotations turned around inside a day.</p><div class="partner-perks"><span class="perk">Partner net rates</span><span class="perk">Dedicated support</span><span class="perk">Marketing collateral</span><span class="perk">Simple annual registration</span></div><a class="btn btn-gold" href="mailto:info@zaanyantravels.com?subject=Agent%20partnership">Become a partner ↗</a></div><img class="partner-photo" src="${IMG.partners}" alt="Travel partners collaborating" loading="lazy"/></div></section><section class="section" id="plan" style="padding-bottom:82px"><div class="container split-story"><div class="story-copy"><span class="eyebrow">Let’s plan something good</span><h2>Tell us where your mind keeps wandering.</h2><p>Share your destination, travel dates and the kind of trip you have in mind. A travel planner will get back to you with next steps.</p><form class="inquiry-form" id="homeInquiry"><div class="field"><label for="homeName">Your name</label><input id="homeName" name="name" placeholder="How should we address you?" required/></div><div class="field"><label for="homeEmail">Email address</label><input id="homeEmail" name="email" type="email" placeholder="you@example.com" required/></div><div class="field"><label for="homeDestination">Where are you dreaming of?</label><select id="homeDestination" name="destination"><option>Choose a destination</option>${destinations.map((d) => `<option>${d[0]}</option>`).join('')}<option>Somewhere else</option></select></div><button class="btn btn-primary" type="submit">Start a conversation ↗</button><div class="notice" id="homeNotice" role="status">Thanks — your email app will open with your enquiry ready to send.</div></form></div><div class="story-image"><img src="${IMG.plane}" alt="A view from an aircraft window" loading="lazy"/></div></div></section></main>`;
}
function destinationsPage() {
  return `<main id="main"><section class="page-hero"><img src="${IMG.vietnam}" alt="A journey through Vietnam"/><div class="page-hero-content"><div class="crumbs">${link('/', 'Home')} / Destinations</div><span class="eyebrow" style="color:#f1d784">A world of possibilities</span><h1>Find your somewhere.</h1><p>Explore the places we know well and the journeys we love putting together.</p></div></section><section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">21 destinations to explore</span><h2>Pick a place to begin.</h2></div><p>Choose a destination and we’ll help you make the most of it. Every itinerary can be shaped to fit your trip.</p></div><div class="dest-grid">${destinations.map(destCard).join('')}</div></div></section></main>`;
}

function contactPage() {
  return `<main id="main" class="contact-page"><section class="contact-hero"><div class="container contact-hero-inner"><div class="contact-copy"><div class="contact-crumbs"><a href="/" data-link>Home</a> / Contact</div><span class="eyebrow">A real person, at the other end</span><h1>We’re here to help you get there.</h1><p class="contact-lede">Start with a place, a question, or a half-formed idea. Tell us what you’re thinking, and our travel team can help with your next step.</p><a class="contact-direct-email" href="mailto:info@zaanyantravels.com"><span aria-hidden="true">@</span><span><span class="contact-label">Email our travel team</span><strong>info@zaanyantravels.com</strong></span></a></div><aside class="contact-quick-card"><span class="section-kicker">Prefer a direct line?</span><h2>Choose how to reach us.</h2><a class="contact-contact-link" href="tel:+918886604660"><span class="contact-contact-marker" aria-hidden="true">TEL</span><span><strong>Call Zaanyan Travels</strong><small>+91 88866 04660</small></span></a><a class="contact-contact-link" href="https://wa.me/918886604660"><span class="contact-contact-marker" aria-hidden="true">WA</span><span><strong>Message on WhatsApp</strong><small>Start a conversation about your trip</small></span></a></aside></div></section><section class="contact-form-section"><div class="container"><div class="contact-form-heading"><span class="eyebrow">Tell us a little about it</span><h2>What are you planning?</h2><p>Share what you know so far. We’ll use your note to understand what you’re looking for.</p></div><div class="contact-form-layout"><form class="contact-form" id="contactInquiry"><div class="contact-fields"><div class="contact-field"><label for="contactName">Your name <span aria-hidden="true">*</span></label><input id="contactName" name="name" autocomplete="name" required /></div><div class="contact-field"><label for="contactEmail">Email address <span aria-hidden="true">*</span></label><input id="contactEmail" name="email" type="email" autocomplete="email" required /></div><div class="contact-field"><label for="contactPhone">Phone / WhatsApp</label><input id="contactPhone" name="phone" type="tel" autocomplete="tel" placeholder="Include country code" /></div><div class="contact-field"><label for="contactDestination">Destination</label><input id="contactDestination" name="destination" placeholder="Where would you like to go?" /></div><div class="contact-field contact-field-wide"><label for="contactMessage">Your message <span aria-hidden="true">*</span></label><textarea id="contactMessage" name="message" rows="5" required placeholder="Tell us about your dates, travellers, or the kind of trip you have in mind."></textarea></div></div><button class="btn btn-primary contact-submit" type="submit">Prepare my enquiry <span aria-hidden="true">↗</span></button><p class="contact-form-note">Your email app will open with your message ready. Review it and press Send there; this page does not submit or store your enquiry.</p><div class="notice" id="contactNotice" role="status" aria-live="polite">Your email app will open with your enquiry ready. Review the message and send it from your email app.</div></form><aside class="contact-assumption-card"><span class="section-kicker">A useful first note</span><h3>Start wherever you are.</h3><p>You don’t need every detail settled. A destination, a rough date, or a question is enough to begin.</p><a href="mailto:info@zaanyantravels.com">info@zaanyantravels.com ↗</a></aside></div></div></section></main>`;
}
function loginPage() {
  return `<main id="main" class="partner-page login-draft"><div class="draft-banner">Partner portal · visual draft · sign-in is not connected</div><section class="login-layout container"><div class="login-story"><div class="contact-crumbs"><a href="/" data-link>Home</a> / Partner access / Agent login</div><span class="eyebrow">B2B agent portal</span><h1>Your journeys.<br/>Your brand.</h1><p class="login-lede">A dedicated space for Zaanyan travel partners. Sign-in is shown as a design draft while an authentication service is selected.</p><div class="login-benefits"><div><span>01</span><strong>Partner net rates</strong><small>Plan with partner-focused pricing.</small></div><div><span>02</span><strong>Dedicated support</strong><small>Reach the team behind your itinerary.</small></div><div><span>03</span><strong>Marketing collateral</strong><small>Present journeys under your own brand.</small></div></div><a class="login-help-link" href="https://wa.me/918886604660">Need help? Message the travel team ↗</a></div><section class="login-card"><span class="draft-label">Sign-in panel · placeholder</span><h2>Welcome back, partner.</h2><p>Use the email or username registered with Zaanyan.</p><form class="draft-form" aria-label="Agent sign-in draft"><label for="agentEmail">Email or username</label><input id="agentEmail" type="text" autocomplete="username" placeholder="you@agency.com" disabled/><label for="agentPassword">Password</label><input id="agentPassword" type="password" autocomplete="current-password" placeholder="Password" disabled/><div class="login-form-meta"><label class="remember-option"><input type="checkbox" disabled/> Keep me signed in</label><a href="mailto:info@zaanyantravels.com?subject=Agent%20account%20support">Forgot password?</a></div><button class="btn btn-primary" type="button" disabled>Sign in · unavailable in draft</button><p class="draft-note">Authentication is not connected. No credentials are accepted, stored or sent from this draft.</p><div class="login-signup">Not a partner yet? <a href="/b2b-partner" data-link>Explore the partner programme ↗</a></div></form></section></section></main>`;
}
function partnerPage() {
  return `<main id="main" class="partner-page b2b-draft"><div class="draft-banner">Partner programme · visual draft · enquiry form is not connected</div><section class="partner-hero"><div class="container partner-hero-inner"><div class="partner-copy"><div class="contact-crumbs"><a href="/" data-link>Home</a> / Partner access / Become a partner</div><span class="eyebrow">For travel agencies & tour operators</span><h1>Good journeys.<br/>A stronger partnership.</h1><p>Bring your clients a considered range of international trips, backed by a team that can help you shape the details.</p><a class="btn btn-gold" href="#partner-enquiry">Explore a partnership <span aria-hidden="true">↘</span></a></div><aside class="membership-card"><span class="section-kicker">Partner membership</span><p class="membership-price">₹5,000 <span>/ year</span></p><div class="membership-offer">13-month offer</div><p>Membership and offer shown as confirmed for this draft. Payment instructions and legal terms are intentionally not displayed.</p></aside></div></section><section class="partner-benefits-section"><div class="container"><div class="partner-section-heading"><span class="eyebrow">A practical B2B network</span><h2>Support for the work behind every trip.</h2><p>Designed for agencies and travel professionals who want a reliable ground team and a considered range of travel ideas.</p></div><div class="partner-benefits"><article><span>01</span><h3>Partner-focused pricing</h3><p>Build an itinerary around the trip and client in front of you.</p></article><article><span>02</span><h3>Destination range</h3><p>Explore international journeys across Zaanyan’s destination catalogue.</p></article><article><span>03</span><h3>Quotation support</h3><p>Get help shaping route details and a clear enquiry for your client.</p></article><article><span>04</span><h3>Ready-to-use ideas</h3><p>Start with sample journey plans, then tailor them to the request.</p></article></div></div></section><section class="partner-application-section" id="partner-enquiry"><div class="container partner-application-layout"><div><span class="eyebrow">Start a conversation</span><h2>Tell us about your agency.</h2><p>Share the essentials and the team can follow up about the programme. This draft shows the form layout only; applications are not yet submitted.</p><a href="mailto:info@zaanyantravels.com">Questions? Email info@zaanyantravels.com ↗</a></div><form class="partner-form-draft" aria-label="Partner enquiry form draft"><span class="draft-label">Application form · placeholder</span><div class="partner-form-grid"><label>Agency name<input disabled placeholder="Your agency" /></label><label>Contact person<input disabled placeholder="Your name" /></label><label>Work email<input disabled placeholder="you@agency.com" /></label><label>Phone / WhatsApp<input disabled placeholder="Include country code" /></label><label class="partner-field-wide">City / country<input disabled placeholder="Where is your agency based?" /></label><label class="partner-field-wide">Tell us about your agency<textarea rows="3" disabled placeholder="Your clients, destinations, or questions"></textarea></label></div><button class="btn btn-primary" type="button" disabled>Application form · not connected</button><p class="draft-note">No application or payment is submitted from this visual draft. Bank / UPI details and activation promises are omitted.</p></form></div></section><section class="partner-login-callout"><div class="container"><p>Already part of the network?</p><a href="/login" data-link>Go to agent login ↗</a></div></section></main>`;
}

function tourCard(t) {
  const slug = t.destination.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const href = t.path || `/destinations/${slug}`;
  return `<article class="package-card tour-package" data-tour-card data-destination="${t.destination}" data-style="${t.style}" data-days="${t.days}"><img loading="lazy" src="${t.image}" alt="${t.destination} journey"/><div class="package-card-body"><div class="card-meta"><span>${t.destination}</span><span>${t.days} days · ${t.style}</span></div><h3>${t.title}</h3><p>${t.summary}</p><div class="card-footer"><span class="section-kicker">Tailored quote</span>${link(href, t.path ? 'View itinerary ↗' : 'Explore destination ↗', 'btn btn-outline')}</div></div></article>`;
}
function tourDirectory() {
  const places = [...new Set(tourPackages.map((t) => t.destination))];
  const styles = [...new Set(tourPackages.map((t) => t.style))];
  return `<main id="main"><section class="page-hero"><img src="${IMG.hero}" alt="A travel horizon"/><div class="page-hero-content"><div class="crumbs">${link('/', 'Home')} / Tours</div><span class="eyebrow" style="color:#f1d784">A few ideas to get you started</span><h1>Find a trip that feels like yours.</h1><p>Browse destination-led journey ideas, then filter by where you want to go, the way you like to travel and the time you have.</p></div></section><section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Made to be tailored</span><h2>Tour ideas, made personal.</h2></div><p>These are starting points for a conversation. We’ll confirm the route, inclusions, price and availability in your quote.</p></div><div class="tour-filter-panel"><label class="field"><span>Destination</span><select id="tourDestinationFilter"><option value="all">All destinations</option>${places.map((x) => `<option value="${x}">${x}</option>`).join('')}</select></label><label class="field"><span>Travel style</span><select id="tourStyleFilter"><option value="all">All styles</option>${styles.map((x) => `<option value="${x}">${x}</option>`).join('')}</select></label><label class="field"><span>Trip length</span><select id="tourDurationFilter"><option value="all">Any duration</option><option value="short">Up to 5 days</option><option value="week">6–8 days</option><option value="long">9+ days</option></select></label><button type="button" class="btn btn-outline" id="resetTourFilters">Reset filters</button></div><p id="tourCount" class="tour-count" aria-live="polite">Showing ${tourPackages.length} trip ideas</p><div class="destination-cards tour-catalog-grid" id="tourGrid">${tourPackages.map(tourCard).join('')}</div><div class="tour-empty" id="tourEmpty" hidden><h3>No trips match those filters.</h3><p>Try another destination or clear the filters to see all trip ideas.</p></div></div></section></main>`;
}

function destinationPage(slug) {
  const d = destinations.find(
    (item) => item[0].toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug,
  );
  if (!d) return destinationsPage();
  if (d[0] === 'Uzbekistan') return uzbekistanPage();
  return `<main id="main"><section class="page-hero"><img src="${d[2]}" alt="${d[0]}"/><div class="page-hero-content"><div class="crumbs">${link('/', 'Home')} / ${link('/destinations', 'Destinations')} / ${d[0]}</div><span class="eyebrow" style="color:#f1d784">${d[3]}</span><h1>${d[0]}, on your terms.</h1><p>${d[1]} Tell us what draws you here and we’ll help shape the trip around it.</p></div></section><section class="section"><div class="container split-story"><div class="story-image"><img src="${d[2]}" alt="Discover ${d[0]}"/></div><div class="story-copy"><span class="eyebrow">A journey made personal</span><h2>Make room for what you came to see.</h2><p>${d[1]} We’ll help you plan the pace, the places and the details around the kind of holiday you want.</p><div class="reason-list"><div class="reason"><span class="num">01</span><div><h3>Start with your travel dates</h3><p>We’ll shape a suggested itinerary around the time you have.</p></div></div><div class="reason"><span class="num">02</span><div><h3>Choose your kind of stay</h3><p>Tell us what matters to you, from location to comfort level.</p></div></div><div class="reason"><span class="num">03</span><div><h3>Get a clear, personal quote</h3><p>We’ll outline the trip details and inclusions for your review.</p></div></div></div><a class="btn btn-primary" href="mailto:info@zaanyantravels.com?subject=${encodeURIComponent('Plan a trip to ' + d[0])}">Ask about ${d[0]} ↗</a></div></div></section><section class="section" style="padding-top:0"><div class="container"><div class="section-head"><div><span class="eyebrow">Keep exploring</span><h2>Another place might call.</h2></div><p>Browse more destinations, or speak with a travel planner about a custom journey.</p></div><div class="dest-grid">${destinations
    .filter((item) => item[0] !== d[0])
    .slice(0, 4)
    .map(destCard)
    .join(
      '',
    )}</div><div style="margin-top:28px">${link('/destinations', 'All destinations ↗', 'btn btn-outline')}</div></div></section></main>`;
}
function uzbekistanPage() {
  return `<main id="main"><section class="page-hero"><img src="${IMG.uzbek}" alt="The mountain landscape near Tashkent"/><div class="page-hero-content"><div class="crumbs">${link('/', 'Home')} / ${link('/destinations', 'Destinations')} / Uzbekistan</div><span class="eyebrow" style="color:#f1d784">Mountains, lake air & open skies</span><h1>Uzbekistan, beyond the city.</h1><p>Make Tashkent your starting point, then head for the alpine scenery of Amirsoy, Chimgan and Charvak.</p></div></section><section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">A mountain escape from Tashkent</span><h2>See a different side of Uzbekistan.</h2></div><p>Take four nights to slow down and explore the landscapes around the capital, with a private driver and flexible time outdoors.</p></div><div class="destination-cards"><article class="package-card"><img src="${IMG.uzbek}" alt="Amirsoy resort and mountain scenery"/><div class="package-card-body"><div class="card-meta"><span>4 nights / 5 days</span><span>Nature & mountains</span></div><h3>Amirsoy, Chimgan & Charvak</h3><p>Mountain resort views, open-air activities and an easy day by the reservoir.</p><div class="card-footer"><span class="section-kicker">From Tashkent</span>${link('/tours/tashkent-amirsoy-chimgan-charvak', 'View itinerary ↗', 'btn btn-primary')}</div></div></article><article class="package-card"><img src="${IMG.hero}" alt="A wide mountain horizon"/><div class="package-card-body"><div class="card-meta"><span>Tailor made</span><span>City & country</span></div><h3>Tashkent and beyond</h3><p>Pair a few days in the city with the mountain landscapes outside it.</p><div class="card-footer"><span class="section-kicker">Your dates, your pace</span><a class="btn btn-outline" href="/#plan" data-scroll>Ask us ↗</a></div></div></article><article class="package-card"><img src="${IMG.almaty}" alt="Mountain lake in Central Asia"/><div class="package-card-body"><div class="card-meta"><span>Personalised</span><span>Central Asia</span></div><h3>Make it your own</h3><p>Tell us what you would like to see. We’ll help build a trip around it.</p><div class="card-footer"><span class="section-kicker">Talk to a planner</span><a class="btn btn-outline" href="mailto:info@zaanyantravels.com">Enquire ↗</a></div></div></article></div></div></section></main>`;
}
function dayMarkup(d, i) {
  return `<div class="day ${i === 0 ? 'open' : ''}"><button type="button" aria-expanded="${i === 0 ? 'true' : 'false'}"><span class="day-title"><span class="day-number">0${i + 1}</span><span><strong>Day ${i + 1} · ${d[0]}</strong><small>${i === 0 ? 'Arrival & hotel check-in' : i === 1 ? 'Scenic views and resort time' : i === 2 ? 'Outdoor activities in Chimgan' : i === 3 ? 'A day by the water' : 'Breakfast and airport transfer'}</small></span></span><span class="day-arrow">⌄</span></button><div class="day-detail"><p>${d[1]}</p><div class="activity-list">${d[2].map((x) => `<span>${x}</span>`).join('')}</div></div></div>`;
}
function tourPage() {
  return `<main id="main"><div class="container tour-layout"><article class="tour-main"><div class="crumbs" style="color:var(--muted)">${link('/', 'Home')} / ${link('/destinations', 'Destinations')} / ${link('/destinations/uzbekistan', 'Uzbekistan')} / Amirsoy, Chimgan & Charvak</div><span class="eyebrow" style="margin-top:23px">From Tashkent · Uzbekistan</span><h1>Amirsoy, Chimgan<br/>& Charvak Tour</h1><div class="tour-meta"><span>4 Nights / 5 Days</span><span>Nature & mountain escape</span><span>Private transfer</span></div><img class="tour-cover" src="${IMG.uzbek}" alt="Amirsoy, Chimgan and Charvak mountain scenery"/><div class="included-pills"><span class="pill"><i>⌂</i> Hotel</span><span class="pill"><i>♧</i> Meals</span><span class="pill"><i>↗</i> Transfers</span><span class="pill"><i>◉</i> Sightseeing</span><span class="pill"><i>♙</i> Tour guide</span></div><div class="trust-strip"><span class="trust-icon">✓</span><div><strong>A trip planned around your dates</strong><span>Send an enquiry and our team will confirm availability and pricing.</span></div></div><section class="subsection"><h2>Day-wise itinerary</h2><p class="muted" style="font-size:12px">Five days between Tashkent and the mountain landscapes nearby.</p><div class="accordion">${days.map(dayMarkup).join('')}</div></section><section class="subsection"><h2>What’s included</h2><div class="checklist"><span class="checkrow yes">Accommodation in Tashkent (4 nights)</span><span class="checkrow yes">Continental breakfast at the hotel</span><span class="checkrow yes">Transfer from hotel to destinations</span><span class="checkrow yes">Daily sightseeing tours</span><span class="checkrow yes">English-speaking professional driver / guide</span><span class="checkrow yes">One bottle of water per excursion day</span></div></section><section class="subsection"><h2>Not included</h2><div class="checklist"><span class="checkrow no">Air tickets and travel insurance</span><span class="checkrow no">Entrance fees to museums and entertainment</span><span class="checkrow no">Personal expenses</span></div></section><section class="subsection"><h2>Good to know</h2><div class="notes"><div class="note">Free cancellation is available. Ask your travel planner for the applicable terms.</div><div class="note">Hotel option: Economy class only.</div><div class="note">A nature, mountains and reservoir tour from Tashkent. Outdoor activities and admission fees may be paid locally.</div></div></section><div class="tour-cta"><h3>Want to make it your own?</h3><p>Ask about your dates, preferred pace or a different hotel category.</p><a class="btn btn-primary" href="#booking">Send a trip enquiry ↗</a></div></article><aside class="tour-panel" id="booking"><span class="section-kicker">Ask about this journey</span><h3>Plan your dates</h3><p>Share a few details and we’ll get back to you with a tailored quote.</p><form id="tourInquiry"><div class="field"><label for="tourDate">Preferred start date</label><input id="tourDate" name="date" type="date" required/></div><div class="field"><label for="travellers">Travellers</label><select id="travellers" name="travellers"><option>1 traveller</option><option selected>2 travellers</option><option>3 travellers</option><option>4 travellers</option><option>5+ travellers</option></select></div><div class="field"><label for="tourEmail">Email address</label><input id="tourEmail" name="email" type="email" placeholder="you@example.com" required/></div><div class="estimate"><span>Indicative amount<br/><small>Final quote shared after enquiry</small></span><strong>₹ —</strong></div><button class="btn btn-primary" type="submit">Submit your inquiry ↗</button><div class="notice" id="tourNotice" role="status">Thanks — your email app will open with your trip enquiry ready to send.</div><p class="smallprint">No payment is taken on this page.</p></form></aside></div><div class="mobile-cta"><span>4 Nights / 5 Days<strong>Ask for a tailored quote</strong></span><a class="btn btn-primary" href="#booking">Enquire ↗</a></div></main>`;
}
export function renderPage(path) {
  const content =
    path === '/contact'
      ? contactPage()
      : path === '/login'
        ? loginPage()
        : path === '/b2b-partner'
          ? partnerPage()
          : path === '/destinations'
            ? destinationsPage()
            : path === '/tours'
              ? tourDirectory()
              : path === '/destinations/uzbekistan'
                ? uzbekistanPage()
                : path.startsWith('/destinations/')
                  ? destinationPage(path.split('/').pop())
                  : path.startsWith('/tours/')
                    ? tourPage()
                    : home();
  return header() + content + footer();
}

export function bindInteractions(root, navigate) {
  const onClick = (event) => {
    const anchor = event.target.closest('a[data-link],a[data-scroll]');
    if (anchor) {
      const url = new URL(anchor.href, location.href);
      if (url.origin === location.origin) {
        event.preventDefault();
        root.querySelector('#navlinks')?.classList.remove('open');
        if (anchor.hasAttribute('data-scroll')) {
          if (url.pathname !== location.pathname)
            navigate(url.pathname + url.hash);
          else
            root
              .querySelector(url.hash)
              ?.scrollIntoView({ behavior: 'smooth' });
        } else navigate(url.pathname + url.hash);
      }
      return;
    }
    const menu = event.target.closest('#menuButton');
    if (menu) {
      const nav = root.querySelector('#navlinks');
      nav?.classList.toggle('open');
      menu.setAttribute(
        'aria-expanded',
        String(nav?.classList.contains('open')),
      );
      return;
    }
    const button = event.target.closest('.day>button');
    if (button) {
      const day = button.parentElement;
      day.classList.toggle('open');
      button.setAttribute(
        'aria-expanded',
        String(day.classList.contains('open')),
      );
    }
  };
  const onSubmit = (event) => {
    const form = event.target;
    if (!['contactInquiry', 'tourInquiry', 'homeInquiry'].includes(form.id))
      return;
    event.preventDefault();
    const data = new FormData(form);
    let subject, body, notice;
    if (form.id === 'contactInquiry') {
      subject = 'Contact enquiry';
      body = `Hello Zaanyan Travels,\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone / WhatsApp: ${data.get('phone') || 'Not provided'}\nDestination: ${data.get('destination') || 'Not specified'}\n\nMessage:\n${data.get('message')}`;
      notice = root.querySelector('#contactNotice');
    } else if (form.id === 'tourInquiry') {
      subject = 'Trip enquiry: Amirsoy, Chimgan & Charvak';
      body = `Hello Zaanyan Travels,\n\nI’m interested in the 4 Nights / 5 Days tour.\nPreferred start date: ${data.get('date')}\nTravellers: ${data.get('travellers')}\nEmail: ${data.get('email')}\n\nPlease share availability and pricing.`;
      notice = root.querySelector('#tourNotice');
    } else {
      subject = 'Plan my trip enquiry';
      body = `Hello Zaanyan Travels,\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nDestination: ${data.get('destination')}\n\nI’d like to plan a trip. Please get in touch.`;
      notice = root.querySelector('#homeNotice');
    }
    notice?.classList.add('show');
    location.href = `mailto:info@zaanyantravels.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const onChange = (event) => {
    if (
      !event.target.matches(
        '#tourDestinationFilter,#tourStyleFilter,#tourDurationFilter',
      )
    )
      return;
    applyTourFilters(root);
  };
  const onReset = () => {
    root.querySelector('#tourDestinationFilter').value = 'all';
    root.querySelector('#tourStyleFilter').value = 'all';
    root.querySelector('#tourDurationFilter').value = 'all';
    applyTourFilters(root);
  };
  root.addEventListener('click', onClick);
  root.addEventListener('submit', onSubmit);
  root.addEventListener('change', onChange);
  root.querySelector('#resetTourFilters')?.addEventListener('click', onReset);
  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('submit', onSubmit);
    root.removeEventListener('change', onChange);
    root
      .querySelector('#resetTourFilters')
      ?.removeEventListener('click', onReset);
  };
}

function applyTourFilters(root) {
  const destination =
    root.querySelector('#tourDestinationFilter')?.value || 'all';
  const style = root.querySelector('#tourStyleFilter')?.value || 'all';
  const duration = root.querySelector('#tourDurationFilter')?.value || 'all';
  let count = 0;
  root.querySelectorAll('[data-tour-card]').forEach((card) => {
    const days = Number(card.dataset.days);
    const durationMatch =
      duration === 'all' ||
      (duration === 'short' && days <= 5) ||
      (duration === 'week' && days >= 6 && days <= 8) ||
      (duration === 'long' && days >= 9);
    const visible =
      (destination === 'all' || card.dataset.destination === destination) &&
      (style === 'all' || card.dataset.style === style) &&
      durationMatch;
    card.hidden = !visible;
    if (visible) count++;
  });
  const countLabel = root.querySelector('#tourCount');
  if (countLabel)
    countLabel.textContent = `Showing ${count} ${count === 1 ? 'trip idea' : 'trip ideas'}`;
  const empty = root.querySelector('#tourEmpty');
  if (empty) empty.hidden = count !== 0;
}
