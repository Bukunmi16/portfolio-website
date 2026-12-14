import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import PageBackdrop from "@/components/common/PageBackdrop";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

export default function Contact() {
  return (
    <section className="relative isolate overflow-hidden">
      <PageBackdrop />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <SectionHeading
          eyebrow="// contact"
          title="Let's build something together"
          description="Have a role, a project or an idea? Send a message and I'll get back to you."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <ContactInfo />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}