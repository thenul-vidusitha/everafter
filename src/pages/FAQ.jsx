import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';

// Use double-quoted strings so contractions such as "It's" and "We'll"
// don't terminate the JavaScript string unexpectedly.
const faqs = [
  ["What is a digital wedding invitation?", "It's a personalised online invitation page you can share with your guests through WhatsApp, email or a link. It can include your event details, photos, venue, schedule and RSVP form."],
  ["Can guests open it on their phones?", "Absolutely. Every invitation is designed to work beautifully on mobile phones, tablets and desktop computers. Guests do not need to install an app."],
  ["How long does it take to create my invitation?", "Timing depends on the package and how quickly we receive your details and photos. We'll confirm a realistic timeline when you enquire."],
  ["Can I collect RSVPs online?", "Yes. RSVP collection is available with selected packages, making it easier to keep track of guest responses."],
  ["Can I customise the colours and design?", "Of course. We can tailor the look and feel to your wedding theme, favourite colours and personal style."],
  ["How do I share the invitation?", "Once your invitation is ready, you'll receive a link that you can share with guests through WhatsApp, email or social media."],
  ["Can I include multiple events?", "Yes. We can include details for your ceremony, reception, homecoming and other celebrations depending on your chosen package."],
  ["How do I get started?", "Simply send us an enquiry through the contact page. Tell us your date and the kind of invitation you have in mind, and we'll guide you through the next steps."],
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <main className="inner-page">
      <section className="page-hero wrap compact">
        <span className="eyebrow">A FEW THINGS YOU MIGHT WONDER</span>
        <h1>Good to <em>know.</em></h1>
        <p>A few answers to help you feel right at home. Still curious? We're just a message away.</p>
      </section>
      <section className="wrap faq-layout">
        <div className="faq-side">
          <span className="eyebrow">FREQUENTLY ASKED</span>
          <h2>All the little<br /><em>details.</em></h2>
          <p>Can't find what you're looking for? We're happy to help.</p>
          <Link to="/contact" className="under-link">Ask us anything ↗</Link>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <Reveal key={q}>
              <article className={`faq-item ${active === i ? 'open' : ''}`}>
                <button onClick={() => setActive(active === i ? -1 : i)}>
                  <span><i>0{i + 1}</i>{q}</span>
                  {active === i ? <Minus /> : <Plus />}
                </button>
                {active === i && <p>{a}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="wrap"><CTA /></div>
    </main>
  );
}
