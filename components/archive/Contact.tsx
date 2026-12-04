import ContactForm from "@/components/contact/ContactForm"
import { profile } from "@/content/profile"
import SectionHead from "./SectionHead"

export default function Contact() {
  return (
    <section className="ar-section ar-contact" id="contact" aria-labelledby="contact-title">
      <SectionHead index="G" title="Contact" id="contact-title" />
      <div className="ar-grid">
        <div className="ar-contact-copy">
          <p>
            Open to investigation and engineering work with small teams, Solana projects and platforms building in Africa.
            Remote, from Port Harcourt.
          </p>
          <p className="ar-mono ar-muted">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <div className="ar-contact-form">
          <ContactForm initialIntent="role" />
        </div>
      </div>
    </section>
  )
}
