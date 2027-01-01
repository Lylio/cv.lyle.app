import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';
import ContactIcons from '../components/Contact/ContactIcons';

const Contact = () => (
  <Main
    title="Contact"
    description="Contact Lyle Christine via email or LinkedIn."
  >
    <article className="post" id="contact">
      <header>
        <div className="title">
          <h2 data-testid="heading"><Link to="/contact">Contact</Link></h2>
        </div>
      </header>
      <div className="email">
        <p>
          <b style={{ color: 'darkgrey' }}>Let&apos;s Connect!</b>
        </p>
        <ul>
          <b><a href="https://www.linkedin.com/in/lylechristine/" className="contact-link">🔗 LinkedIn</a></b><br /><br />
          <b><a href="mailto:cxz@gmx.com" className="contact-link">✉️ Email</a></b>
        </ul>
        <p>Look forward to hearing from you. 🌿</p>
        <img
          src="https://live.staticflickr.com/65535/55211270141_b4e7f56011_n.jpg"
          style={{ height: '400px' }}
          alt="Lyle Christine"
        />
      </div>
      <ContactIcons />
    </article>
  </Main>
);

export default Contact;
