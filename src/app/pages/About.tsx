import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Target, Eye, Award, Users2, TrendingUp, Lightbulb } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for perfection in every project, delivering solutions that exceed expectations.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Constantly exploring new technologies and methodologies to stay ahead of the curve.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Users2,
      title: "Collaboration",
      description: "Working closely with clients as partners to achieve shared success.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: TrendingUp,
      title: "Growth",
      description: "Committed to continuous learning and helping our clients scale their businesses.",
      color: "from-orange-500 to-red-500"
    },
  ];

  const milestones = [
    { year: "2021", title: "Company Founded", description: "Spark Technology was established with a vision to transform businesses through technology." },
    { year: "2022", title: "First 25 Clients", description: "Reached our first major milestone, serving 25 satisfied clients across various industries." },
    { year: "2023", title: "Team Expansion", description: "Grew our team to 15+ talented professionals to better serve our growing client base." },
    { year: "2024", title: "50+ Projects", description: "Successfully delivered over 50 complex projects, earning industry recognition." },
    { year: "2026", title: "Industry Leader", description: "Established as a trusted technology partner with 100+ successful projects." },
  ];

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
              <span className="text-[#2563EB] font-medium">About Us</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold text-[#0F172A] mb-6">
              Building The Future<br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
                One Project At A Time
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              We're a team of passionate technologists, designers, and strategists committed 
              to delivering world-class digital solutions that drive business growth and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-10 blur-2xl transition-all duration-500" />
                <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-4xl font-bold text-[#0F172A] mb-4">Our Mission</h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    To empower businesses with innovative technology solutions that drive growth, 
                    enhance efficiency, and create lasting value. We believe in building partnerships, 
                    not just delivering projects.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-10 blur-2xl transition-all duration-500" />
                <div className="relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-4xl font-bold text-[#0F172A] mb-4">Our Vision</h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    To become the most trusted technology partner for businesses worldwide, 
                    recognized for our commitment to excellence, innovation, and client success. 
                    We envision a future where technology seamlessly powers every business.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section ref={ref} className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-[#0F172A] mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our company culture.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative">
                  <div className={`absolute -inset-1 bg-gradient-to-r ${value.color} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
                  <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all">
                    <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6`}>
                      <value.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0F172A] mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-[#0F172A] mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">
              A timeline of growth, innovation, and success.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20"
                >
                  <div className="absolute left-4 w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100">
                    <span className="text-[#2563EB] font-bold text-2xl">{milestone.year}</span>
                    <h3 className="text-2xl font-bold text-[#0F172A] mt-2 mb-3">{milestone.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
