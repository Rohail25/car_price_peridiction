import type { Metadata } from "next";

import { PredictExperience } from "@/components/predict/PredictExperience";

export const metadata: Metadata = {
  title: "Predict your car price",
  description:
    "Enter your vehicle specifications, condition and 44 equipment indicators to get an estimated used-car price in Pakistani Rupees.",
};

export default function PredictPage() {
  return <PredictExperience />;
}
