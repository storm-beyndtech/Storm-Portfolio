import ContactForm from "@/components/contact/ContactForm"
import { profile } from "@/content/profile"

export default function Contact() {
  return (
    <section className="ar-section ar-contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="ar-contact-title">Bring me the work that has to hold up.</h2>
      <div className="ar-grid">
        <div className="ar-contact-copy">
          <p>Investigation and engineering for small teams building on Solana, with a focus on projects and platforms in Africa. Remote, from Port Harcourt.</p>
          <p className="ar-mono ar-muted">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <div className="ar-contact-form">
          <p className="ar-mono ar-muted ar-contact-label">Send a message</p>
          <ContactForm initialIntent="role" />
        </div>
      </div>
    </section>
  )
}
