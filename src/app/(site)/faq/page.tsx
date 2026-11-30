import { ContentPage } from "@/components/site/content-page";
import { HOME_FAQS } from "@/lib/data/faqs";

export const metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <ContentPage title="Frequently asked questions">
      <ul className="space-y-8">
        {HOME_FAQS.map((f) => (
          <li key={f.question}>
            <h2 className="heading-display text-xl">{f.question}</h2>
            <p className="mt-2">{f.answer}</p>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}