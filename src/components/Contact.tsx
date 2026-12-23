import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-inner">
          <div className="sec-label">
            <span className="n">03</span> Contact
          </div>

          <Reveal>
            <h2 className="giant2">
              <div>Looking for a</div>
              <div className="l2">full-stack</div>
              <div>intern?</div>
            </h2>
            <p className="sub">
              I&apos;m free for a paid internship or a freelance build. <b>Send the brief and I&apos;ll reply the same day</b>, with a
              plan, a timeline and the repo links.
            </p>
            <a className="mail" href="mailto:gautam.quad@medhaviskillsuniversity.in">
              gautam.quad@medhaviskillsuniversity.in <span className="a">↗</span>
            </a>
          </Reveal>

          <dl className="contact-grid">
            <div className="cg">
              <dt>GitHub</dt>
              <dd>
                thegkc77-afk<small>12 public repos</small>
              </dd>
            </div>
            <div className="cg">
              <dt>LinkedIn</dt>
              <dd>
                in/gautamkumarcharan<small>Open to messages</small>
              </dd>
            </div>
            <div className="cg">
              <dt>Phone</dt>
              <dd>
                +91 82982 58664<small>WhatsApp on this number</small>
              </dd>
            </div>
            <div className="cg">
              <dt>Location</dt>
              <dd>
                Patna, Bihar, India<small>IST · UTC+5:30</small>
              </dd>
            </div>
            <div className="cg">
              <dt>Resume</dt>
              <dd>
                PDF, one page<small>Available on request</small>
              </dd>
            </div>
          </dl>

          <div className="strip">
            <div className="cell">
              <dt>Timezone</dt>
              <dd>
                IST, UTC+5:30<small>Patna, Bihar, India</small>
              </dd>
            </div>
            <div className="cell">
              <dt>Reply time</dt>
              <dd>
                Same day<small>Usually within a few hours</small>
              </dd>
            </div>
            <div className="cell">
              <dt>Next step</dt>
              <dd>
                Send the brief<small>Role, stack, timeline</small>
              </dd>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
