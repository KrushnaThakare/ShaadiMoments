import { ContactForm } from "@/components/forms/contact-form";

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="heading-display text-4xl">Contact us</h1>
      <p className="mt-4 text-lg text-charcoal/80">
        Questions about templates, RSVPs, or assisted design? We are here to help.
      </p>
      <ContactForm />
    </div>
  );
}