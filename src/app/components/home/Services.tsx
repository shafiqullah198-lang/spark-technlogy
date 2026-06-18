import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { 
  Globe, 
  Database, 
  Code2, 
  Megaphone, 
  Palette, 
  Sparkles,
  Layout
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Beautiful, fast, and responsive websites that convert visitors into customers.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Database,
    title: "ERP Solutions",
    description: "Comprehensive enterprise resource planning systems tailored to your business needs.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Bespoke software solutions built to solve your unique business challenges.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    description: "Strategic campaigns that grow your brand and engage your audience.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Stunning visual designs that capture attention and communicate your message.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: Sparkles,
    title: "Branding",
    description: "Complete brand identity solutions that make your business unforgettable.",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    description: "User-centered design that creates delightful and intuitive experiences.",
    color: "from-teal-500 to-cyan-500"
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-32 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mb-6"
          >
            <span className="text-[#2563EB] font-medium">Our Services</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-6">
            Premium Digital Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology services designed to transform your business and drive growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${service.color} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />

              {/* Card */}
              <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Arrow */}
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  whileHover={{ x: 0, opacity: 1 }}
                  className="mt-6 flex items-center text-[#2563EB] font-medium"
                >
                  Learn More
                  <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
