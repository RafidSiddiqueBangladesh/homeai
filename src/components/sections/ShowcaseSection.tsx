import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, RotateCcw } from 'lucide-react';

const ShowcaseSection = () => {
  return (
    <section className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="container-width">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Live Preview
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Interactive <span className="gradient-text">3D Studio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience our powerful 3D editor. Rotate, zoom, and customize every detail of your design.
          </p>
        </motion.div>

        {/* 3D Viewer Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="glass-card p-2 md:p-4">
            {/* Viewer Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-sm text-muted-foreground">Modern Villa Project</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <RotateCcw className="w-4 h-4 text-muted-foreground" />
                </button>
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Maximize2 className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Viewer Content */}
            <div className="relative aspect-video bg-gradient-to-br from-secondary to-background rounded-lg overflow-hidden">
              {/* 3D Placeholder with animated grid */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                      linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    perspective: '1000px',
                    transform: 'rotateX(60deg)',
                  }}
                />
                
                {/* 3D Building Placeholder */}
                <motion.div
                  animate={{ rotateY: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="relative w-48 h-48 md:w-64 md:h-64"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Main Building */}
                  <div className="absolute inset-0 flex items-end justify-center">
                    <div className="w-32 h-40 md:w-40 md:h-48 bg-gradient-to-t from-muted to-secondary border border-primary/20 rounded-t-lg shadow-2xl">
                      {/* Windows */}
                      <div className="grid grid-cols-3 gap-2 p-4 pt-6">
                        {[...Array(9)].map((_, i) => (
                          <div 
                            key={i} 
                            className="aspect-[3/4] bg-primary/20 rounded-sm"
                          />
                        ))}
                      </div>
                      {/* Door */}
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-10 md:w-8 md:h-12 bg-primary/30 rounded-t-lg" />
                    </div>
                  </div>
                </motion.div>

                {/* Overlay Instructions */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
                  <p className="text-sm text-muted-foreground">
                    Drag to rotate • Scroll to zoom
                  </p>
                </div>
              </div>

              {/* Side Panel */}
              <div className="absolute top-4 right-4 w-48 glass-card p-3 hidden md:block">
                <h4 className="text-xs font-semibold text-foreground mb-3">Materials</h4>
                <div className="space-y-2">
                  {[
                    { name: 'Exterior Wall', color: 'bg-slate-400' },
                    { name: 'Roof', color: 'bg-amber-700' },
                    { name: 'Windows', color: 'bg-sky-400' },
                    { name: 'Door', color: 'bg-amber-900' },
                  ].map((material) => (
                    <div key={material.name} className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded ${material.color}`} />
                      <span className="text-xs text-muted-foreground">{material.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Controls */}
              <div className="absolute bottom-4 left-4 flex gap-2">
                <button className="glass-card p-2 hover:bg-secondary/80 transition-colors">
                  <ChevronLeft className="w-4 h-4 text-foreground" />
                </button>
                <button className="glass-card p-2 hover:bg-secondary/80 transition-colors">
                  <ChevronRight className="w-4 h-4 text-foreground" />
                </button>
              </div>
            </div>

            {/* Viewer Footer */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-border mt-2">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-xs text-muted-foreground">Total Area</span>
                  <p className="text-sm font-medium text-foreground">4,200 sqft</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div>
                  <span className="text-xs text-muted-foreground">Floors</span>
                  <p className="text-sm font-medium text-foreground">2 Levels</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div>
                  <span className="text-xs text-muted-foreground">Rooms</span>
                  <p className="text-sm font-medium text-foreground">8 Rooms</p>
                </div>
              </div>
              <button className="btn-primary text-sm py-2">
                Export Model
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
