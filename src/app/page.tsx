import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Reviews } from "@/components/reviews";
import { Services } from "@/components/services";
import { Space } from "@/components/space";
import { Team } from "@/components/team";
import { Works } from "@/components/works";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Works />
      <Team />
      <Space />
      <Reviews />
      <Contact />
    </>
  );
}
