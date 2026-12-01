import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ShowcaseHero from "@/app/components/ShowcaseHero";
import ImageBand from "@/app/components/ImageBand";
import Image from "next/image";
import SectionHeader from "@/app/components/SectionHeader";
import Button from "@/app/components/Button";
import WebinarSlide from "../components/webinarSlide";
import TestimonialsCarousel from "@/app/components/TestimonialsCarousel";
import SpeakersCarousel from "@/app/components/SpeakersCarousel";

export const metadata = {
  title: "Training — ACHII",
  description:
    "Climate-health training built for the African front line: Webinars, specialized workshops, and evidence-based training designed by African clinicians, for African clinicians.",
  alternates: { canonical: "/training" },
};

const recordings = [
  { tag: "WB0000 · October 2025", title: "Climate Change Is a Health Emergency: What Every Healthcare Worker Must Know", desc: "From heat waves to flooding, shifting weather patterns are fueling new health emergencies. Healthcare workers stand at the frontline, yet many lack the knowledge to connect climate change with its medical consequences.", href: "https://drive.google.com/drive/folders/1u31rqEaKku9eeUlxZd70g7WX801b6Fuu", linkType: "recording"},
  { tag: "WB0001 · January 2026", title: "The Future of Food & Sustainable Agriculture in Nigeria", desc: "Nigeria loses ₦3.5 trillion in food annually post-harvest. Climate change is compounding these failures. Four audience-specific solutions across households, farmers, youth, and advocates.", href: "https://drive.google.com/file/d/1Z_4sRm_vtwjRHEoZTaMf-jooQi6lWy4R/view?usp=drive_link", linkType: "report"},
  { tag: "WB0002 · February 2026", title: "Future-Proofing Childhood: Building Climate-Resilient Minds", desc: "85% of brain development happens before age 3. Heat, malnutrition, and disaster stress during this window cause irreversible damage. The most evidence-dense session of the series.", href: "https://drive.google.com/file/d/1T5Ezw5EQ5lPkD0e2P5xpmS34YQfPKQvp/view?usp=sharing", linkType: "report"},
  { tag: "WB0003 · March 2026", title: "The Big Itch: Why Climate Change is the Best Thing to Happen to Mosquitoes", desc: "International attendance from Afghanistan and Zambia. Two One Health and epidemiology experts featured. AI outbreak prediction accuracy: 85%.", href: "https://drive.google.com/file/d/1TGCKxJ782m7CnvczVm6Rm8jWxW8OAOE4/view?usp=drive_open", linkType: "report" },
  { tag: "WB0004 · April 2026", title: "Too Hot to Handle: Why Heat is the Ultimate Inequality", desc: "The highest participation quality of the series. Interactive Kahoot quiz introduced. Extreme heat framed as a justice and equity issue, not just a medical one.", href: "https://drive.google.com/file/d/1B9CIbf9LiycLEheeb7487_2incV2yk4J/view?usp=drive_open", linkType: "recording" },
  { tag: "WB0005 · May 2026", title: "Minds Under Pressure: The Unseen Wounds of Climate Change", desc: "Explored the mental health impacts of climate change in African communities, highlighting issues such as eco-anxiety, eco-grief, and the need for holistic post-disaster support.", href: "https://drive.google.com/file/d/1AGZfMb_Q7SjkTas95ucCRzJTx3h1RmxW/view?usp=drive_link", linkType: "recording" },
  { tag: "WB0006 · June 2026", title: "Voices From The Margins: Protecting Women, Elderly, and Low-Income Communities in Africa's Climate Crisis", desc: "This webinar examined the disproportionate climate burdens faced by vulnerable populations across Africa — women, the elderly, and low-income communities — who bear the greatest impacts yet remain excluded from decision-making.", href: "https://drive.google.com/file/d/1Nx83XjR80r_uxHcLcNWyQDOJIoQBPEyz/view", linkType: "recording" },
  { tag: "WB0007 · July 2026", title: "Cities Underwater: Decoding the 2026 Flood Crisis and How Youth Can Build Climate Resilience", desc: "As extreme rainfall and failing municipal infrastructure trigger flash floods across Africa, this session unpacked the flood emergency and connected it to systemic climate vulnerabilities — from blocked drainage to waterborne disease outbreaks.", href: "https://drive.google.com/file/d/1lcunRQwyVIZD7biVXyG0iT0hicwp_Gr5/view?usp=drive_open", linkType: "recording" },
  { tag: "WB0008 · August 2026", title: "ACHII @ 1 Anniversary: Youth Advocacy in Climate & Health", desc: "Our first-anniversary webinar, celebrating a year of climate-health training and exploring how young people can lead advocacy on climate and health across Africa.", href: "https://drive.google.com/file/d/1uiMsCxSR-cakXitJHJiHvC037p4uAHAy/view", linkType: "recording" },
  { tag: "WB0009 · September 2026", title: "Environmental Health 101: What They Didn’t Teach You in School", desc: "A back-to-basics session on environmental health: the everyday links between our surroundings and our wellbeing that rarely make it into the classroom.", href: "https://drive.google.com/file/d/1FjQlmkn14hz6YaFrjPNLftY5mzYIJZ8S/view?usp=drive_open", linkType: "report" },
  { tag: "WB0010 · October 2026", title: "Antalya COP31: Wetin climate change really mean for your health?", desc: "COP31 Conversations: The Road to COP31. What COP is, what was at stake in Antalya, and the climate-health priorities Nigeria and Africa should be advocating for, ahead of COP32 in Addis Ababa.", href: "https://drive.google.com/file/d/1b_nCKW57uZ8XXlWMYGIbkK4tIMyGvB71/view?usp=drive_open", linkType: "recording" },
  { tag: "WB0011 · November 2026", title: "ACHII Community Connect: End of Year Party", desc: "Roots and Horizons: Connecting the Voices Behind Climate Health Action. Our final session of 2026, a virtual mixer for allies, volunteers and community members with impact highlights, shoutouts, games and the launch of the ACHII Community Directory.", href: "https://drive.google.com/file/d/1Ae55R6H3qLA4PuArFKj8Fz90P6Z9vrtu/view", linkType: "recording" },
];

