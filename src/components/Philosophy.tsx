import { Compass, Cpu, HelpCircle, HeartHandshake, EyeOff } from 'lucide-react';

export default function Philosophy() {
  const tenets = [
    {
      icon: <EyeOff className="text-system-blue" size={24} />,
      title: 'Invisible Software',
      description: 'The best interface is the one that stays out of the way, allowing users to focus entirely on content and action.',
    },
    {
      icon: <Cpu className="text-system-blue" size={24} />,
      title: 'Performance & Optimization',
      description: 'Page speed and responsiveness are fundamental design principles. Speed is usability and trust combined.',
    },
    {
      icon: <HeartHandshake className="text-system-blue" size={24} />,
      title: 'Developer Empathy',
      description: 'Writing maintainable, type-safe code ensures long-term software health and smooth developer collaboration.',
    },
  ];

  return (
    <section id="philosophy" className="py-24 px-6 bg-surface-container-low border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-primary pl-6 max-w-2xl">
          <span className="font-mono text-xs text-system-blue uppercase tracking-widest font-bold">Guiding Tenets</span>
          <h2 className="font-sans text-4xl font-semibold tracking-tight text-primary mt-1">
            Philosophy
          </h2>
          <p className="text-secondary text-base mt-4 leading-relaxed">
            Design is not just what it looks like and feels like. Design is how it works. I believe in crafting software with intent, combining absolute cleanliness in visual structure with absolute robustness in the codebase.
          </p>
        </div>

        {/* Bento-like Layout of Tenets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tenets.map((tenet, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border border-border-subtle shadow-sm flex flex-col justify-between hover:shadow-md hover:scale-[1.01] transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="p-3 bg-surface-container-low rounded-xl w-fit">
                  {tenet.icon}
                </div>
                <h3 className="font-sans text-lg font-bold text-primary">
                  {tenet.title}
                </h3>
                <p className="font-sans text-xs text-secondary leading-relaxed">
                  {tenet.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-secondary/50">
                <Compass size={10} />
                Tenet {idx + 1} of 3
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
