import React, { useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  Menu, X, Phone, MapPin, ArrowRight, ShieldCheck, CarFront,
  Snowflake, BatteryCharging, CircleGauge, Paintbrush, Sparkles, Droplets,
  ClipboardCheck, Lightbulb, Settings2, Cog, Cpu, RefreshCw, Copy, KeyRound,
  ScanLine, Cable, Activity, Search, Gauge, BadgeCheck, DollarSign, Award
} from 'lucide-react';
import whatsappIcon from './whatsapp.svg';
import lakshmiEmblem from './lakshmi-motors-emblem.png';
import homeBanner from './home-banner.png';
import aboutBanner from './about-banner.png';
import contactBanner from './contact-banner.jpg';
import servicesPageBanner from './services-page-banner.jpg';
import galleryPageBanner from './gallery-page-banner.jpg';
import serviceCarImage from './service-images/car-services.jpg';
import serviceAcImage from './service-images/ac-service.jpg';
import serviceBatteryImage from './service-images/batteries.jpg';
import serviceTyreImage from './service-images/tyres-wheel-care.jpg';
import serviceBodyImage from './service-images/denting-painting.jpg';
import serviceDetailingImage from './service-images/detailing.jpg';
import serviceCleaningImage from './service-images/car-spa-cleaning.jpg';
import serviceInspectionImage from './service-images/inspections.jpg';
import serviceGlassImage from './service-images/windshields-lights.jpg';
import serviceSuspensionImage from './service-images/suspension-fitments.jpg';
import serviceClutchImage from './service-images/clutch-body-parts.jpg';
import serviceInsuranceImage from './service-images/insurance-claims.jpg';
import ecuElectronicsImage from './service-images/ecu-electronics.jpg';
import ecuDiagnosticsImage from './service-images/ecu-diagnostics.jpg';
import gallerySuv from './gallery-images/mahindra-suv.jpg';
import galleryHyundai from './gallery-images/hyundai-suv.jpg';
import galleryToyotaFront from './gallery-images/toyota-sedan-front.jpg';
import galleryToyotaSedan from './gallery-images/toyota-sedan.jpg';
import gallerySedanSide from './gallery-images/white-sedan-side.jpg';
import galleryCarSpa from './gallery-images/car-spa-cleaning.jpg';
import galleryClutchParts from './gallery-images/clutch-body-parts.jpg';

const WHATSAPP = '';
const MAP_QUERY = 'Lakshmi Motors, Jangareddygudem, Andhra Pradesh';

const services = [
  { icon: CarFront, image: serviceCarImage, title: 'Car Services', text: 'Routine servicing and essential maintenance to help keep your car running smoothly.' },
  { icon: Snowflake, image: serviceAcImage, title: 'Car AC Service & Repair', text: 'Air-conditioning inspection, servicing and repair for comfortable journeys.' },
  { icon: BatteryCharging, image: serviceBatteryImage, title: 'Batteries', text: 'Battery testing, replacement guidance and charging-system checks.' },
  { icon: CircleGauge, image: serviceTyreImage, title: 'Tyres & Wheel Care', text: 'Tyre care, wheel checks and fitment support for a confident drive.' },
  { icon: Paintbrush, image: serviceBodyImage, title: 'Denting & Painting', text: 'Bodywork and paint care to restore your vehicle’s finish.' },
  { icon: Sparkles, image: serviceDetailingImage, title: 'Detailing Services', text: 'Detailed interior and exterior care to refresh your vehicle.' },
  { icon: Droplets, image: serviceCleaningImage, title: 'Car Spa & Cleaning', text: 'Thorough vehicle cleaning for a cleaner, more comfortable ride.' },
  { icon: ClipboardCheck, image: serviceInspectionImage, title: 'Car Inspections', text: 'Vehicle checks to help identify maintenance needs and concerns.' },
  { icon: Lightbulb, image: serviceGlassImage, title: 'Windshields & Lights', text: 'Support for windshield, visibility and vehicle lighting requirements.' },
  { icon: Settings2, image: serviceSuspensionImage, title: 'Suspension & Fitments', text: 'Suspension inspection and fitment support for improved ride quality.' },
  { icon: Cog, image: serviceClutchImage, title: 'Clutch & Body Parts', text: 'Clutch and body-part service support for a range of vehicle needs.' },
  { icon: ShieldCheck, image: serviceInsuranceImage, title: 'Insurance Claims', text: 'Guidance on repair-related insurance claim requirements and next steps.' }
];

