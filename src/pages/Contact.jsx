import { HiChevronRight } from 'react-icons/hi';
import { IoMail, IoCall, IoLocation, IoLogoInstagram, IoLogoTwitter, IoLogoYoutube } from 'react-icons/io5';
import data from '../dummydata.json';
import './Contact.css';

const iconMap = {
  IoMail,
  IoCall,
  IoLocation,
  IoLogoInstagram,
  IoLogoTwitter,
  IoLogoYoutube
};

export default function Contact() {
  const { methods, social, support } = data.contact;

  return (
    <div className="contact-page page-enter" id="page-contact">
      <div className="contact-page__header">
        <h1 className="contact-page__title">Contact Us</h1>
        <p className="contact-page__subtitle">We're here to help with your fitness journey</p>
      </div>

      <div className="contact-section glass animate-fade-in-up stagger-1">
        <h2 className="contact-section__title">Get in Touch</h2>
        {methods.map((method, i) => {
          const Icon = iconMap[method.icon];
          return (
            <div className="contact-row" key={i}>
              <div className="contact-row__left">
                <div className="contact-row__icon" style={{ background: method.bg, color: method.color }}>
                  {Icon && <Icon />}
                </div>
                <div className="contact-row__info">
                  <span className="contact-row__title">{method.title}</span>
                  <span className="contact-row__value">{method.value}</span>
                </div>
              </div>
              <HiChevronRight className="contact-row__chevron" />
            </div>
          );
        })}
      </div>

      <div className="contact-section glass animate-fade-in-up stagger-2">
        <h2 className="contact-section__title">Follow Us</h2>
        {social.map((item, i) => {
          const Icon = iconMap[item.icon];
          return (
            <div className="contact-row" key={i}>
              <div className="contact-row__left">
                <div className="contact-row__icon" style={{ background: item.bg, color: item.color }}>
                  {Icon && <Icon />}
                </div>
                <div className="contact-row__info">
                  <span className="contact-row__title">{item.platform}</span>
                  <span className="contact-row__value">{item.handle}</span>
                </div>
              </div>
              <HiChevronRight className="contact-row__chevron" />
            </div>
          );
        })}
      </div>

      <div className="contact-support-card glass animate-fade-in-up stagger-3">
        <div className="contact-support-card__title">Support Hours</div>
        <div className="contact-support-card__desc">
          {support.hours}<br />
          Average Response Time: <span className="contact-support-card__bold">{support.avgResponse}</span>
        </div>
      </div>
    </div>
  );
}
