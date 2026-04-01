import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineering Intern</h4>
                <h5>TechCirkle</h5>
              </div>
              <h3>2025–26</h3>
            </div>
            <p>
              Designed and deployed production-ready LLM-powered systems for
              intelligent document retrieval using RAG pipelines and
              embedding-based vector search. Implemented prompt optimization and
              latency-aware inference workflows, improving contextual response
              accuracy and reducing inference latency across enterprise use cases.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE Intern — Event-Driven Analytics</h4>
                <h5>OrganicOrbits</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Architected a scalable event-driven analytics and monitoring system
              to track product usage, API performance, and reliability metrics in
              real time. Built queue-based event streaming pipelines and a
              real-time analytics pipeline analyzing system latency distributions
              (p95), enabling real-time observability and reducing debugging
              turnaround time at scale.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
