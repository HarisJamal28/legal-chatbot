import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Expertise from "../components/Expertise";
import About from "../components/About";
import ChatDemo from "../components/ChatDemo";
import Pricing from "../components/Pricing";
import Insights from "../components/Insights";
import FoundingPerspectives from "../components/FoundingPerspectives";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import useTitle from "../lib/useTitle";

export default function Landing() {
  useTitle("AILegalChatbot | AI legal assistant for Pakistan");
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Expertise />
        <About />
        <ChatDemo />
        <Pricing />
        <Insights />
        <FoundingPerspectives />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
