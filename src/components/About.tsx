import { Code2, Palette, Zap, Globe } from "lucide-react";
import henryPortrait from "@/assets/henry-portrait.jpg";

const About = () => {
  const skills = [
    { icon: Globe, name: "Website Developer", color: "text-primary" },
    { icon: Palette, name: "Modern Design", color: "text-primary" },
  ];

  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 md:mb-16 animate-fade-in">
            About <span className="text-primary">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I specialize in front-end design and WordPress development, focusing on clean code, modern layouts, and smooth performance. My goal is to build websites that look great, perform well, and deliver real results for clients.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border hover:border-primary transition-all duration-300 hover:shadow-[var(--shadow-gold)] group animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <skill.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${skill.color} group-hover:scale-110 transition-transform`} />
                    <span className="font-medium text-sm sm:text-base">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="relative rounded-2xl overflow-hidden border-4 border-primary shadow-[var(--shadow-gold-lg)] group hover:shadow-[var(--shadow-gold-lg)] hover:scale-105 transition-all duration-500">
                <img
                  src={henryPortrait}
                  alt="Henry Abakah - Web Developer"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="mt-6 text-center">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Henry Abakah</h3>
                <p className="text-primary font-medium text-sm sm:text-base">Website Developer</p>
                <p className="text-muted-foreground text-sm sm:text-base">Accra, Ghana</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
