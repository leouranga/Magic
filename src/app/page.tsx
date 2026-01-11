import { Suspense } from "react";
import CardsClient from "./cards/CardsClient";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="glass rounded-2xl px-4 py-6 text-sm text-white/70">
          Loading…
        </div>
      }
    >
      <CardsClient />
    </Suspense>
  );
}