const ecuServices = [
  { icon: Cpu, title: 'ECM Programming & Reprogramming', text: 'Control-module programming and reprogramming support.' },
  { icon: RefreshCw, title: 'ECU Software Updates', text: 'ECU software update support for compatible vehicles.' },
  { icon: Copy, title: 'ECU Cloning & Data Transfer', text: 'Module data transfer and cloning support where applicable.' },
  { icon: KeyRound, title: 'Immobilizer Programming', text: 'Immobilizer system diagnosis and programming support.' },
  { icon: KeyRound, title: 'Car Key Programming', text: 'Electronic key programming assistance for compatible vehicles.' },
  { icon: ScanLine, title: 'Engine Computer Diagnosis', text: 'Diagnostic checks to investigate engine computer issues.' },
  { icon: Cable, title: 'ECU Communication Error Repair', text: 'Troubleshooting for ECU communication and connection faults.' },
  { icon: Search, title: 'Sensor & Electronic Fault Diagnosis', text: 'Electronic checks to help locate sensor and circuit faults.' },
  { icon: Gauge, title: 'Check Engine Light Diagnosis', text: 'Diagnostic scanning and checks when the engine warning light appears.' }
];

const reasonsToChooseUs = [
  { icon: Award, title: 'Experienced Technicians', text: 'Skilled support for a broad range of vehicle service needs.' },
  { icon: Cpu, title: 'Advanced Diagnostic Equipment', text: 'Modern diagnostic tools to support accurate vehicle checks.' },
  { icon: Search, title: 'Accurate Fault Detection', text: 'Careful inspection helps identify the issue before repair.' },
  { icon: BadgeCheck, title: 'Quality Repair Solutions', text: 'Practical repair options focused on reliable results.' },
  { icon: DollarSign, title: 'Affordable Service Charges', text: 'Clear, considerate service guidance for your requirements.' },
  { icon: CarFront, title: 'Support for Multiple Car Brands', text: 'Assistance for a variety of vehicle makes and models.' }
];

const servicePhoneNumbers = [
  { label: '9849 767 237', href: 'tel:9849767237' },
  { label: '91 777 27733', href: 'tel:9177727733' }
];

const galleryImages = [
  { src: gallerySuv, alt: 'White SUV photographed from the front outdoors', caption: 'SUV · Front View' },
  { src: galleryHyundai, alt: 'White SUV displayed at a covered car lot', caption: 'SUV · Showroom' },
  { src: galleryToyotaFront, alt: 'Silver sedan photographed from the front', caption: 'Sedan · Front View' },
  { src: galleryToyotaSedan, alt: 'White sedan photographed from the front outdoors', caption: 'Sedan · Exterior' },
  { src: gallerySedanSide, alt: 'White sedan photographed from the rear side', caption: 'Sedan · Side View' },
  { src: galleryCarSpa, alt: 'Car spa and cleaning service for a white car', caption: 'Car Spa & Cleaning' },
  { src: galleryClutchParts, alt: 'Automotive clutch kit with clutch disc and pressure plate', caption: 'Clutch & Body Parts' }
];

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [
    ['Home', '/'],
    ['About Us', '/about'],
    ['Services', '/services'],
    ['Gallery', '/gallery'],
    ['Contact Us', '/contact']
  ];

  return <>
    <header className="header"><div className="container nav-wrap">
      <NavLink className="brand" to="/" aria-label="Lakshmi Motors home"><img className="brand-symbol" src={lakshmiEmblem} alt=""/><span className="brand-name"><b>LAKSHMI MOTORS</b><small>JANGAREDDYGUDEM</small></span></NavLink>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label,path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </div></header>
  </>;
}

function PageHeading({ label, title, accent }) {
  return <section className="page-heading"><div className="page-heading-overlay"></div><div className="container page-heading-content"><div className="eyebrow"><span></span> {label}</div><h1>{title} <em>{accent}</em></h1></div></section>;
}

