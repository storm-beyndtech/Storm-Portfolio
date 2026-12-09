import ContactForm from "@/components/contact/ContactForm"
import { SocialIcons } from "@/components/site/SiteFooter"
import { profile } from "@/content/profile"

export default function Contact() {
  return (
    <section className="ar-section ar-contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="ar-contact-title">Bring me the work that has to hold up.</h2>
      <div className="ar-grid">
        <div className="ar-contact-copy">
          <p>Investigation and engineering for small teams building on Solana, with a focus on projects and platforms in Africa. Remote, from Port Harcourt.</p>
          <p className="ar-mono ar-muted ar-contact-direct">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <SocialIcons />
          </p>
        </div>
        <div className="ar-contact-form">
          <ContactForm initialIntent="investigation" />
        </div>
      </div>
    </section>
  )
}
