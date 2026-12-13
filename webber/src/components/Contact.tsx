import ContactFacts from './ContactFacts'
import Enquiry from './Enquiry'
import SectionHeading from './SectionHeading'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading
            id="contact-heading"
            eyebrow="04 — Contact"
            title="Contact Us"
            text="Tell us about your project using the enquiry form. Contact details below are filled from the site configuration."
          />
          <ContactFacts />
        </div>
        <div id="enquiry" className="rounded-[1.75rem] border border-ink/10 bg-white p-6 shadow-card sm:p-8">
          <h3 className="font-display text-3xl font-bold tracking-[-0.015em] text-ink">Let's talk</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Send an enquiry to Webber Tech. The form keeps the existing fields and submission flow.
          </p>
          <Enquiry />
        </div>
      </div>
    </section>
  )
}