function Home() {
  return <main>
    <section className="home-banner" id="home">
      <h1 className="visually-hidden">Lakshmi Motors: car care, service, repair and maintenance</h1>
      <img src={homeBanner} alt="Lakshmi Motors workshop banner featuring car service, engine repair, denting and painting, and general maintenance"/>
    </section>
    <section className="trust-strip"><div className="container trust-grid"><div><b>LOCAL</b><span>Jangareddygudem</span></div><div><b>PERSONAL</b><span>Helpful assistance</span></div><div><b>CONNECTED</b><span>Easy enquiries</span></div><div><b>CAR CARE</b><span>Automotive support</span></div></div></section>
    <section className="section home-about">
      <div className="container two-col">
        <div className="about-photo">
          <img src={galleryHyundai} alt="Vehicle from the Lakshmi Motors gallery" loading="lazy" decoding="async"/>
          <div className="photo-caption"><span>LAKSHMI MOTORS</span><b>Here to help you move forward.</b></div>
        </div>
        <div className="section-copy">
          <div className="eyebrow dark"><span/> ABOUT LAKSHMI MOTORS</div>
          <h2>A local team.<br/><em>A straightforward experience.</em></h2>
          <p>Based in Jangareddygudem, Lakshmi Motors is your local point of contact for car care, service enquiries and automotive support.</p>
          <p>Our team is here to make it easier to ask questions, explore your options and find the right next step for your vehicle.</p>
          <NavLink className="text-link" to="/about">Discover About Us <ArrowRight size={16}/></NavLink>
        </div>
      </div>
    </section>
    <section className="section home-services">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow dark"><span/> CAR CARE MADE SIMPLE</div><h2>Our <em>Services</em></h2></div>
          <p>From regular maintenance to specialist care, our team is ready to help with your vehicle needs.</p>
        </div>
        <div className="home-services-grid">
          {services.slice(0, 6).map(({ icon: Icon, image, title, text }) => <article className="home-service-card" key={title}>
            <div className="home-service-image"><img src={image} alt="" loading="lazy" decoding="async"/><span><Icon size={20}/></span></div>
            <div className="home-service-copy"><h3>{title}</h3><p>{text}</p><NavLink to="/services">View service <ArrowRight size={14}/></NavLink></div>
          </article>)}
        </div>
        <div className="home-services-action"><NavLink className="btn btn-navy" to="/services">View All Services <ArrowRight size={16}/></NavLink></div>
      </div>
    </section>
    <section className="section home-gallery">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow dark"><span/> A CLOSER LOOK</div><h2>From Our <em>Gallery</em></h2></div>
          <p>Explore vehicles and automotive services from Lakshmi Motors.</p>
        </div>
        <div className="home-gallery-grid">
          {galleryImages.slice(0, 5).map(({ src, alt, caption }) => <NavLink className="home-gallery-card" to="/gallery" aria-label={`View ${caption} in the gallery`} key={caption}>
            <img src={src} alt={alt} loading="lazy" decoding="async"/>
            <span>{caption}</span>
          </NavLink>)}
        </div>
        <div className="home-services-action"><NavLink className="btn btn-navy" to="/gallery">View Full Gallery <ArrowRight size={16}/></NavLink></div>
      </div>
    </section>
    <section className="section home-location">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow dark"><span/> FIND LAKSHMI MOTORS</div><h2>Visit <em>Us</em></h2></div>
          <p>Find our location in Jangareddygudem, Andhra Pradesh.</p>
        </div>
        <div className="home-location-content">
          <div className="home-map-frame">
            <iframe
              title="Lakshmi Motors location in Jangareddygudem on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="home-location-info">
            <span className="home-location-icon"><MapPin size={24}/></span>
            <h3>Lakshmi Motors</h3>
            <p>Jangareddygudem,<br/>Andhra Pradesh, India</p>
            <a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`} target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={16}/></a>
            <NavLink className="home-location-contact" to="/contact">Contact Us <ArrowRight size={15}/></NavLink>
          </div>
        </div>
      </div>
    </section>
  </main>;
}

function About() {
  return <main>
    <section className="about-page-banner">
      <h1 className="visually-hidden">About Lakshmi Motors</h1>
      <img src={aboutBanner} alt="About Lakshmi Motors, automotive service center providing car service, repair, maintenance, tyre change, engine care and battery service"/>
    </section>
    <section className="section about"><div className="container two-col"><div className="about-photo"><img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1100&q=85" alt="Modern car parked outdoors"/><div className="photo-caption"><span>LAKSHMI MOTORS</span><b>Here to help you move forward.</b></div></div><div className="section-copy"><div className="eyebrow dark"><span></span> WHO WE ARE</div><h2>A local team.<br/><em>A straightforward experience.</em></h2><p>Welcome to Lakshmi Motors, based in Jangareddygudem. We provide a convenient place for customers to make car-related enquiries and connect with our team.</p><p>Whether you are exploring a vehicle or need assistance with a car-related requirement, reach out and let us understand how we can help.</p><NavLink className="text-link" to="/contact">Talk to our team <ArrowRight size={16}/></NavLink></div></div></section>
  </main>;
}

function Services() {
  return <main>
    <section className="services-page-banner">
      <img src={servicesPageBanner} alt="Lakshmi Motors Our Services banner showing the automotive workshop, car-care services, and booking information"/>
    </section>
    <section className="section main-services-section" id="main-services">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow dark"><span/> OUR AUTOMOTIVE SERVICES</div><h2>Complete care for<br/><em>every journey.</em></h2></div>
          <p>From regular maintenance to specialist repair, find the support your vehicle needs.</p>
        </div>
        <div className="main-service-grid">
          {services.map(({ icon: Icon, image, title, text }, index) => <article className="main-service-card" key={title}>
            <div className="main-service-image"><img src={image} alt="" loading="lazy" decoding="async"/><span className="main-service-icon"><Icon size={21}/></span></div>
            <div className="main-service-copy"><span className="main-service-number">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p><NavLink to="/contact" aria-label={`Enquire about ${title}`}>Enquire now <ArrowRight size={15}/></NavLink></div>
          </article>)}
        </div>
      </div>
    </section>
    <section className="ecu-section">
      <div className="container">
        <div className="ecu-intro">
          <div className="ecu-copy">
            <div className="eyebrow"><span/> SPECIALIST ELECTRONIC DIAGNOSTICS</div>
            <h2>Car ECM / <em>ECU Repair</em></h2>
            <p>Modern vehicles rely on electronic control systems. Our diagnostic support helps investigate ECU, sensor and engine-management concerns.</p>
          </div>
          <div className="ecu-visuals">
            <img src={ecuElectronicsImage} alt="Close-up of an electronic circuit board" loading="lazy" decoding="async"/>
            <img src={ecuDiagnosticsImage} alt="Technician working with electronic diagnostic equipment" loading="lazy" decoding="async"/>
          </div>
        </div>
        <div className="ecu-service-grid">
          {ecuServices.map(({ icon: Icon, title, text }) => <article className="ecu-service" key={title}><span><Icon size={20}/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
      </div>
    </section>
    <section className="why-services-section">
      <div className="container">
        <div className="why-services-heading"><div className="eyebrow dark"><span/> THE LAKSHMI MOTORS DIFFERENCE</div><h2>Why Choose <em>Us?</em></h2></div>
        <div className="why-services-grid">
          {reasonsToChooseUs.map(({ icon: Icon, title, text }) => <article className="why-service-card" key={title}><span><Icon size={23}/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
        <p className="why-services-tagline">Your Car's Electronics, <em>Our Expertise!</em></p>
      </div>
    </section>
    <section className="service-booking">
      <div className="container service-booking-inner">
        <div><div className="eyebrow"><span/> READY TO GET STARTED?</div><h2>Book Your Car Service</h2><p>Talk to our team and let us help with your vehicle requirements.</p></div>
        <div className="service-booking-actions"><NavLink className="btn btn-gold" to="/contact">Book Your Car Service <ArrowRight size={17}/></NavLink><NavLink className="btn service-contact-btn" to="/contact">Contact Us</NavLink></div>
        <div className="service-phone-list">{servicePhoneNumbers.map(({ label, href }) => <a key={href} href={href}><Phone size={16}/>{label}</a>)}</div>
      </div>
    </section>
  </main>;
}

function Gallery() {
  return <main><section className="gallery-page-banner"><img src={galleryPageBanner} alt="Lakshmi Motors all four-wheeler mechanical, tinkering and painting workshop services"/></section><section className="section gallery"><div className="container"><div className="section-heading"><div><div className="eyebrow dark"><span/> VEHICLES AT LAKSHMI MOTORS</div><h2>Explore our <em>collection.</em></h2></div><p>A look at vehicles available through our local automotive network.</p></div><div className="gallery-grid">{galleryImages.map(({ src, alt, caption }) => <figure className="gallery-item" key={caption}><img src={src} alt={alt} loading="lazy" decoding="async"/><figcaption>{caption}</figcaption></figure>)}</div></div></section></main>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', interest: 'Car enquiry', message: '' });
  const submit = (e) => {
    e.preventDefault();
    const text = `Hello Lakshmi Motors,%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AEnquiry: ${encodeURIComponent(form.interest)}%0AMessage: ${encodeURIComponent(form.message)}`;
    if (WHATSAPP) window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank', 'noopener,noreferrer');
    else alert('Please add the verified WhatsApp number in src/App.jsx (WHATSAPP) to enable enquiry submission.');
  };
  return <main><section className="contact-page-banner"><h1 className="visually-hidden">Contact Lakshmi Motors</h1><img src={contactBanner} alt="Lakshmi Motors car care, service, repair and maintenance workshop"/></section>  <section className="section contact"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow dark"><span></span> GET IN TOUCH</div><h2>We are here<br/><em>to help.</em></h2><p>Send your enquiry and our team will be happy to help.</p><div className="contact-detail"><MapPin/><div><b>Visit Us</b><span>Jangareddygudem, Andhra Pradesh, India</span></div></div><div className="contact-detail"><Phone/><div><b>Call Us</b>{servicePhoneNumbers.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</div></div><a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`} target="_blank" rel="noreferrer">Find us on Google Maps <ArrowRight size={16}/></a></div>
    <form className="enquiry-form" onSubmit={submit}><div className="form-title"><span>ENQUIRY FORM</span><h3>How can we help?</h3></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Phone number<input required type="tel" pattern="[0-9+ ()-]{7,18}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Enter your phone number"/></label><label>Enquiry type<select value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})}><option>Car enquiry</option><option>Service enquiry</option><option>Vehicle information</option><option>Other</option></select></label><label>Message<textarea rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message"/></label><button className="btn btn-navy submit-btn" type="submit">Send Enquiry <img className="button-whatsapp-icon" src={whatsappIcon} alt="" /></button><small>WhatsApp submission activates after the verified business number is configured.</small></form></div>
    <div className="container contact-map"><div className="contact-map-heading"><div className="eyebrow dark"><span/> FIND US</div><h2>Visit Us on <em>Google Maps</em></h2></div><div className="contact-map-frame"><iframe title="Lakshmi Motors location in Jangareddygudem on Google Maps" src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div></div></section></main>;
}

