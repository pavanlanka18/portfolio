import { CoverSheet } from "@/components/hero/CoverSheet";
import { SitePlan } from "@/components/about/SitePlan";
import { Foundations } from "@/components/education/Foundations";
import { StructuralFrame } from "@/components/skills/StructuralFrame";
import { WorkingDrawings } from "@/components/projects/WorkingDrawings";
import { Specifications } from "@/components/experience/Specifications";
import { SignOff } from "@/components/contact/SignOff";
import { Legend } from "@/components/navigation/Legend";
import { DraftingMotion } from "@/components/motion/DraftingMotion";
import { Crosshair } from "@/components/ui/Crosshair";

export default function Home() {
  return (
    <>
      <Legend />
      <main id="main">
        <CoverSheet />
        <SitePlan />
        <WorkingDrawings />
        <Specifications />
        <StructuralFrame />
        <Foundations />
        <SignOff />
      </main>
      <DraftingMotion />
      <Crosshair />
    </>
  );
}
