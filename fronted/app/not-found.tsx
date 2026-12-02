import { ArrowLeft } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow justify-center before:hidden">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] text-ivory">
        This road leads nowhere.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-ivory/45">
        The page you are looking for does not exist. Head back to the valuation
        desk or return home.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">
          <ArrowLeft className="h-4 w-4" />
          Back home
        </ButtonLink>
        <ButtonLink href="/predict" variant="outline">
          Predict a price
        </ButtonLink>
      </div>
    </div>
  );
}
