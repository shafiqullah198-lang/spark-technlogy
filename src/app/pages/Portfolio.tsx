import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ExternalLink, Code2 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const projects = [
  {
    title: "Corporate Website Redesign",
    category: "Web Development",
    description: "Complete redesign of a Fortune 500 company's corporate website, resulting in 150% increase in user engagement.",
    image: "https://images.unsplash.com/photo-1697292859724-0d2501966448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzgxNzc0MjY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    results: ["150% increase in engagement", "40% faster page load", "95% user satisfaction"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Development",
    description: "Secure and intuitive mobile banking application serving over 100,000 active users daily.",
    image: "https://images.unsplash.com/photo-1581287053822-fd7bf4f4bfec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzgxNjM1NzM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    technologies: ["React Native", "Node.js", "MongoDB", "AWS"],
    results: ["100K+ active users", "4.8 star rating", "99.9% uptime"],
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Business Analytics Dashboard",
    category: "ERP Solution",
    description: "Real-time analytics dashboard providing actionable insights for C-level executives.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzgxNTkxNzkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    technologies: ["Vue.js", "Python", "PostgreSQL", "D3.js"],
    results: ["Real-time data processing", "30% faster decisions", "Enhanced visibility"],
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "High-performance e-commerce platform processing over $1M in monthly transactions.",
    image: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc4MTc3NDI2OXww&ixlib=rb-4.1.0&q=80&w=1080",
    technologies: ["Shopify", "React", "GraphQL", "Stripe"],
    results: ["$1M+ monthly sales", "200% revenue growth", "15K+ products"],
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Healthcare Management System",
    category: "Custom Software",
    description: "HIPAA-compliant patient management system for multi-location healthcare provider.",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2Z0d2FyZSUyMGFwcGxpY2F0aW9ufGVufDF8fHx8MTc4MTc3NDI2OXww&ixlib=rb-4.1.0&q=80&w=1080",
    technologies: ["Angular", "Java", "MySQL", "Docker"],
    results: ["HIPAA compliant", "50K+ patient records", "Zero security incidents"],
    color: "from-indigo-500 to-purple-500"
  },
  {
    title: "Brand Identity Suite",
    category: "Branding & Design",
    description: "Complete brand identity redesign including logo, guidelines, and marketing materials.",
    image: "https://images.unsplash.com/photo-1764429612824-76b4a677556a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGJyYW5kaW5nJTIwZGVzaWdufGVufDF8fHx8MTc4MTYzMDYwNHww&ixlib=rb-4.1.0&q=80&w=1080",
    technologies: ["Adobe Creative Suite", "Figma", "Illustrator"],
    results: ["40% brand recognition", "Consistent identity", "Award-winning design"],
    color: "from-pink-500 to-rose-500"
  },
];

const categories = ["All", "Web Development", "Mobile Development", "ERP Solution", "Custom Software", "Branding & Design"];

export function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mb-6"
            >
              <span className="text-[#2563EB] font-medium">Our Portfolio</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold text-[#0F172A] mb-6">
              Our Work<br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
                Speaks For Itself
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Explore our portfolio of successful projects that have helped businesses 
              achieve their digital transformation goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-lg shadow-blue-500/30"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section ref={ref} className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative">
                  {/* Glow */}
                  <div className={`absolute -inset-4 bg-gradient-to-r ${project.color} rounded-3xl opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`} />
                  
                  {/* Card */}
                  <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all">
                    {/* Image */}
                    <div className="relative h-80 overflow-hidden">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-80 object-cover"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      
                      {/* Category Badge */}
                      <div className="absolute top-6 left-6">
                        <span className={`px-4 py-2 bg-gradient-to-r ${project.color} text-white rounded-full text-sm font-medium shadow-lg`}>
                          {project.category}
                        </span>
                      </div>

                      {/* Overlay Icons */}
                      <div className="absolute bottom-6 right-6 flex gap-3">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
                        >
                          <ExternalLink size={20} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
                        >
                          <Code2 size={20} />
                        </motion.button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <h3 className="text-3xl font-bold text-[#0F172A] mb-4">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="mb-6">
                        <p className="text-sm font-medium text-gray-500 mb-3">Technologies Used</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Results */}
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-3">Key Results</p>
                        <div className="space-y-2">
                          {project.results.map((result) => (
                            <div key={result} className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 bg-gradient-to-r ${project.color} rounded-full`} />
                              <span className="text-gray-700 text-sm">{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
