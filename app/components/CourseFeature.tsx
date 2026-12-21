import Image from "next/image";
import Button from "./Button";

const APPLY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScbSxNYsaykvobcROHOLu0_i3K68HXaPzZKNfzQrynaW4iTEQ/viewform";

const POSTER = {
  src: "https://res.cloudinary.com/davuaeyxb/image/upload/v1797856635/achii/images/course-2027-who-can-participate.jpg",
  alt: "CHDI and ACHII course poster: who can participate? Young people across Africa aged 18–35 interested in climate change, public health, research, policy, advocacy or sustainable development",
};

const benefits = [
  "Learn how climate change affects health and how to respond",
  "Join live webinars with African experts every Saturday",
  "Build an action plan for your own community",
  "Earn a certificate for your CV and applications",
  "Connect with changemakers across Africa",
];

export default function CourseFeature({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-3xl bg-primary-dark p-6 sm:p-8 lg:p-10 grid md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] gap-8 lg:gap-10 items-center ${className}`}>
      <div>
        <p className="font-body font-semibold text-[11px] tracking-[0.14em] uppercase text-yellow mb-4">
          The long-awaited course is up · Free · 4 weeks · Online
        </p>
        <h2 className="font-header font-semibold text-white text-2xl lg:text-[32px] leading-tight tracking-[-0.01em] mb-4">
          Climate Change and Public Health in Africa
        </h2>
        <p className="font-body text-white/75 text-base leading-[1.7] mb-4">
          Floods bring cholera, heatwaves fill hospitals and malaria is reaching new areas. Africa needs young leaders who understand how climate and health connect. Will you be one of them?
        </p>
        <p className="font-body text-white/75 text-base leading-[1.7] mb-5">
          ACHII, in partnership with the Climate, Health and Development Institute (CHDI), invites young Africans aged 18 to 35 to apply.
        </p>
        <ul className="space-y-2 mb-5">
          {benefits.map((b) => (
            <li key={b} className="flex items-start gap-3 font-body text-white text-sm leading-[1.6]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-yellow flex-shrink-0 mt-[3px]"><path d="M20 6 9 17l-5-5" /></svg>
              {b}
            </li>
          ))}
        </ul>
        <p className="font-body text-white/75 text-sm leading-[1.7] mb-6">
          No medical or science background needed. Just your passion for change.
        </p>
        <dl className="flex flex-wrap gap-x-10 gap-y-3 mb-7">
          <div>
            <dt className="font-body text-white/60 text-xs mb-1">Applications close</dt>
            <dd className="font-header font-semibold text-yellow text-base">1 January 2027</dd>
          </div>
          <div>
            <dt className="font-body text-white/60 text-xs mb-1">Course starts</dt>
            <dd className="font-header font-semibold text-white text-base">4 January 2027</dd>
          </div>
        </dl>
        <Button href={APPLY_URL} variant="yellow" external>Apply Now</Button>
      </div>
      <Image
        src={POSTER.src}
        alt={POSTER.alt}
        width={1080}
        height={1350}
        sizes="(max-width: 768px) 100vw, 300px"
        className="w-full max-w-[360px] md:max-w-none h-auto rounded-2xl justify-self-center"
      />
    </div>
  );
}
