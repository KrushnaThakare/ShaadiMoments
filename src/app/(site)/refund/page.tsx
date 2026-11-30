import { ContentPage } from "@/components/site/content-page";

export const metadata = { title: "Refund Policy" };

export default function RefundPage() {
  return (
    <ContentPage title="Refund Policy">
      <p>
        Refund eligibility depends on plan, usage, and custom design status. Refunds are processed through
        Razorpay when configured; contact support with your order ID.
      </p>
    </ContentPage>
  );
}