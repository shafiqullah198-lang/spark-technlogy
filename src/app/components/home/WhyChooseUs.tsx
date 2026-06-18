import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Users, Zap, Settings, Headphones, DollarSign, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Professional Team",
    description: "Expert developers, designers, and strategists dedicated to your success.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Agile development process ensuring timely project completion without compromising quality.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Settings,
    title: "Custom Solutions",
    description: "Tailored technology solutions designed specifically for your business needs.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "24/7 technical support and maintenance to keep your systems running smoothly.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Competitive pricing without hidden costs, delivering maximum value for your investment.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: TrendingUp,
    title: "Growth-Focused",
    description: "Scalable solutions built to grow with your business and adapt to future needs.",
    color: "from-teal-500 to-cyan-500"
  },
];

export function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(37,99,235,0.05),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.05),transparent_50%)]" />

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
            <span className="text-[#2563EB] font-medium">Why Choose Us</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-6">
            Built For Your Success
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine expertise, innovation, and dedication to deliver exceptional results that drive your business forward.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Animated Border */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500`} />

              {/* Card */}
              <div className="relative bg-white rounded-2xl p-8 h-full border border-gray-100 shadow-lg group-hover:shadow-2xl transition-all">
                {/* Animated Icon Background */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-white/20" />
                  <feature.icon className="w-8 h-8 text-white relative z-10" />
                </motion.div>

                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Indicator */}
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                  className={`h-1 bg-gradient-to-r ${feature.color} mt-6 rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
