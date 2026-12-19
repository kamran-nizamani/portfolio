import PageFrame from './PageFrame';
import Contact from '../components/Contact';
import Glyph from '../components/Glyph';

export default function Apply() {
  return (
    <PageFrame
      name="Apply"
      className="apply-page"
      title={<>Work <em>with me.</em></>}
      description="I’d like to hear about the team, the problem you’re working on and where I could help."
    >
      <div className="shell apply-introduction" data-depth-card="contact">
        <div className="apply-availability">
          <span className="availability-dot" aria-hidden="true" />
          Open to internships &amp; collaborations
        </div>
        <p>
          Choose a template, add the details, then review and send the draft
          from your email app.
        </p>
        <div className="apply-context" aria-label="Opportunity context">
          <span><Glyph name="code" size={18} /> Full-stack development &amp; AI</span>
          <span><Glyph name="pin" size={18} /> Sukkur, Pakistan · Open to remote opportunities</span>
        </div>
      </div>
      <Contact />
    </PageFrame>
  );
}