const modules = [
  "Training Programs for Youths",
  "Training Programs for Children"
];

export default function TrainingPage() {
  return (
    <main className="relative">
      <Navbar />

      <div data-nav-theme="dark">
        <ShowcaseHero
  eyebrow="Training"
  title="Climate-health training, built for the African front line."
  subtitle="Webinars, specialized workshops, and evidence-based training — designed by African clinicians, for African clinicians."
  imageContent={<WebinarSlide />}
  imageAlt="An ACHII facilitator addressing students at a school outreach"
  card={{ title: "Next Webinar", sub: "Details coming soon" }}
  stat={{ value: "12", label: "Past webinars · free recordings" }}
  sideContent={
    <div>
      <p className="font-body font-semibold text-[11px] tracking-[0.14em] uppercase text-yellow mb-4">
        Webinars
      </p>
      <h2 className="font-header font-semibold text-white text-2xl leading-[1.2] mb-4">
        Real conversations on Africa's climate–health frontline
      </h2>
      <p className="font-body text-white/70 text-md leading-[1.75]">
       Africa Climate and Health Innovation Institute runs a monthly webinar series designed to train healthcare professionals, students, and communities on the health impacts of climate change. Every month, a new session tackles a critical topic, from child health and infectious disease to mental health and heat inequality, led by experts across Africa. Since January 2026, ACHII has delivered training consistently, month after month, equipping attendees with practical, evidence-based actions they can apply immediately. When you join ACHII's webinar series, you're signing up for ongoing, reliable training on climate and health. 

        </p>
    </div>
  }
/>

        
      </div>

      {/* Upcoming webinars — placeholder until the next session is announced */}
      <div data-nav-theme="light">
        <section className="bg-white py-20 lg:py-[120px]">
          <div className="container-site">
            <div className="rounded-3xl bg-primary-dark p-9 lg:p-14">
              <p className="font-body font-semibold text-[11px] tracking-[0.14em] uppercase text-yellow mb-4">Upcoming Webinars</p>
              <h2 className="font-header font-semibold text-white text-2xl lg:text-[32px] leading-tight tracking-[-0.01em] mb-4">
                New sessions coming soon.
              </h2>
              <p className="font-body text-white/70 text-base leading-[1.75] mb-8">
                Details for our upcoming webinars will be shared here once they&apos;re confirmed. In the meantime, catch up on past sessions below, or join as an ally to hear about the next one first.
              </p>
              <Button href="/get-involved" variant="yellow">Join as an Ally</Button>
            </div>
          </div>
        </section>
      </div>

      {/* Featured speakers */}
      <div data-nav-theme="light">
        <SpeakersCarousel />
      </div>

      {/* Past recordings */}
      <div data-nav-theme="light">
        <section className="bg-primary-lighter py-20 lg:py-[120px]">
          <div className="container-site">
            <SectionHeader
              eyebrow="Past Webinar Recordings"
              title="Catch up on the series so far."
              intro="All recordings free, in full. Watch on your own time, share with your team."
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recordings.map((r) => (
                <div key={r.tag} className="bg-white rounded-2xl p-7 flex flex-col">
                  <p className="font-body text-xs text-primary-base font-semibold tracking-wide uppercase mb-3">{r.tag}</p>
                  <h3 className="font-header font-semibold text-lg text-strong leading-snug mb-3">{r.title}</h3>
                  <p className="font-body text-sub text-sm leading-[1.7] mb-6 flex-1">{r.desc}</p>
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-header font-medium text-sm text-strong underline underline-offset-4 hover:text-primary-base transition-colors self-start">
                   {r.linkType === "report" ? "View Report" : "Watch Recording"}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
{/*
      <div data-nav-theme="dark">
        <ImageBand src="https://res.cloudinary.com/davuaeyxb/image/upload/v1784124119/achii/images/students-tree.jpg" alt="Students gathered for an ACHII school outreach" height="h-[360px] md:h-[528px]" />
      </div> */}

      {/* Testimonials */}
      <div data-nav-theme="light">
        <TestimonialsCarousel />
      </div>

      {/* Curriculum Commons */}
      <div data-nav-theme="dark">
        <section className="bg-primary-base py-20 lg:py-[120px]">
          <div className="container-site grid lg:grid-cols-[1fr_360px] gap-12 items-center">
            <div>
            <SectionHeader
              eyebrow="Training Programs"
              title="Free. Open-Access. Built to be used — with or without us."
              light
              className="mb-8"
            />
            <div className="max-w-3xl space-y-4 mb-8">
              <p className="font-body text-white text-base leading-[1.75]">
                ACHII believes that climate-health evidence and tools belong to the frontline. Our Resource Bank equips our allies, advocates, and partners with open-access assets—from policy briefs to visual infographics—designed to be independently shared, adapted, and scaled for community impact.
              </p>
              <p className="font-body text-yellow text-base leading-[1.75]">Course Modules cover:</p>
            </div>
            <div className="flex flex-wrap gap-3 mb-9">
              {modules.map((m) => (
                <span key={m} className="rounded-full bg-primary-lighter text-primary-base font-body text-sm px-4 py-2">{m}</span>
              ))}
            </div>
          <p className="font-body font-semibold text-[18px] tracking-[0.14em] uppercase text-yellow mb-4">Coming Soon</p>

            {/* <Button href="#" variant="yellow">Browse the Curriculum</Button> */}
            </div>
            <div className="relative w-full h-[360px] lg:h-[460px] rounded-3xl overflow-hidden">
              <Image src="https://res.cloudinary.com/davuaeyxb/image/upload/v1784124134/achii/images/train.jpg" alt="An ACHII volunteer holding a climate-health education poster" fill sizes="(max-width:1024px) 100vw, 360px" className="object-cover" />
            </div>
          </div>
        </section>
      </div>

      
      {/* Fellowship */}
      <div data-nav-theme="light">
        <section className="bg-white py-20 lg:py-[120px]">
          <div className="container-site max-w-3xl">
            <p className="font-body font-semibold text-[14px] tracking-[0.14em] uppercase text-yellow mb-4">Coming Soon</p>
            <h2 className="font-header font-semibold text-sub text-3xl lg:text-[40px] leading-[1.15] tracking-[-0.01em] mb-5">
              Climate-Health Fellowship Programme
            </h2>
            <p className="font-body text-sub text-lg leading-[1.6] mb-5">
              A structured cohort programme for the next generation of African climate-health practitioners.
            </p>
            <p className="font-body text-sub text-base leading-[1.75] mb-8">
              We are building a structured Fellowship Programme — combining mentorship, cohort learning,
              fieldwork, and research credentialing — to train the next generation of African
              climate-health practitioners. <b>Applications open later in 2026.</b>
            </p>
            <Button href="#" variant="outline-white">Register Interest</Button>
          </div>
        </section>
      </div>

      <div data-nav-theme="dark"><Footer /></div>
    </main>
  );
}