function App() {
  return <BrowserRouter><ScrollTop/><div>
    <SiteHeader/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/gallery" element={<Gallery/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="*" element={<Home/>}/>
    </Routes>
    <footer className="site-footer">
      <div className="container footer-callout">
        <div className="footer-callout-copy">
          <span>LAKSHMI MOTORS · JANGAREDDYGUDEM</span>
          <h2>Ready to get back on the road?</h2>
          <p>Our team is here to help with your car care and service needs.</p>
        </div>
        <NavLink className="footer-book-link" to="/contact">Book a Service <ArrowRight size={17}/></NavLink>
      </div>
      <div className="container footer-content">
        <div className="footer-about">
          <NavLink className="brand footer-brand" to="/"><img className="brand-symbol" src={lakshmiEmblem} alt=""/><span className="brand-name"><b>LAKSHMI MOTORS</b><small>JANGAREDDYGUDEM</small></span></NavLink>
          <p>Car enquiries and customer assistance in Jangareddygudem. Our team is here to help you with your automotive requirements.</p>
        </div>
        <div className="footer-links">
          <h3>Quick Links</h3>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </div>
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p><MapPin size={17}/><span>Jangareddygudem,<br/>Andhra Pradesh, India</span></p>
          <div className="footer-phone-list">
            {servicePhoneNumbers.map(({ label, href }) => <a key={href} href={href}><Phone size={15}/>{label}</a>)}
          </div>
          <NavLink className="footer-contact-link" to="/contact">Contact our team <ArrowRight size={15}/></NavLink>
        </div>
      </div>
    </footer>
    <a className="floating-contact" href={WHATSAPP ? `https://wa.me/${WHATSAPP}` : '/contact'} aria-label="WhatsApp contact"><img src={whatsappIcon} alt="WhatsApp"/></a>
  </div></BrowserRouter>;
}

export default App;
