import Image from "next/image";
import { IconGithub, IconLinkedin, IconArrowUpRight, IconDownload, IconPin } from "@/components/icons";

export function Hero() {
  return (
    <section id="home" className="intro">
      <div className="intro-inner mx-auto max-w-6xl px-5 md:px-8">
        <div className="intro-copy">
          <p className="role">AI researcher &amp; software engineer</p>
          <h1>Ruthvik Reddy<br /><span>Veerannagari</span></h1>
          <p className="bio">
            I build machine learning models and full-stack applications.
            At IIIT Naya Raipur, I studied how connected vehicles can share radio spectrum using graph learning.
          </p>
          <div className="intro-actions">
            <a href="#projects">Explore projects <span aria-hidden="true">↓</span></a>
            <a href="/Ruthvik_Resume.pdf" download><IconDownload className="size-4" /> Résumé</a>
          </div>
          <div className="intro-social">
            <a href="https://github.com/ruthvikreddyv" aria-label="GitHub"><IconGithub className="size-5" /></a>
            <a href="https://linkedin.com/in/ruthvikreddyv" aria-label="LinkedIn"><IconLinkedin className="size-5" /></a>
            <a href="#publications">Publications <IconArrowUpRight className="size-4" /></a>
          </div>
        </div>
        <figure className="portrait">
          <div className="portrait-back" />
          <div className="portrait-photo">
            <Image src="/profile.jpg" alt="Ruthvik Reddy Veerannagari" fill priority
              sizes="(min-width: 800px) 380px, 65vw" className="object-cover object-top" />
          </div>
          <div className="orbit" aria-hidden="true"><i /><i /></div>
          <figcaption><IconPin className="size-4" /> Hyderabad, India</figcaption>
        </figure>
      </div>
    </section>
  );
}
