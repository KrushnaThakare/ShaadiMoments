import { CustomDesignForm } from "@/components/forms/custom-design-form";

export const metadata = { title: "Custom Design Service" };

export default function CustomDesignPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="heading-display text-4xl">Custom design service</h1>
      <p className="mt-4 text-lg text-charcoal/80">
        Tell us your vision. Our designers create a bespoke digital invitation; admin tracks enquiry status
        from New through Completed.
      </p>
      <CustomDesignForm />
    </div>
  );
}