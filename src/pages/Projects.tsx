import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import cyberoctetThumb from "@/assets/cyberoctet-thumb.png";
import smarthomesThumb from "@/assets/smarthomes-thumb.png";
import azingoThumb from "@/assets/azingo-thumb.png";
import papakremsThumb from "@/assets/papakremspizza-thumb.png";
import iddecThumb from "@/assets/iddec-thumb.png";

const Projects = () => {
  const projects = [
    {
      title: "CyberoctetGH",
      description: "Ethical Hacking Security Solutions & Training",
      url: "http://cyberoctetgh.com/",
      image: cyberoctetThumb,
    },
    {
      title: "SmartHomesGH",
      description: "Expert home automation solutions",
      url: "http://smarthomesgh.com/",
      image: smarthomesThumb,
    },
    {
      title: "Azingo Furniture GH",
      description: "Quality furniture solutions",
      url: "http://azingofurnituregh.com/",
      image: azingoThumb,
    },
    {
      title: "Papa Krems Pizza",
      description: "Premium local and imported ingredients",
      url: "http://papakremspizza.com/",
      image: papakremsThumb,
    },
    {
      title: "IDDEC Group",
      description: "Water, food production, construction & real estate",
      url: "http://iddecgroup.com/",
      image: iddecThumb,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 md:mb-16 animate-fade-in">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                My <span className="text-primary">Projects</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
                A showcase of websites I've built for clients across various industries
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div key={project.title} style={{ animationDelay: `${index * 0.1}s` }}>
                  <ProjectCard {...project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
