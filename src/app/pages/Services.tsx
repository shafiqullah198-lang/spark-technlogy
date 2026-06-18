import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { 
  Globe, 
  Database, 
  Code2, 
  Megaphone, 
  Palette, 
  Sparkles, 
  Layout,
  CheckCircle2
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Create stunning, high-performance websites that captivate your audience and drive conversions.",
    color: "from-blue-500 to-cyan-500",
    features: [
      "Responsive Design",
      "SEO Optimization",
      "Fast Loading Speed",
      "Content Management",
      "E-commerce Integration",
      "Custom Functionality"
    ],
    benefits: [
      "Increase online visibility",
      "Enhance user experience",
      "Boost conversion rates",
      "Build brand credibility"
    ]
  },
  {
    icon: Database,
    title: "ERP Solutions",
    description: "Comprehensive enterprise resource planning systems tailored to streamline your business operations.",
    color: "from-purple-500 to-pink-500",
    features: [
      "Financial Management",
      "Inventory Control",
      "CRM Integration",
      "HR & Payroll",
      "Analytics Dashboard",
      "Mobile Access"
    ],
    benefits: [
      "Automate workflows",
      "Improve decision-making",
      "Reduce operational costs",
      "Enhance productivity"
    ]
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Bespoke software solutions built to solve your unique business challenges and requirements.",
    color: "from-green-500 to-emerald-500",
    features: [
      "Custom Architecture",
      "Scalable Solutions",
      "API Integration",
      "Cloud Deployment",
      "Security Features",
      "Maintenance Support"
    ],
    benefits: [
      "Perfect fit for your needs",
      "Competitive advantage",
      "Long-term cost savings",
      "Full ownership"
    ]
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    description: "Strategic campaigns that grow your brand presence and engage your target audience effectively.",
    color: "from-orange-500 to-red-500",
    features: [
      "Content Strategy",
      "Platform Management",
      "Paid Advertising",
      "Analytics & Reporting",
      "Community Engagement",
      "Influencer Outreach"
    ],
    benefits: [
      "Increase brand awareness",
      "Generate quality leads",
      "Build loyal community",
      "Track ROI effectively"
    ]
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Stunning visual designs that capture attention and effectively communicate your brand message.",
    color: "from-indigo-500 to-purple-500",
    features: [
      "Logo Design",
      "Brand Identity",
      "Marketing Materials",
      "Social Media Graphics",
      "Print Design",
      "Packaging Design"
    ],
    benefits: [
      "Stand out from competitors",
      "Professional appearance",
      "Consistent branding",
      "Memorable visuals"
    ]
  },
  {
    icon: Sparkles,
    title: "Branding",
    description: "Complete brand identity solutions that make your business unforgettable in the marketplace.",
    color: "from-pink-500 to-rose-500",
    features: [
      "Brand Strategy",
      "Visual Identity",
      "Brand Guidelines",
      "Messaging Framework",
      "Brand Positioning",
      "Market Research"
    ],
    benefits: [
      "Clear brand identity",
      "Customer recognition",
      "Market differentiation",
      "Emotional connection"
    ]
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    description: "User-centered design that creates delightful, intuitive experiences for your digital products.",
    color: "from-teal-500 to-cyan-500",
    features: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
      "Design Systems",
      "Accessibility"
    ],
    benefits: [
      "Enhanced user satisfaction",
      "Higher engagement",
      "Reduced support costs",
      "Increased conversions"
    ]
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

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
              <span className="text-[#2563EB] font-medium">Our Services</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold text-[#0F172A] mb-6">
              Premium Digital<br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
                Solutions & Services
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive technology services designed to transform your business 
              and drive sustainable growth in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section ref={ref} className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-32">
            {services.map((service, index) => (
              <ServiceDetail 
                key={service.title} 
                service={service} 
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceDetail({ service, index, isInView }: any) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      className="grid lg:grid-cols-2 gap-12 items-center"
    >
      {/* Content */}
      <div className={isEven ? "" : "lg:order-2"}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${service.color} rounded-3xl mb-6 shadow-2xl`}
        >
          <service.icon className="w-10 h-10 text-white" />
        </motion.div>

        <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
          {service.title}
        </h2>

        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          {service.description}
        </p>

        <div className="space-y-8">
          {/* Features */}
          <div>
            <h3 className="text-2xl font-bold text-[#0F172A] mb-4">Key Features</h3>
            <div className="grid grid-cols-2 gap-3">
              {service.features.map((feature: string) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle2 className={`w-5 h-5 text-[#2563EB] flex-shrink-0`} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Card */}
      <div className={isEven ? "" : "lg:order-1"}>
        <motion.div
          whileHover={{ y: -10 }}
          className="relative group"
        >
          <div className={`absolute -inset-4 bg-gradient-to-r ${service.color} rounded-3xl opacity-20 group-hover:opacity-30 blur-2xl transition-all duration-500`} />
          
          <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 shadow-2xl border border-gray-100">
            <h3 className="text-3xl font-bold text-[#0F172A] mb-6">Benefits</h3>
            <div className="space-y-4">
              {service.benefits.map((benefit: string, i: number) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 + i * 0.1 }}
                  className={`flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r ${service.color} bg-opacity-5 hover:bg-opacity-10 transition-all`}
                >
                  <div className={`w-8 h-8 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center flex-shrink-0 mt-1`}>
                    <span className="text-white font-bold">{i + 1}</span>
                  </div>
                  <p className="text-gray-700 text-lg">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
