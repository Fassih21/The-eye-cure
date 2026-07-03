import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CLINIC } from "@/lib/clinic";
import { Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Patient Reviews | The Eye Cure, Lahore" },
      {
        name: "description",
        content:
          "Read reviews from patients at The Eye Cure. Our Google rating and Elfsight-powered review widget.",
      },
      { property: "og:title", content: "Patient Reviews — The Eye Cure" },
      { property: "og:description", content: "What patients say about their experience at The Eye Cure." },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient Reviews"
        title="What our patients say."
        description="We are grateful to the patients who take the time to share their experience. Your feedback helps us keep improving."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="flex text-brand-teal">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            </div>
            <span className="text-sm text-muted-foreground">Rated by patients on Google</span>
          </div>

          {/*
            Elfsight widget placeholder.
            Replace the data-elfsight-app-lazy value below with your actual widget ID,
            then add the loader script:  <script src="https://elfsightcdn.com/platform.js" async></script>
            (Add the loader in src/routes/__root.tsx head links, or paste directly here.)
          */}
          <div className="bg-card border border-border/70 rounded-lg p-6 md:p-10 min-h-[400px]">
            <div
              className="elfsight-app-REPLACE_WITH_YOUR_WIDGET_ID"
              data-elfsight-app-lazy
            />
            <p className="text-center text-sm text-muted-foreground mt-6">
              Reviews widget will load here. To activate, paste your Elfsight widget ID in{" "}
              <code className="text-xs bg-muted px-1.5 py-0.5 rounded">src/routes/reviews.tsx</code>.
            </p>
          </div>

          <div className="mt-10 text-center">
            <a href={CLINIC.mapsLink} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy border-b-2 border-brand-teal pb-1">
              Leave us a Google review
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
