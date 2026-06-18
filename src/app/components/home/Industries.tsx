import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ShoppingBag, GraduationCap, Heart, Home, UtensilsCrossed, Rocket, Building2 } from "lucide-react";

const industries = [
  {
    icon: ShoppingBag,
    title: "Retail",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: GraduationCap,
    title: "Education",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Heart,
    title: "Healthcare",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Home,
    title: "Real Estate",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: Rocket,
    title: "Startups",
    color: "from-teal-500 to-cyan-500"
  },
  {
    icon: Building2,
    title: "Corporate",
    color: "from-pink-500 to-rose-500"
  },
];

export function Industries() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-32 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-30 -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30 -translate-y-1/2" />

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
            <span className="text-[#2563EB] font-medium">Industries We Serve</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-6">
            Trusted Across Industries
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Delivering tailored technology solutions to businesses across diverse sectors.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.1,
                transition: { duration: 0.2 }
              }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-2 bg-gradient-to-r ${industry.color} rounded-3xl opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500`} />

              {/* Card */}
              <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 flex flex-col items-center text-center h-full">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 bg-gradient-to-br ${industry.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
                >
                  <industry.icon className="w-10 h-10 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold text-[#0F172A]">
                  {industry.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
