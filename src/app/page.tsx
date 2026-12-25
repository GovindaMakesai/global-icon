import { About } from "@/components/About";
import { APLive } from "@/components/APLive";
import { BusinessModel } from "@/components/BusinessModel";
import { Contact } from "@/components/Contact";
import { GyanMind } from "@/components/GyanMind";
import { GyanSultanat } from "@/components/GyanSultanat";
import { Hero } from "@/components/Hero";
import { Innovation } from "@/components/Innovation";
import { Mission } from "@/components/Mission";
import { Multilingual } from "@/components/Multilingual";
import { MuqaddasAI } from "@/components/MuqaddasAI";
import { Portfolio } from "@/components/Portfolio";
import { SocialImpact } from "@/components/SocialImpact";
import { Valuation } from "@/components/Valuation";
import { Ecosystem } from "@/components/Ecosystem";
import { Brands } from "@/components/Brands";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <Portfolio />
      <Ecosystem />
      <About />
      <Innovation />
      <GyanMind />
      <GyanSultanat />
      <Multilingual />
      <MuqaddasAI />
      <APLive />
      <SocialImpact />
      <Valuation />
      <BusinessModel />
      <Mission />
      <Contact />
    </>
  );
}
