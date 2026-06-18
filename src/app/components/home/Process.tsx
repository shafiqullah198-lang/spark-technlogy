import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Search, Lightbulb, Paintbrush, Code, TestTube, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We dive deep into understanding your business, goals, and target audience to create the perfect strategy.",
    icon: Search,
    color: "from-blue-500 to-cyan-500"
  },
  {
    number: "02",
    title: "Strategy",
    description: "Crafting a comprehensive roadmap with clear objectives, timelines, and success metrics.",
    icon: Lightbulb,
    color: "from-purple-500 to-pink-500"
  },
  {
    number: "03",
    title: "Design",
    description: "Creating stunning, user-centered designs that align with your brand and captivate your audience.",
    icon: Paintbrush,
    color: "from-green-500 to-emerald-500"
  },
  {
    number: "04",
    title: "Development",
    description: "Building robust, scalable solutions using cutting-edge technologies and best practices.",
    icon: Code,
    color: "from-orange-500 to-red-500"
  },
  {
    number: "05",
    title: "Testing",
    description: "Rigorous quality assurance to ensure flawless performance across all devices and scenarios.",
    icon: TestTube,
    color: "from-indigo-500 to-purple-500"
  },
  {
    number: "06",
    title: "Launch",
    description: "Strategic deployment with ongoing monitoring and support to ensure a successful launch.",
    icon: Rocket,
    color: "from-teal-500 to-cyan-500"
  },
];

export function Process() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={ref} className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div ref={containerRef} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mb-6"
          >
            <span className="text-[#2563EB] font-medium">Our Process</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-6">
            How We Work
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven methodology that transforms ideas into successful digital products.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 hidden lg:block transform -translate-x-1/2" />

          <div className="space-y-24">
            {steps.map((step, index) => (
              <TimelineStep
                key={step.number}
                step={step}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineStep({ step, index, isInView }: { step: any; index: number; isInView: boolean }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.15,
        type: "spring",
        stiffness: 80
      }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
        isEven ? "" : "lg:flex-row-reverse"
      }`}
    >
      {/* Content */}
      <div className={`${isEven ? "lg:text-right lg:pr-16" : "lg:pl-16 lg:col-start-2"}`}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-block"
        >
          <span className={`text-6xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
            {step.number}
          </span>
        </motion.div>

        <h3 className="text-3xl font-bold text-[#0F172A] mb-4 mt-4">
          {step.title}
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed">
          {step.description}
        </p>
      </div>

      {/* Icon Card */}
      <div className={`${isEven ? "lg:pl-16" : "lg:pr-16 lg:col-start-1 lg:row-start-1"} flex ${isEven ? "justify-start" : "lg:justify-end"}`}>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="relative group"
        >
          {/* Glow */}
          <div className={`absolute -inset-4 bg-gradient-to-r ${step.color} rounded-3xl opacity-20 group-hover:opacity-40 blur-2xl transition-all duration-500`} />

          {/* Card */}
          <div className={`relative w-32 h-32 bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center shadow-2xl`}>
            <step.icon className="w-16 h-16 text-white" />
          </div>

          {/* Timeline Dot (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-blue-500 rounded-full" 
            style={{ 
              [isEven ? 'right' : 'left']: '-3.5rem'
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
