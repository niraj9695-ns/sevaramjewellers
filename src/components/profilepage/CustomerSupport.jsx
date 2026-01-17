import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Mail,
  HelpCircle,
} from "lucide-react";
import "./CustomerSupport.css";

export default function CustomerSupport({ onBack }) {
  return (
    <div className="customer-support">
      <button className="ls-back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back
      </button>
      <h2 className="customer-support-title">Customer Support</h2>

      <div className="support-list">
        {/* Live Chat */}
        <div className="support-card">
          <div className="support-content">
            <div className="icon-wrapper">
              <MessageCircle className="support-icon" />
            </div>

            <div className="support-text">
              <h3>Live Chat</h3>
              <p>Chat with our support team in real-time</p>
              <button className="primary-btn">Start Chat</button>
            </div>
          </div>
        </div>

        {/* Phone Support */}
        <div className="support-card">
          <div className="support-content">
            <div className="icon-wrapper">
              <Phone className="support-icon" />
            </div>

            <div className="support-text">
              <h3>Phone Support</h3>
              <p>Call us: +1 (800) 123-4567</p>
              <span className="support-note">
                Available Mon–Fri, 9 AM – 6 PM EST
              </span>
            </div>
          </div>
        </div>

        {/* Email Support */}
        <div className="support-card">
          <div className="support-content">
            <div className="icon-wrapper">
              <Mail className="support-icon" />
            </div>

            <div className="support-text">
              <h3>Email Support</h3>
              <p>Send us an email: support@example.com</p>
              <span className="support-note">
                We'll respond within 24 hours
              </span>
            </div>
          </div>
        </div>

        {/* Help Center */}
        <div className="support-card">
          <div className="support-content">
            <div className="icon-wrapper">
              <HelpCircle className="support-icon" />
            </div>

            <div className="support-text">
              <h3>Help Center</h3>
              <p>Browse our FAQs and help articles</p>
              <button className="link-btn">Visit Help Center</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
