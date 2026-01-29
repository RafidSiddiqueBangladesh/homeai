import { motion } from 'framer-motion';
import { Upload, Cpu, Box, Download } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Upload Your Input',
    description: 'Share your location, photos, floor plans, or sketches. Our system accepts multiple input formats.',
    details: ['Site photos', '2D floor plans', 'Hand sketches', 'CAD files'],
  },
  {
    number: '02',
    icon: Cpu,
    title: 'AI Processing',
    description: 'Our advanced AI analyzes your inputs and generates accurate 3D models with material recognition.',
    details: ['Wall detection', 'Structural analysis', 'Material mapping', 'Cost calculation'],
  },
  {
    number: '03',
    icon: Box,
    title: 'Customize Design',
    description: 'Use our interactive 3D editor to modify colors, materials, and finishes in real-time.',
    details: ['Change materials', 'Adjust colors', 'Swap textures', 'Preview instantly'],
  },
  {
    number: '04',
    icon: Download,
    title: 'Export & Build',
    description: 'Download your complete project package with 3D models, BOQ, and detailed cost estimates.',
    details: ['3D model files', 'PDF reports', 'Excel BOQ', 'Material lists'],
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-1/3 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-1/4 h-72 bg-teal/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative z-10 container-width">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold text-teal uppercase tracking-wider">
            Simple Process
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            How It <span className="gradient-text-teal">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From upload to export in four simple steps. Our AI handles the complexity 
            while you focus on creativity.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Step Number Badge */}
                <div className="relative z-10 mb-6">
                  <div className="w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center mx-auto lg:mx-0">
                    <span className="font-display font-bold text-primary">{step.number}</span>
                  </div>
                </div>

                {/* Content Card */}
                <div className="glass-card p-6 h-full">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>

                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
                    {step.description}
                  </p>

                  <ul className="space-y-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
