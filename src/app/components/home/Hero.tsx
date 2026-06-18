import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router";
import { useRef, useState, useEffect } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package, 
  ShoppingCart,
  Activity,
  Calendar
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, LineChart, Line, BarChart, Bar } from "recharts";

const chartData = [
  { name: 'Jan', value: 400, revenue: 2400 },
  { name: 'Feb', value: 300, revenue: 1398 },
  { name: 'Mar', value: 600, revenue: 9800 },
  { name: 'Apr', value: 800, revenue: 3908 },
  { name: 'May', value: 500, revenue: 4800 },
  { name: 'Jun', value: 900, revenue: 3800 },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/30 pt-20">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-30" />

      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center"
      >
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mb-6"
          >
            <span className="text-[#2563EB] font-medium">Premium Technology Solutions</span>
          </motion.div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-[#0F172A] mb-6 leading-tight">
            Building Technology<br />
            That Powers<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Business Growth
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10">
            We create websites, ERP systems, digital solutions, marketing campaigns, 
            and branding experiences that help businesses scale.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white rounded-xl font-medium text-lg shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all"
              >
                Start Your Project
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#2563EB] rounded-xl font-medium text-lg shadow-xl hover:shadow-2xl transition-all border-2 border-[#2563EB]/20"
              >
                Book Free Consultation
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* 3D ERP Dashboard */}
        <motion.div
          style={{ 
            scale,
            rotateX: mousePosition.y * 0.5,
            rotateY: mousePosition.x * 0.5,
          }}
          className="perspective-[2000px] transform-style-3d"
        >
          <ERPDashboard scrollProgress={scrollYProgress} />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-[#2563EB] rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-[#2563EB] rounded-full" />
        </motion.div>
      </motion.div>
    </div>
  );
}

function ERPDashboard({ scrollProgress }: { scrollProgress: any }) {
  const cards = [
    { 
      id: 1, 
      title: "Revenue Analytics", 
      icon: DollarSign, 
      value: "$124,563", 
      change: "+12.5%",
      chart: "area",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      id: 2, 
      title: "Active Users", 
      icon: Users, 
      value: "8,549", 
      change: "+8.2%",
      chart: "line",
      color: "from-purple-500 to-pink-500"
    },
    { 
      id: 3, 
      title: "Sales Performance", 
      icon: TrendingUp, 
      value: "94.8%", 
      change: "+5.1%",
      chart: "bar",
      color: "from-green-500 to-emerald-500"
    },
    { 
      id: 4, 
      title: "Inventory Status", 
      icon: Package, 
      value: "1,234", 
      change: "-2.4%",
      chart: "area",
      color: "from-orange-500 to-red-500"
    },
    { 
      id: 5, 
      title: "Orders Today", 
      icon: ShoppingCart, 
      value: "156", 
      change: "+15.3%",
      chart: "line",
      color: "from-indigo-500 to-blue-500"
    },
    { 
      id: 6, 
      title: "System Health", 
      icon: Activity, 
      value: "99.9%", 
      change: "+0.1%",
      chart: "bar",
      color: "from-teal-500 to-cyan-500"
    },
  ];

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
      >
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            variants={{
              hidden: { opacity: 0, y: 50, rotateX: -15 },
              visible: { 
                opacity: 1, 
                y: 0, 
                rotateX: 0,
                transition: {
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  delay: index * 0.1
                }
              }
            }}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              rotateX: 5,
              transition: { duration: 0.3 }
            }}
            className="transform-style-3d"
          >
            <div className="relative group">
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${card.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`} />
              
              {/* Card */}
              <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-100 hover:shadow-3xl transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-sm font-medium ${card.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {card.change}
                  </span>
                </div>

                <h3 className="text-gray-600 text-sm font-medium mb-2">{card.title}</h3>
                <p className="text-3xl font-bold text-[#0F172A] mb-4">{card.value}</p>

                {/* Mini Chart */}
                <div className="h-16 -mx-2">
                  <ResponsiveContainer width="100%" height="100%">
                    {card.chart === "area" && (
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id={`gradient-${card.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#2563EB" 
                          fill={`url(#gradient-${card.id})`}
                          strokeWidth={2}
                        />
                      </AreaChart>
                    )}
                    {card.chart === "line" && (
                      <LineChart data={chartData}>
                        <Line 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="#06B6D4" 
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    )}
                    {card.chart === "bar" && (
                      <BarChart data={chartData}>
                        <Bar dataKey="value" fill="#2563EB" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
