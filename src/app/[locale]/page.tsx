import { StageDots } from "@/components/layout/StageDots";
import { BowlShowcase } from "@/components/sections/BowlShowcase";
import { Coverage } from "@/components/sections/Coverage";
import { Goals } from "@/components/sections/Goals";
import { Hero } from "@/components/sections/Hero";
import { Join } from "@/components/sections/Join";
import { Kitchen } from "@/components/sections/Kitchen";
import { Origin } from "@/components/sections/Origin";
import { Plans } from "@/components/sections/Plans";
import { ToYourTable } from "@/components/sections/ToYourTable";
import { PageMotion } from "@/components/motion/PageMotion";

export default function Home() {
  return (
    <>
      <StageDots />
      <Hero />
      <Origin />
      <Goals />
      <Coverage />
      <Plans />
      <BowlShowcase />
      <Kitchen />
      <ToYourTable />
      <Join />
      <PageMotion />
    </>
  );
}
