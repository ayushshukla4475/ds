export default function SecuritySection() {
  const principles = [
    {
      number: "01",
      title: "Assume Breach Mentality",
      reality:
        "No system is unbreakable. Perimeter security eventually fails.",
      approach: [
        "Internal services never fully trust each other",
        "Sensitive actions require explicit verification",
        "Critical paths are isolated and monitored",
        "We assume attackers will get in — and design for minimal damage",
      ],
      misconception:
        "They design for prevention only, not containment.",
    },
    {
      number: "02",
      title: "Authentication ≠ Authorization",
      reality:
        "Identifying a user is easy. Controlling what they can do is hard.",
      approach: [
        "Roles and permissions are modeled explicitly",
        "Privileges are minimized by default",
        "Authorization rules are enforced at multiple layers",
        "Every request answers: 'Should this action be allowed — right now?'",
      ],
      misconception:
        "They rely on 'user roles' without modeling real-world behavior.",
    },
    {
      number: "03",
      title: "Data Protection By Design",
      reality:
        "Most breaches expose data, not servers.",
      approach: [
        "Sensitive data is isolated by purpose",
        "Encryption is applied where it matters, not everywhere",
        "Secrets are never hardcoded or casually accessible",
        "Data access paths are intentionally limited",
      ],
      misconception:
        "They encrypt everything but control nothing.",
    },
    {
      number: "04",
      title: "Observability Is A Security Tool",
      reality:
        "Attacks are rarely instant — they leave traces.",
      approach: [
        "Security-relevant events are logged deliberately",
        "Auth failures, privilege changes, and anomalies are tracked",
        "Logs are structured for investigation, not vanity metrics",
        "Monitoring is not just for uptime — it's for early detection",
      ],
      misconception:
        "They log for debugging, not for incident response.",
    },
    {
      number: "05",
      title: "Failure-Resistant System Design",
      reality:
        "Crashes, timeouts, and retries can become attack vectors.",
      approach: [
        "Rate limiting is intentional, not default",
        "Failures degrade safely",
        "Critical flows remain protected even under stress",
        "A system under load should become more restrictive, not weaker",
      ],
      misconception:
        "They test happy paths, not hostile ones.",
    },
  ];

  const practices = [
    "OWASP Top 10 (contextual application)",
    "Secure secrets handling",
    "Input validation & sanitization",
    "Token lifecycle management",
    "Abuse & rate-limit protection",
    "Audit logging",
  ];

  return (
    <section
      id="security"
      className="bg-[#0A0A0B] py-24 md:py-32 border-y border-[#1a1a1e]"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header - Very Important */}
        <div className="mb-20 max-w-3xl">
          <h2 className="fade-in text-devnsecure-white text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Security Is Not A Feature.
            <br />
            <span className="text-devnsecure-teal">It Is A Design Constraint.</span>
          </h2>
          <p className="fade-in text-gray-500 text-lg mt-6">
            Every system we build assumes hostile environments, untrusted networks, and inevitable failure.
          </p>
        </div>

        {/* The 5 Principles */}
        <div className="space-y-8 mb-20">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="bg-[#0F0F12] border border-[#1a1a1e] rounded-lg p-8 md:p-10"
              style={{
                animationDelay: `${index * 80}ms`,
              }}
            >
              {/* Number and Title */}
              <div className="flex items-start gap-6 mb-8">
                <div className="text-devnsecure-teal font-bold text-3xl font-mono flex-shrink-0 opacity-60">
                  {principle.number}
                </div>
                <h3 className="text-2xl font-bold text-devnsecure-white">
                  {principle.title}
                </h3>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                {/* Reality / Threat */}
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-gray-600 font-bold mb-3">
                    The Reality
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {principle.reality}
                  </p>
                </div>

                {/* How We Engineer It */}
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-gray-600 font-bold mb-3">
                    How We Engineer This
                  </h4>
                  <ul className="space-y-2">
                    {principle.approach.map((item, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start gap-3">
                        <span className="text-gray-700 mt-0.5 flex-shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* What Most Teams Get Wrong */}
              <div className="pt-6 border-t border-[#1a1a1e]">
                <p className="text-gray-500 text-sm italic">
                  <span className="font-semibold text-gray-600">Most teams:</span> {principle.misconception}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Security Practices - Supporting Section */}
        <div className="bg-[#0F0F12] border border-[#1a1a1e] rounded-lg p-8 md:p-10 mb-12">
          <h3 className="text-sm uppercase tracking-widest text-gray-600 font-bold mb-6">
            Supporting Practices
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {practices.map((practice, i) => (
              <div
                key={i}
                className="text-gray-400 text-sm flex items-start gap-2"
              >
                <span className="text-gray-700 mt-1.5">▪</span>
                <span>{practice}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Microcopy - The Power Move */}
        <div className="text-center mb-16 pt-8 border-t border-[#1a1a1e]">
          <p className="text-gray-500 text-lg italic font-light">
            Security is what remains when convenience is stripped away.
          </p>
        </div>

        {/* Who This Security Is For / Not For */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* This is for */}
          <div className="bg-[#0F0F12] border border-[#1a1a1e] rounded-lg p-8">
            <h4 className="text-sm uppercase tracking-widest text-gray-600 font-bold mb-5">
              This Approach Is For
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <span className="text-gray-700 mt-1">→</span>
                <span>Fintech platforms</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <span className="text-gray-700 mt-1">→</span>
                <span>SaaS handling sensitive data</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <span className="text-gray-700 mt-1">→</span>
                <span>Systems with real consequences</span>
              </li>
            </ul>
          </div>

          {/* Not for */}
          <div className="bg-[#0F0F12] border border-[#1a1a1e] rounded-lg p-8">
            <h4 className="text-sm uppercase tracking-widest text-gray-600 font-bold mb-5">
              This Approach Is Not For
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="mt-1">✗</span>
                <span>Marketing demos</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="mt-1">✗</span>
                <span>Disposable MVPs</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="mt-1">✗</span>
                <span>Teams seeking compliance-only security</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
