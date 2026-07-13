import { motion } from "motion/react";
import { Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import type { ReactNode } from "react";

interface Section {
  label: string;
  items: string[];
}

interface Social {
  url: string;
  icon: ReactNode;
  label: string;
}

const AboutContact: React.FC = () => {
  const sections: Section[] = [
    {
      label: "Capabilities",
      items: ["UI Design", "UX Research", "Wireframing", "UI Development (React/Next Js)"]
    },
    {
      label: "Recognition",
      items: ["Outstanding Performance", "Above & Beyond Award", "4+ Years Experience"]
    },
    {
      label: "Location",
      items: ["Noida", "Gurugram", "Bengaluru", "Lucknow", "Remote Available"]
    },
  ];

  const socials: Social[] = [
    {
      url: "https://www.linkedin.com/in/kavya-rajpoot-354587184/",
      icon: <Linkedin size={18} />,
      label: "LinkedIn",
    },
    {
      url: "tel:+916388441757",
      icon: <Phone size={18} />,
      label: "Instagram",
    },
    // {
    //   icon: <Twitter size={18} />,
    //   label: "Twitter",
    // },
  ];

  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto flex flex-col md:grid md:grid-cols-12 gap-16">
        <div className="md:col-span-7">
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-4 block">
            About
          </span>
          <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-8">
            Obsessed with the <span className="italic">finer details</span> of
            digital interaction.
          </h2>
          <div className="space-y-6 text-lg opacity-70 leading-relaxed max-w-2xl">
            <p>
              I am a multidisciplinary designer specializing in high-fidelity
              interface design and digital art direction. With over +4 years of
              experience, I've collaborated with industry leaders and disruptive
              startups to define new visual standards.
            </p>

            <p>
              My philosophy is simple: technology should be invisible. I strive
              to create experiences that feel intuitive, human, and timeless,
              removing all friction between the user and their intent.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-12">
            {sections.map((section) => (
              <div key={section.label}>
                <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-4">
                  {section.label}
                </span>

                <ul className="text-xs space-y-2 uppercase tracking-wide font-medium">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div
          id="contact"
          className="md:col-span-5 flex flex-col justify-center"
        >
          <div className="bg-white/5 border border-white/10 p-12 rounded-2xl relative overflow-hidden group">
            <motion.div
              className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <h3 className="text-3xl font-serif mb-8 italic">
              Have a vision? Let's build it.
            </h3>

            <div className="space-y-6">
              <a
                href="mailto:kavyauxdesigner@gmail.com"
                className="flex items-center justify-between p-4 bg-white text-black font-bold uppercase text-[10px] tracking-widest">
                Send an Email
                <Mail size={16} />
              </a>

              <div className="flex gap-4">
                {socials.map((social) => (
                  <a href={social.url}
                    key={social.label}
                    aria-label={social.label}
                    className="flex-1 flex items-center justify-center p-4 border border-white/10 hover:bg-white/10 transition-colors">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            {/* 
            <div className="mt-12">
              <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-2">
                Office Hours
              </span>
              <p className="text-xs font-mono">09:00 — 18:00 (GMT+0)</p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutContact;