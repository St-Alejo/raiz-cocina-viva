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

/** Escenario oscuro para el producto, crema para el contenido (PLAN.md, Rediseño v2). */
export default function Home() {
  return (
    <>
      <Hero />
      <Origin />
      <Goals />
      <BowlShowcase />
      <Plans />
      <Coverage />
      <Kitchen />
      <ToYourTable />
      <Join />
      <PageMotion />
    </>
  );
}
