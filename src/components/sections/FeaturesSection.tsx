import { motion } from 'framer-motion';
import { 
  Camera, 
  Layers, 
  Palette, 
  Calculator, 
  Cloud, 
  FileText,
  ArrowRight
} from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: 'Image to 3D Model',
    description: 'Upload photos of any building and our AI instantly generates accurate 3D models with wall detection, windows, doors, and roofing.',
    color: 'primary',
    badge: 'Most Popular',
  },
  {
    icon: Layers,
    title: '2D to 3D Conversion',
    description: 'Transform floor plans, hand-drawn sketches, or CAD files into fully rendered 3D architectural models.',
    color: 'teal',
  },
  {
    icon: Palette,
    title: 'Interactive 3D Editor',
    description: 'Customize every detail - change wall colors, swap materials, adjust textures, and see real-time 3D previews.',
    color: 'primary',
  },
  {
    icon: Calculator,
    title: 'Smart Cost Estimation',
    description: 'Get accurate construction costs based on location, materials, and labor rates with detailed breakdowns.',
    color: 'teal',
  },
  {
    icon: Cloud,
    title: 'Climate-Aware Design',
    description: 'Receive intelligent suggestions based on local climate, earthquake zones, and building codes.',
    color: 'primary',
  },
  {
    icon: FileText,
    title: 'BOQ & Reports',
    description: 'Generate comprehensive Bill of Quantities, material lists, timelines, and export to PDF or Excel.',
    color: 'teal',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const FeaturesSection = () => {
  return (
    <section id="features" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-background to-background" />
      
      <div className="relative z-10 container-width">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Powerful Features
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Everything You Need to
            <br />
            <span className="gradient-text">Design & Estimate</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From concept to cost estimation, our AI-powered platform streamlines every step 
            of your architectural design process.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group glass-card-hover p-6 relative"
            >
              {feature.badge && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-primary/20 border border-primary/30 rounded-full">
                  <span className="text-xs font-medium text-primary">{feature.badge}</span>
                </div>
              )}
              
              <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${
                feature.color === 'primary' 
                  ? 'bg-primary/10 text-primary' 
                  : 'bg-teal/10 text-teal'
              }`}>
                <feature.icon className="w-6 h-6" />
              </div>
              
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {feature.description}
              </p>
              
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
