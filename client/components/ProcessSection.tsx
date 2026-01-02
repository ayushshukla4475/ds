export default function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "System & Threat Analysis",
      description: "Deep dive into your architecture, identify attack vectors, and assess risk factors",
    },
    {
      number: "02",
      title: "Architecture Blueprint",
      description: "Design secure, scalable infrastructure with defense mechanisms baked in",
    },
    {
      number: "03",
      title: "Secure Implementation",
      description: "Code production systems following security best practices and design patterns",
    },
    {
      number: "04",
      title: "Testing & Hardening",
      description: "Comprehensive testing, penetration testing, and vulnerability remediation",
    },
    {
      number: "05",
      title: "Deployment Readiness",
      description: "CI/CD pipelines, monitoring, incident response, and operations handoff",
    },
  ];

  return (
    <section id="how-we-work" className="bg-devnsecure-charcoal py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="fade-in text-devnsecure-white mb-4">
            How DevNSecure Works
          </h2>
          <p className="fade-in text-gray-400 text-lg max-w-2xl mx-auto">
            A proven process for building systems that scale securely
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {steps.map((step, index) => (
            <div
              key={index}
              className="border-l border-devnsecure-teal/30 pl-8 md:pl-12 py-12 last:pb-0 relative"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Timeline Dot */}
              <div className="absolute -left-3 top-12 w-6 h-6 bg-devnsecure-teal rounded-full border-4 border-devnsecure-charcoal"></div>

              {/* Step Number */}
              <div className="text-devnsecure-teal font-bold text-2xl font-mono mb-2">
                {step.number}
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-semibold text-devnsecure-white mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-base leading-relaxed max-w-2xl">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
