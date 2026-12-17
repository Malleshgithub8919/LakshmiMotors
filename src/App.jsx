import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Boxes,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Cog,
  Cpu,
  Gauge,
  Image as ImageIcon,
  KeyRound,
  Lightbulb,
  MapPin,
  Menu,
  Paintbrush,
  Phone,
  ScanLine,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
  X
} from 'lucide-react';
import whatsappIcon from './whatsapp.svg';
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useSearchParams
} from 'react-router-dom';
import lakshmiEmblem from './lakshmi-motors-emblem.png';
import galleryClutch from './gallery-images/clutch-body-parts.jpg';
import galleryHyundai from './gallery-images/hyundai-suv.jpg';
import galleryMahindra from './gallery-images/mahindra-suv.jpg';
import galleryToyotaFront from './gallery-images/toyota-sedan-front.jpg';
import galleryToyota from './gallery-images/toyota-sedan.jpg';
import lakshmiShopExterior from './gallery-images/lakshmi-motors-shop-exterior.jpg';
import lakshmiPartsCounter from './gallery-images/lakshmi-motors-parts-counter.jpg';
import lakshmiParkingArea from './gallery-images/lakshmi-motors-parking-area.jpg';
import lakshmiServiceYard from './gallery-images/lakshmi-motors-service-yard.jpg';
import lakshmiWorkshopBay from './gallery-images/lakshmi-motors-workshop-bay.jpg';
import lakshmiCarInspection from './gallery-images/lakshmi-motors-car-inspection.jpg';
import lakshmiServiceBay from './gallery-images/lakshmi-motors-service-bay.jpg';
import ecuDiagnostics from './service-images/ecu-diagnostics.jpg';
import ecuElectronics from './service-images/ecu-electronics.jpg';
import serviceBodywork from './service-images/denting-painting.jpg';
import serviceCleaning from './service-images/car-spa-cleaning.jpg';
import serviceWorkshop from './service-images/workshop-banner.jpg';
import serviceAc from './service-images/ac-service.jpg';
import serviceBatteries from './service-images/batteries.jpg';
import serviceCarCare from './service-images/car-services.jpg';
import serviceDetailing from './service-images/detailing.jpg';
import serviceInspections from './service-images/inspections.jpg';
import serviceInsurance from './service-images/insurance-claims.jpg';
import serviceSuspension from './service-images/suspension-fitments.jpg';
import serviceTyres from './service-images/tyres-wheel-care.jpg';
import serviceLights from './service-images/windshields-lights.jpg';
import homePageBanner from './home-page-banner.png';
import aboutUsBanner from './about-us-banner.jpg';
import servicesPageBanner from './services-page-banner.jpg';
import contactPageBanner from './contact-page-banner.jpg';
import galleryBanner from './gallery-banner.png';
import lakshmiMotorsBanner from './lakshmi-motors-banner.png';
import lakshmiWorkshopExterior from './lakshmi-motors-images/lakshmi-motors-workshop-exterior.jpg';
import lakshmiEngineRepair from './lakshmi-motors-images/engine-repair.jpg';
import lakshmiCarPainting from './lakshmi-motors-images/car-painting.jpg';
import lakshmiEngineDiagnostics from './lakshmi-motors-images/engine-diagnostics.jpg';
import lakshmiUndercarriageRepair from './lakshmi-motors-images/undercarriage-repair.jpg';
import lakshmiCarWash from './lakshmi-motors-images/car-wash.jpg';
import lakshmiWheelAlignment from './lakshmi-motors-images/wheel-alignment.jpg';
import lakshmiVehicleDiagnostics from './lakshmi-motors-images/vehicle-diagnostics.jpg';
import lakshmiHeadlightRestoration from './lakshmi-motors-images/headlight-restoration.jpg';
import sparePartsBanner from './spare-parts-banner.png';
import sparePartsShopExterior from './spare-parts-images/lakshmi-motors-spare-parts-exterior.jpg';
import sparePartsBattery from './spare-parts-images/car-battery.jpg';
import sparePartsBrakes from './spare-parts-images/brake-components.jpg';
import sparePartsSuspensionStrut from './spare-parts-images/suspension-strut.jpg';
import sparePartsSparkPlugs from './spare-parts-images/spark-plugs.jpg';
import sparePartsFilters from './spare-parts-images/air-oil-filters.jpg';
import sparePartsHeadlight from './spare-parts-images/headlight-assembly.jpg';
import sparePartsStarterAlternator from './spare-parts-images/starter-alternator.jpg';
import sparePartsSuspension from './spare-parts-images/suspension-components.jpg';
import digitalCarMeter from './digital-motors-images/car-meter.jpg';
import digitalBikeMeter from './digital-motors-images/bike-meter.jpg';
import digitalKeyProgramming from './digital-motors-images/key-programming.jpg';
import digitalKeyCutting from './digital-motors-images/key-cutting.jpg';
import digitalBikeMeterRoad from './digital-motors-images/bike-meter-road.jpg';
import digitalCarDiagnostics from './digital-motors-images/car-diagnostics.jpg';
import digitalMotorsBanner from './digital-motors-banner.png';
import lmCarZoneBanner from './lm-car-zone-banner.png';
import lmCarZoneMahindra from './lm-car-zone-images/mahindra-suv-front.png';
import lmCarZoneSuv from './lm-car-zone-images/white-suv-front.png';
import lmCarZoneToyotaMpv from './lm-car-zone-images/toyota-mpv-front.png';
import lmCarZoneSedanFront from './lm-car-zone-images/white-sedan-front.png';
import lmCarZoneSedanSide from './lm-car-zone-images/white-sedan-side.png';
import lmCarZoneExterior from './lm-car-zone-images/lm-car-zone-exterior.jpg';
import lmCarZoneEntrance from './lm-car-zone-images/lm-car-zone-entrance.jpg';
import lmCarZoneWorkshop from './lm-car-zone-images/lm-car-zone-workshop.jpg';
import lmCarZoneReception from './lm-car-zone-images/lm-car-zone-reception.jpg';
import lmCarZoneShowroom from './lm-car-zone-images/lm-car-zone-showroom.jpg';
import lmCarZoneParking from './lm-car-zone-images/lm-car-zone-parking.jpg';
import lmCarZonePartsArea from './lm-car-zone-images/lm-car-zone-parts-area.jpg';

const phones = ['9912624071', '7207724071', '9849027127'];
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '919912624071').replace(/\D/g, '');
const whatsappEnabled = /^[1-9]\d{7,14}$/.test(whatsappNumber);
const businessHours = 'Daily, 9:00 AM to 10:00 PM';

const locations = [
  {
    name: 'Lakshmi Motors',
    address: 'Auto Nagar, Eluru Road, Opposite Shankari College, Jangareddygudem, Eluru District, Andhra Pradesh – 534447.',
    mapQuery: 'Auto Nagar, Eluru Road, Opposite Shankari College, Jangareddygudem, Eluru District, Andhra Pradesh 534447'
  },
  {
    name: 'LM Car Zone',
    address: 'Opposite Indian Oil Bunk, Bypass Road, Jangareddygudem, Eluru District, Andhra Pradesh – 534447.',
    mapQuery: 'Opposite Indian Oil Bunk, Bypass Road, Jangareddygudem, Eluru District, Andhra Pradesh 534447'
  }
];

const divisions = [
  {
    name: 'Lakshmi Motors',
    summary: 'Car repair, diagnostics and automotive service enquiries.',
    href: '/services/lakshmi-motors',
    icon: Wrench,
    image: lakshmiWorkshopExterior,
    imageAlt: 'Lakshmi Motors workshop exterior with vehicles in the service area'
  },
  {
    name: 'Laxmi Motors Spare Parts',
    summary: 'Enquiries for car spare parts, accessories and replacement parts.',
    href: '/services/spare-parts',
    icon: Boxes,
    image: sparePartsShopExterior,
    imageAlt: 'Lakshmi Motors spare parts shop exterior and storefront sign'
  },
  {
    name: 'Lakshmi More Digital Motors',
    summary: 'Car and bike meter, key programming and automotive electronics enquiries.',
    href: '/services/digital-motors',
    icon: Cpu,
    image: digitalCarDiagnostics,
    imageAlt: 'Illustrative vehicle diagnostic laptop connected to a car'
  },
  {
    name: 'LM Car Zone',
    summary: 'Used-car enquiries and availability by direct contact.',
    href: '/services/lm-car-zone',
    icon: CarFront,
    image: lmCarZoneExterior,
    imageAlt: 'LM Cars Zone roadside sign and exterior'
  }
];

const services = [
  {
    title: 'All Cars A–Z Repairs',
    description: 'Enquire about repair support for cars across makes and models.',
    detail: 'Tell us your vehicle make, model and the concern you have noticed. The team can discuss the next step with you.',
    icon: Wrench,
    image: serviceWorkshop
  },
  {
    title: 'All Cars A–Z Spare Parts',
    description: 'Ask about car spare parts, accessories and replacement parts.',
    detail: 'Share your car make, model, year and the part you are looking for so the team can respond to your enquiry.',
    icon: Boxes,
    image: galleryClutch
  },
  {
    title: 'Automotive Spare Parts',
    description: 'Enquire about automotive spare parts and replacement components.',
    detail: 'Tell the team your vehicle make, model, year and the component you need help identifying.',
    icon: Boxes,
    image: sparePartsBattery
  },
  {
    title: 'Vehicle Parts Enquiries',
    description: 'Ask about parts for your car and its service requirements.',
    detail: 'Share the part name or a clear description along with your vehicle details. Availability is confirmed directly.',
    icon: Cog,
    image: sparePartsBrakes
  },
  {
    title: 'All Cars & Bikes Meter Repairs',
    description: 'Enquire about car and bike digital meter repair support.',
    detail: 'Describe the meter display or function issue and include your vehicle details when you contact the team.',
    icon: Gauge,
    image: ecuElectronics
  },
  {
    title: 'Car Digital Meter Repairs',
    description: 'Enquire about digital meter repair support for cars.',
    detail: 'Tell the team your car make, model and the meter display or function issue you have noticed.',
    icon: Gauge,
    image: digitalCarMeter
  },
  {
    title: 'Bike Digital Meter Repairs',
    description: 'Ask about digital meter repairs for bikes.',
    detail: 'Include your bike make and model and describe the display or function issue when you contact the team.',
    icon: Gauge,
    image: digitalBikeMeter
  },
  {
    title: 'All Cars & Bikes Key Cutting',
    description: 'Enquire about key cutting for cars and bikes.',
    detail: 'Contact the team with your vehicle details and the type of key you need cut.',
    icon: KeyRound,
    image: ecuDiagnostics
  },
  {
    title: 'All Cars & Bikes Key Programming',
    description: 'Ask about key programming for cars and bikes.',
    detail: 'Share your vehicle make, model and the key programming support you need.',
    icon: KeyRound,
    image: digitalKeyProgramming
  },
  {
    title: 'Digital Bike Meter Photo Modification',
    description: 'Enquire about photo modification for digital bike meters.',
    detail: 'Share the bike model and the meter photo requirement so the team can review your enquiry.',
    icon: ImageIcon,
    image: ecuElectronics
  },
  {
    title: 'All Cars Diagnostics',
    description: 'Ask about diagnostic checks for car warning lights or faults.',
    detail: 'Include any warning light, symptoms and vehicle details in your enquiry to help explain the issue.',
    icon: ScanLine,
    image: ecuDiagnostics
  },
  {
    title: 'Used Car Sales',
    description: 'Contact the team for current used-car availability.',
    detail: 'Vehicle availability changes. Contact Lakshmi Motors or LM Car Zone directly for current options and details.',
    icon: CarFront,
    image: galleryHyundai
  },
  {
    title: 'Used Vehicle Enquiries',
    description: 'Ask LM Car Zone about current used-vehicle options.',
    detail: 'Vehicle availability changes. Contact LM Car Zone directly for current options and viewing details.',
    icon: CarFront,
    image: galleryToyota
  },
  {
    title: 'All Vehicles Carbon Cleaning',
    description: 'Enquire about carbon cleaning for your vehicle.',
    detail: 'Share your vehicle type and the service information you are looking for to receive assistance.',
    icon: Sparkles,
    image: serviceWorkshop
  },
  {
    title: 'All Cars Denting & Painting',
    description: 'Ask about car bodywork and painting requirements.',
    detail: 'Describe the affected area and vehicle details. Photos can be shared directly in WhatsApp if it is configured.',
    icon: Paintbrush,
    image: serviceBodywork
  },
  {
    title: 'Crocodile Paint Both Chamber',
    description: 'Contact the team to discuss this paint service.',
    detail: 'The service name is shown as supplied by the business. Please confirm the technical meaning and service details directly with the team.',
    icon: Paintbrush,
    image: serviceBodywork
  },
  {
    title: 'All Cars Headlight Cleaning',
    description: 'Enquire about cleaning car headlights.',
    detail: 'Share your vehicle details and headlight concern when contacting the team.',
    icon: Lightbulb,
    image: serviceCleaning
  }
];

const reasons = [
  {
    title: 'Complete Automotive Solutions',
    description: 'Repair, parts, digital services and used-car enquiries across the associated divisions.',
    icon: CarFront
  },
  {
    title: 'Car & Bike Meter Expertise',
    description: 'A dedicated point of contact for car and bike meter repair enquiries.',
    icon: Gauge
  },
  {
    title: 'Key Cutting & Programming',
    description: 'Enquire about key cutting and programming for cars and bikes.',
    icon: KeyRound
  },
  {
    title: 'Spare Parts Support',
    description: 'Ask about vehicle replacement parts and automotive accessories.',
    icon: ShoppingBag
  },
  {
    title: 'Vehicle Diagnostics',
    description: 'Discuss diagnostic checks for vehicle warning lights and faults.',
    icon: ScanLine
  },
  {
    title: 'Customer Assistance',
    description: 'Contact the team to find the appropriate service or business division.',
    icon: ShieldCheck
  }
];

const featuredGalleryImages = [
  { src: serviceWorkshop, title: 'Car repairs', category: 'Car Repairs', alt: 'Illustrative automotive repair workshop' },
  { src: sparePartsBrakes, title: 'Spare parts', category: 'Spare Parts', alt: 'Illustrative brake discs and replacement parts' },
  { src: digitalCarMeter, title: 'Digital meter repairs', category: 'Digital Meter Repairs', alt: 'Illustrative car instrument cluster on a repair bench' },
  { src: digitalKeyProgramming, title: 'Key programming', category: 'Key Programming', alt: 'Illustrative car key and diagnostic tablet' },
  { src: digitalCarDiagnostics, title: 'Car diagnostics', category: 'Car Diagnostics', alt: 'Illustrative vehicle diagnostic laptop connected to a car' },
  { src: serviceBodywork, title: 'Denting and painting', category: 'Denting and Painting', alt: 'Illustrative car paintwork and body repair' },
  { src: galleryHyundai, title: 'Used cars', category: 'Used Cars', alt: 'Illustrative white SUV; not a current vehicle listing' },
  { src: galleryMahindra, title: 'Used cars', category: 'Used Cars', alt: 'Illustrative utility vehicle; not a current vehicle listing' },
  { src: galleryToyota, title: 'Used cars', category: 'Used Cars', alt: 'Illustrative sedan; not a current vehicle listing' },
  { src: galleryToyotaFront, title: 'Used cars', category: 'Used Cars', alt: 'Illustrative sedan; not a current vehicle listing' },
  { src: digitalBikeMeter, title: 'Digital meter repairs', category: 'Digital Meter Repairs', alt: 'Illustrative motorcycle digital instrument cluster' },
  { src: digitalKeyCutting, title: 'Key programming', category: 'Key Programming', alt: 'Illustrative car keys and key cutting machine' },
  { src: ecuDiagnostics, title: 'Car diagnostics', category: 'Car Diagnostics', alt: 'Illustrative automotive electronics inspection' }
];

const sparePartsImages = [
  { src: sparePartsBattery, name: 'Car battery', alt: 'Illustrative automotive battery' },
  { src: sparePartsBrakes, name: 'Brake discs and pads', alt: 'Illustrative brake disc and brake pads' },
  { src: sparePartsSuspensionStrut, name: 'Shock absorber assembly', alt: 'Illustrative automotive suspension strut and shock absorber' },
  { src: sparePartsSparkPlugs, name: 'Spark plugs', alt: 'Illustrative set of automotive spark plugs' },
  { src: sparePartsFilters, name: 'Air and oil filters', alt: 'Illustrative automotive air filter and oil filters' },
  { src: sparePartsHeadlight, name: 'Headlight assembly', alt: 'Illustrative automotive headlight assembly' },
  { src: sparePartsStarterAlternator, name: 'Starter motor and alternator', alt: 'Illustrative automotive starter motor and alternator' },
  { src: sparePartsSuspension, name: 'Suspension and wheel hub parts', alt: 'Illustrative suspension joints and wheel hub components' }
];

const lakshmiMotorsImages = [
  { src: lakshmiEngineRepair, name: 'Engine repair', alt: 'Illustrative mechanic repairing a car engine in a workshop' },
  { src: lakshmiCarPainting, name: 'Car painting', alt: 'Illustrative car painting inside a spray booth' },
  { src: lakshmiEngineDiagnostics, name: 'Engine diagnostics', alt: 'Illustrative mechanics inspecting a vehicle engine with diagnostic equipment' },
  { src: lakshmiUndercarriageRepair, name: 'Undercarriage repairs', alt: 'Illustrative mechanics repairing a vehicle undercarriage on a lift' },
  { src: lakshmiCarWash, name: 'Car wash and cleaning', alt: 'Illustrative car wash and exterior cleaning service' },
  { src: lakshmiWheelAlignment, name: 'Wheel alignment', alt: 'Illustrative technician performing vehicle wheel alignment' },
  { src: lakshmiVehicleDiagnostics, name: 'Vehicle diagnostics', alt: 'Illustrative mechanics diagnosing a vehicle in a workshop' },
  { src: lakshmiHeadlightRestoration, name: 'Headlight restoration', alt: 'Illustrative technician polishing a car headlight' }
];

const digitalMotorsImages = [
  { src: digitalCarMeter, name: 'Car digital meter repair', alt: 'Illustrative car instrument cluster on a repair bench' },
  { src: digitalBikeMeter, name: 'Bike digital meter repair', alt: 'Illustrative motorcycle digital instrument cluster' },
  { src: digitalKeyProgramming, name: 'Key programming', alt: 'Illustrative car key and diagnostic tablet for key programming' },
  { src: digitalKeyCutting, name: 'Key cutting', alt: 'Illustrative car keys beside a key cutting machine' },
  { src: digitalBikeMeterRoad, name: 'Bike meter services', alt: 'Illustrative digital motorcycle dashboard and meter' },
  { src: digitalCarDiagnostics, name: 'Car diagnostics', alt: 'Illustrative vehicle diagnostic laptop connected under the hood' }
];

const lmCarZoneImages = [
  { src: lmCarZoneMahindra, name: 'SUV - front view', alt: 'White SUV photographed from the front' },
  { src: lmCarZoneSuv, name: 'SUV - front view', alt: 'White SUV photographed at a car lot' },
  { src: lmCarZoneToyotaMpv, name: 'MPV - front view', alt: 'Silver MPV photographed from the front' },
  { src: lmCarZoneSedanFront, name: 'Sedan - front view', alt: 'White sedan photographed from the front' },
  { src: lmCarZoneSedanSide, name: 'Sedan - side view', alt: 'White sedan photographed from the side' },
  { src: lmCarZoneExterior, name: 'LM Car Zone exterior', alt: 'LM Cars Zone roadside sign and exterior' },
  { src: lmCarZoneEntrance, name: 'LM Car Zone entrance', alt: 'LM Car Zone entrance and outdoor area' },
  { src: lmCarZoneWorkshop, name: 'Vehicle service area', alt: 'LM Car Zone covered vehicle service area' },
  { src: lmCarZoneReception, name: 'Customer reception', alt: 'LM Car Zone reception area' },
  { src: lmCarZoneShowroom, name: 'Showroom and accessories', alt: 'LM Car Zone indoor showroom and automotive accessories' },
  { src: lmCarZoneParking, name: 'Covered parking', alt: 'LM Car Zone covered parking area with vehicles' },
  { src: lmCarZonePartsArea, name: 'Automotive parts area', alt: 'LM Car Zone automotive parts and service area' }
];

const galleryImages = Array.from(new Map([
  ...featuredGalleryImages,
  { src: lakshmiShopExterior, title: 'Lakshmi Motors shop exterior', category: 'Workshop Photos', alt: 'Lakshmi Motors auto mobile shop exterior and roadside sign' },
  { src: lakshmiPartsCounter, title: 'Spare parts counter', category: 'Workshop Photos', alt: 'Lakshmi Motors spare parts counter and automotive components' },
  { src: lakshmiParkingArea, title: 'Vehicle parking area', category: 'Workshop Photos', alt: 'Lakshmi Motors vehicle parking and service area' },
  { src: lakshmiServiceYard, title: 'Vehicle service yard', category: 'Workshop Photos', alt: 'Lakshmi Motors vehicle service yard with a repair vehicle' },
  { src: lakshmiWorkshopBay, title: 'Workshop service bay', category: 'Workshop Photos', alt: 'Lakshmi Motors workshop bay and vehicle maintenance area' },
  { src: lakshmiCarInspection, title: 'Car inspection and repair', category: 'Workshop Photos', alt: 'Lakshmi Motors car inspection and workshop repair area' },
  { src: lakshmiServiceBay, title: 'Vehicle service work area', category: 'Workshop Photos', alt: 'Lakshmi Motors vehicle service work area and workshop' },
  ...lakshmiMotorsImages.map(({ src, name, alt }) => ({
    src, title: name, category: 'Car Repairs', alt
  })),
  ...sparePartsImages.map(({ src, name, alt }) => ({
    src, title: name, category: 'Spare Parts', alt
  })),
  ...digitalMotorsImages.map(({ src, name, alt }) => ({
    src, title: name, category: 'Digital Meter Repairs', alt
  })),
  ...lmCarZoneImages.map(({ src, name, alt }) => ({
    src, title: name, category: 'Used Cars', alt: `${alt}; not a current vehicle listing`
  })),
  { src: galleryClutch, title: 'Clutch and body parts', category: 'Spare Parts', alt: 'Illustrative clutch and vehicle body parts' },
  { src: serviceCleaning, title: 'Car spa cleaning', category: 'Car Repairs', alt: 'Illustrative car spa cleaning service' },
  { src: ecuElectronics, title: 'Automotive electronics', category: 'Digital Meter Repairs', alt: 'Illustrative automotive electronics service' },
  { src: serviceAc, title: 'Air conditioning service', category: 'Car Repairs', alt: 'Illustrative automotive air conditioning service' },
  { src: serviceBatteries, title: 'Battery service', category: 'Car Repairs', alt: 'Illustrative car battery service' },
  { src: serviceCarCare, title: 'Car services', category: 'Car Repairs', alt: 'Illustrative automotive service and maintenance' },
  { src: serviceDetailing, title: 'Car detailing', category: 'Car Repairs', alt: 'Illustrative car detailing service' },
  { src: serviceInspections, title: 'Vehicle inspections', category: 'Car Repairs', alt: 'Illustrative vehicle inspection service' },
  { src: serviceInsurance, title: 'Insurance claims', category: 'Car Repairs', alt: 'Illustrative vehicle insurance claims service' },
  { src: serviceSuspension, title: 'Suspension fitments', category: 'Car Repairs', alt: 'Illustrative vehicle suspension fitment service' },
  { src: serviceTyres, title: 'Tyres and wheel care', category: 'Car Repairs', alt: 'Illustrative tyre and wheel care service' },
  { src: serviceLights, title: 'Windshields and lights', category: 'Car Repairs', alt: 'Illustrative automotive windshield and lighting service' }
].map((image) => [image.src, image])).values());

const homeGalleryImages = [
  { src: sparePartsShopExterior, title: 'Spare parts shop', category: 'Spare Parts', alt: 'Lakshmi Motors spare parts shop exterior and storefront sign' },
  { src: lmCarZoneWorkshop, title: 'LM Car Zone workshop', category: 'LM Car Zone', alt: 'LM Car Zone covered vehicle service area' },
  { src: lmCarZoneShowroom, title: 'LM Car Zone showroom', category: 'LM Car Zone', alt: 'LM Car Zone indoor showroom and automotive accessories' },
  { src: lakshmiCarInspection, title: 'Lakshmi Motors workshop', category: 'Lakshmi Motors', alt: 'Lakshmi Motors car inspection and workshop repair area' },
  { src: digitalCarMeter, title: 'Car digital meter repair', category: 'Digital Motors', alt: 'Car instrument cluster at a digital meter repair bench' },
  { src: digitalBikeMeter, title: 'Bike digital meter repair', category: 'Digital Motors', alt: 'Motorcycle digital instrument cluster' },
  { src: digitalKeyProgramming, title: 'Vehicle key programming', category: 'Digital Motors', alt: 'Vehicle key and diagnostic tablet used for key programming' },
  { src: digitalCarDiagnostics, title: 'Digital car diagnostics', category: 'Digital Motors', alt: 'Vehicle diagnostic laptop connected to a car' }
];

const navigation = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact']
];

const mapUrl = (location) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`;

const whatsappUrl = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const businessServiceGroups = [
  {
    name: 'Lakshmi Motors',
    href: '/services/lakshmi-motors',
    image: lakshmiWorkshopExterior,
    description: 'Repair, maintenance and specialist vehicle service enquiries.',
    serviceTitles: [
      'All Cars A–Z Repairs',
      'All Cars & Bikes Meter Repairs',
      'All Cars & Bikes Key Cutting',
      'All Cars & Bikes Key Programming',
      'All Cars Diagnostics',
      'All Vehicles Carbon Cleaning',
      'All Cars Denting & Painting',
      'Crocodile Paint Both Chamber',
      'All Cars Headlight Cleaning'
    ]
  },
  {
    name: 'Laxmi Motors Spare Parts',
    href: '/services/spare-parts',
    image: sparePartsShopExterior,
    description: 'Enquire about replacement parts and automotive accessories.',
    serviceTitles: ['All Cars A–Z Spare Parts', 'Automotive Spare Parts', 'Vehicle Parts Enquiries']
  },
  {
    name: 'Lakshmi More Digital Motors',
    href: '/services/digital-motors',
    image: digitalCarMeter,
    description: 'Digital meters, keys, programming and diagnostic enquiries.',
    serviceTitles: [
      'Car Digital Meter Repairs',
      'Bike Digital Meter Repairs',
      'All Cars & Bikes Key Cutting',
      'All Cars & Bikes Key Programming',
      'Digital Bike Meter Photo Modification',
      'All Cars Diagnostics'
    ]
  },
  {
    name: 'LM Car Zone',
    href: '/services/lm-car-zone',
    image: lmCarZoneExterior,
    description: 'Ask the team directly about used-car availability and details.',
    serviceTitles: ['Used Car Sales', 'Used Vehicle Enquiries']
  }
];

const businessPageDetails = {
  '/services/lakshmi-motors': {
    name: 'Lakshmi Motors',
    eyebrow: 'CAR REPAIRS · MAINTENANCE · CARE',
    title: 'Complete care for',
    accent: 'your vehicle',
    description: 'Enquire about vehicle repair, cleaning, bodywork and diagnostics at Lakshmi Motors in Jangareddygudem.',
    introduction: 'Lakshmi Motors is the group’s point of contact for car repair and related vehicle service enquiries. Share your vehicle details and the work you need to discuss.',
    image: serviceWorkshop,
    imageAlt: 'Illustrative automotive workshop and repair service',
    banner: lakshmiMotorsBanner,
    bannerAlt: 'Lakshmi Motors banner featuring mechanical, tinkering, painting, repair and maintenance services.',
    gallery: lakshmiMotorsImages,
    galleryTitle: 'Repair and workshop',
    galleryAccent: 'services',
    galleryDescription: 'Illustrative examples of vehicle repair, painting, diagnostics, cleaning and maintenance.',
    location: locations[0],
    reason: 'Discuss repair and service needs directly with the Lakshmi Motors team, with related parts and digital enquiries available through the group.',
    groupIndex: 0
  },
  '/services/spare-parts': {
    name: 'Laxmi Motors Spare Parts',
    eyebrow: 'SPARE PARTS · REPLACEMENT PARTS',
    title: 'Find the right',
    accent: 'parts support',
    description: 'Ask about car spare parts, accessories and replacement components for your vehicle.',
    introduction: 'Laxmi Motors Spare Parts helps customers make enquiries about automotive replacement parts and accessories. Include the make, model, year and part details when you contact the team.',
    image: sparePartsBattery,
    imageAlt: 'Illustrative automotive spare parts and replacement components',
    banner: sparePartsBanner,
    bannerAlt: 'Lakshmi Motors Spare Parts banner featuring automotive parts for cars and bikes.',
    gallery: sparePartsImages,
    galleryTitle: 'A few parts to',
    galleryAccent: 'get you started',
    galleryDescription: 'These are illustrative images. Ask about the right part for your vehicle; availability is confirmed directly.',
    location: locations[0],
    reason: 'A dedicated place to discuss parts enquiries. Stock and compatibility are confirmed directly with the team.',
    groupIndex: 1
  },
  '/services/digital-motors': {
    name: 'Lakshmi More Digital Motors',
    eyebrow: 'METERS · KEYS · DIAGNOSTICS',
    title: 'Automotive',
    accent: 'digital services',
    description: 'Enquire about car and bike meters, key services and vehicle diagnostics.',
    introduction: 'Lakshmi More Digital Motors is the dedicated contact for car and bike digital meter repairs, key cutting and programming, meter photo modification and car diagnostic enquiries.',
    image: digitalCarDiagnostics,
    imageAlt: 'Illustrative car diagnostic equipment connected to a vehicle',
    banner: digitalMotorsBanner,
    bannerAlt: 'Lakshmi More Digital Motors banner featuring vehicle meters, key programming, key cutting and automotive electronics.',
    gallery: digitalMotorsImages,
    galleryTitle: 'Digital motors',
    galleryAccent: 'in focus',
    galleryDescription: 'Illustrative examples of car and bike meter work, key services and vehicle diagnostics.',
    location: locations[0],
    reason: 'Bring meter, key and diagnostics enquiries together with a specialist group division focused on automotive electronics.',
    groupIndex: 2
  },
  '/services/lm-car-zone': {
    name: 'LM Car Zone',
    eyebrow: 'USED CAR SALES · VEHICLE ENQUIRIES',
    title: 'Your next car',
    accent: 'starts here',
    description: 'Contact LM Car Zone directly to ask about current used-car availability and viewing details.',
    introduction: 'LM Car Zone handles used-car enquiries in Jangareddygudem. Vehicle availability changes, so contact the team for current options, specifications and viewing arrangements.',
    image: galleryToyota,
    imageAlt: 'Illustrative sedan photograph; not a current vehicle listing',
    banner: lmCarZoneBanner,
    bannerAlt: 'LM Car Zone used cars banner featuring a selection of pre-owned vehicles.',
    gallery: lmCarZoneImages,
    galleryTitle: 'Vehicle photos',
    galleryAccent: 'at LM Car Zone',
    galleryDescription: 'Photos shared for reference. Vehicle availability and details may change; please confirm directly with LM Car Zone.',
    location: locations[1],
    reason: 'Speak directly with the local LM Car Zone team about current availability. No live inventory or prices are claimed on this website.',
    groupIndex: 3
  }
};

function PhoneLinks({ className = '' }) {
  return (
    <div className={`phone-links ${className}`}>
      {phones.map((phone) => (
        <a href={`tel:${phone}`} key={phone}>
          <Phone size={15} aria-hidden="true" />
          <span>{phone}</span>
        </a>
      ))}
    </div>
  );
}

function WhatsAppButton({ className = '', children = 'WhatsApp enquiry', business = 'Lakshmi Motors Group', service, ariaLabel }) {
  const icon = <img className="whatsapp-icon" src={whatsappIcon} alt="" aria-hidden="true" />;

  if (!whatsappEnabled) {
    return (
      <button
        className={`button button-whatsapp ${className}`}
        type="button"
        disabled
        aria-label={ariaLabel}
        title="A verified WhatsApp number has not been configured."
      >
        {icon}<span>{children}</span>
      </button>
    );
  }

  return (
    <a
      className={`button button-whatsapp ${className}`}
      href={whatsappUrl(`Hello ${business}, I would like to enquire${service ? ` about ${service}` : ''}.`)}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel}
    >
      {icon}<span>{children}</span>
    </a>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

function PageMetadata() {
  const { pathname } = useLocation();
  const pages = {
    '/': ['Lakshmi Motors Group | Jangareddygudem', 'Car repairs, spare parts, digital meter services and used-car enquiries from Lakshmi Motors Group in Jangareddygudem.'],
    '/about': ['About Lakshmi Motors Group | Jangareddygudem', 'Learn about Lakshmi Motors Group and its four automotive business divisions in Jangareddygudem.'],
    '/services': ['Automotive Services | Lakshmi Motors Group', 'Explore repair, spare parts, digital motors and used-car enquiries from Lakshmi Motors Group.'],
    '/services/lakshmi-motors': ['Car Repairs | Lakshmi Motors Jangareddygudem', 'Enquire about car repairs, cleaning, bodywork, diagnostics and more at Lakshmi Motors.'],
    '/services/spare-parts': ['Car Spare Parts | Lakshmi Motors Jangareddygudem', 'Enquire about car spare parts and replacement components from Laxmi Motors Spare Parts.'],
    '/services/digital-motors': ['Digital Meter Repairs | Lakshmi Motors Jangareddygudem', 'Enquire about car and bike meters, keys, programming and diagnostics at Digital Motors.'],
    '/services/lm-car-zone': ['Used Cars | LM Car Zone Jangareddygudem', 'Contact LM Car Zone for current used-car availability and vehicle enquiries.'],
    '/gallery': ['Automotive Gallery | Lakshmi Motors Group', 'Browse illustrative automotive repair, parts, digital service and vehicle photographs.'],
    '/contact': ['Contact Lakshmi Motors Group | Jangareddygudem', 'Call Lakshmi Motors Group, find both locations or send a WhatsApp enquiry.']
  };
  const [title, description] = pages[pathname] || pages['/'];

  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [title, description]);

  return null;
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
        <div className="container header-inner">
          <NavLink className="brand" to="/" aria-label="Lakshmi Motors home" onClick={() => setMenuOpen(false)}>
            <img src={lakshmiEmblem} alt="" />
            <span><strong>LAKSHMI MOTORS</strong><small>JANGAREDDYGUDEM</small></span>
          </NavLink>
          <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <NavLink
                key={href}
                to={href}
                end={href === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}
              >
                {label}
              </NavLink>
            ))}
            <a className="header-call" href={`tel:${phones[0]}`}><Phone size={15} /> Call now</a>
            <WhatsAppButton className="header-whatsapp">WhatsApp</WhatsAppButton>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, accent, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' is-centered' : ''}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title} {accent && <em>{accent}</em>}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Reveal({ children, className = '' }) {
  const revealRef = useRef(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return undefined;
    }

    element.classList.add('reveal-pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.remove('reveal-pending');
        element.classList.add('reveal-visible');
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={revealRef} className={`reveal ${className}`}>{children}</div>;
}

function PageHero({ eyebrow, title, accent, description, image, imageAlt = '' }) {
  return (
    <section className="page-hero">
      {image && <img className="page-hero-image" src={image} alt={imageAlt} fetchpriority="high" />}
      <div className="page-hero-shade" />
      <div className="container page-hero-content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title} {accent && <em>{accent}</em>}</h1>
        {description && <p className="page-hero-description">{description}</p>}
      </div>
    </section>
  );
}

function LocationCard({ location }) {
  return (
    <article className="location-card">
      <div className="location-card-icon"><MapPin size={21} aria-hidden="true" /></div>
      <p className="eyebrow">JANGAREDDYGUDEM</p>
      <h3>{location.name}</h3>
      <address>{location.address}</address>
      <p className="location-hours"><Clock3 size={16} aria-hidden="true" /> {businessHours}</p>
      <iframe
        className="location-map"
        title={`${location.name} map search`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(location.mapQuery)}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a className="text-link" href={mapUrl(location)} target="_blank" rel="noreferrer">
        Get directions <ArrowRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

function LocationSection({ compact = false }) {
  return (
    <section className={`section location-section${compact ? ' location-section-compact' : ''}`}>
      <div className="container">
        <SectionHeading
          eyebrow="VISIT US"
          title="Two local"
          accent="locations"
          description="Choose the Lakshmi Motors location you want to visit. Map links open a separate Google Maps search."
        />
        <Reveal><div className="location-grid">
          {locations.map((location) => <LocationCard key={location.name} location={location} />)}
        </div></Reveal>
      </div>
    </section>
  );
}

function DivisionCards() {
  return (
    <Reveal><div className="division-grid">
      {divisions.map(({ name, summary, href, icon: Icon, image, imageAlt }) => (
        <article className="division-card" key={name}>
          <Link className="division-card-image" to={href} aria-label={`View ${name}`}>
            <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
          </Link>
          <div className="division-card-body">
            <span className="division-icon"><Icon size={22} aria-hidden="true" /></span>
            <h3>{name}</h3>
            <p>{summary}</p>
            <Link className="text-link" to={href}>View business <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </article>
      ))}
    </div></Reveal>
  );
}

function ServiceDialog({ service, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const dialog = document.querySelector('.service-dialog');
        const focusable = dialog?.querySelectorAll('button, a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  const serviceUrl = `/contact?service=${encodeURIComponent(service.title)}#enquiry`;
  const Icon = service.icon;

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="service-dialog" role="dialog" aria-modal="true" aria-labelledby="service-dialog-title">
        <button className="dialog-close" ref={closeButton} type="button" aria-label="Close service details" onClick={onClose}>
          <X size={21} />
        </button>
        <div className="dialog-icon"><Icon size={28} aria-hidden="true" /></div>
        <p className="eyebrow">SERVICE DETAILS</p>
        <h2 id="service-dialog-title">{service.title}</h2>
        <p>{service.detail}</p>
        <Link className="button button-primary" to={serviceUrl}>Enquire about this service <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}

function ServiceCatalog({ featured = false }) {
  const [selectedService, setSelectedService] = useState(null);
  const shownServices = featured ? services.slice(0, 5) : services;

  return (
    <>
      <Reveal><div className="service-grid">
        {shownServices.map((service, index) => {
          const Icon = service.icon;
          return (
            <button
              className="service-card"
              type="button"
              key={service.title}
              onClick={() => setSelectedService(service)}
              aria-haspopup="dialog"
            >
              <span className="service-card-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="service-card-icon"><Icon size={27} aria-hidden="true" /></span>
              <span className="service-card-title">{service.title}</span>
              <span className="service-card-description">{service.description}</span>
              <span className="service-card-action">View details <ArrowRight size={15} aria-hidden="true" /></span>
            </button>
          );
        })}
      </div></Reveal>
      {featured && (
        <div className="section-action">
          <Link className="button button-primary" to="/services">See all services <ArrowRight size={16} /></Link>
        </div>
      )}
      {selectedService && <ServiceDialog service={selectedService} onClose={() => setSelectedService(null)} />}
    </>
  );
}

function WhyChooseUs() {
  return (
    <section className="section why-section">
      <div className="container">
        <SectionHeading
          eyebrow="WHY LAKSHMI MOTORS"
          title="Support for every"
          accent="automotive need"
          description="One connected brand with distinct teams and enquiries for service, parts, digital motors and used cars."
          centered
        />
        <Reveal><div className="reason-grid">
          {reasons.map(({ title, description, icon: Icon }) => (
            <article className="reason-card" key={title}>
              <span><Icon size={23} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div></Reveal>
      </div>
    </section>
  );
}

function EnquiryForm({ compact = false }) {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get('service') || '';
  const queryBusiness = searchParams.get('business') || '';
  const initialBusiness = businessServiceGroups.some(({ name }) => name === queryBusiness)
    ? queryBusiness
    : businessServiceGroups.find(({ serviceTitles }) => serviceTitles.includes(queryService))?.name || '';
  const initialService = services.some((service) => service.title === queryService) ? queryService : '';
  const [form, setForm] = useState(() => ({
    name: '',
    phone: '',
    business: initialBusiness,
    service: initialService,
    vehicle: '',
    message: ''
  }));
  const [status, setStatus] = useState('');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');

  useEffect(() => {
    setForm((current) => ({
      ...current,
      business: initialBusiness || current.business,
      service: initialService || current.service
    }));
  }, [initialBusiness, initialService]);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setStatus('');
    setPreparedWhatsAppUrl('');
  };
  const selectedBusiness = businessServiceGroups.find(({ name }) => name === form.business);
  const availableServiceTitles = selectedBusiness
    ? selectedBusiness.serviceTitles
    : [...new Set(businessServiceGroups.flatMap(({ serviceTitles }) => serviceTitles))];
  const availableServices = availableServiceTitles
    .map((title) => services.find((service) => service.title === title))
    .filter(Boolean);

  const submit = (event) => {
    event.preventDefault();
    if (!whatsappEnabled) {
      setStatus('WhatsApp is not enabled yet. Nothing was sent. Please call one of the numbers listed on this page.');
      return;
    }

    const message = [
      `Hello ${form.business || 'Lakshmi Motors Group'}, I would like to make an enquiry.`,
      `Name: ${form.name}`,
      `Contact number: ${form.phone}`,
      `Service category: ${form.service || 'General enquiry'}`,
      `Vehicle details: ${form.vehicle || 'Not provided'}`,
      `Message: ${form.message || 'No additional message'}`
    ].join('\n');

    setPreparedWhatsAppUrl(whatsappUrl(message));
    setStatus('Your enquiry is ready. Open WhatsApp to review it and choose whether to send it. The site does not send or store your details.');
  };

  return (
    <form className={`enquiry-form${compact ? ' enquiry-form-compact' : ''}`} id={compact ? undefined : 'enquiry'} onSubmit={submit}>
      <div className="form-heading">
        <p className="eyebrow">CUSTOMER ENQUIRY</p>
        <h2>How can we help?</h2>
        <p>Complete the details below to prepare a message. You can review it in WhatsApp before choosing whether to send it.</p>
      </div>
      <div className="form-fields">
        <label>
          Your name
          <input autoComplete="name" name="name" value={form.name} onChange={update('name')} required />
        </label>
        <label>
          Contact number
          <input
            autoComplete="tel"
            name="phone"
            type="tel"
            inputMode="tel"
            pattern="[0-9]{7,15}"
            title="Enter 7 to 15 digits."
            value={form.phone}
            onChange={update('phone')}
            required
          />
        </label>
        <label>
          Select business
          <select
            name="business"
            value={form.business}
            onChange={(event) => {
              setForm((current) => ({ ...current, business: event.target.value, service: '' }));
              setStatus('');
              setPreparedWhatsAppUrl('');
            }}
            required
          >
            <option value="">Choose a business</option>
            {businessServiceGroups.map(({ name }) => <option value={name} key={name}>{name}</option>)}
          </select>
        </label>
        <label>
          Service category
          <select name="service" value={form.service} onChange={update('service')}>
            <option value="">General enquiry</option>
            {availableServices.map((service) => <option value={service.title} key={service.title}>{service.title}</option>)}
          </select>
        </label>
        <label>
          Vehicle details
          <input name="vehicle" value={form.vehicle} onChange={update('vehicle')} placeholder="Make, model and year (optional)" />
        </label>
        <label className="form-message">
          Enquiry message
          <textarea name="message" rows="4" value={form.message} onChange={update('message')} placeholder="Tell us what you need help with (optional)" />
        </label>
      </div>
      <button className="button button-primary form-submit" type="submit">
        {whatsappEnabled ? 'Prepare WhatsApp enquiry' : 'Prepare enquiry'} <ArrowRight size={16} aria-hidden="true" />
      </button>
      {preparedWhatsAppUrl && (
        <a className="button button-whatsapp form-whatsapp-link" href={preparedWhatsAppUrl} target="_blank" rel="noreferrer">
          <img className="whatsapp-icon" src={whatsappIcon} alt="" aria-hidden="true" /> Open WhatsApp to review
        </a>
      )}
      {!whatsappEnabled && <p className="form-note">WhatsApp is pending a verified business number. Submitting will not send or store your details.</p>}
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

function Home() {
  return (
    <main>
      <section className="home-page-banner" aria-labelledby="home-page-title">
        <h1 className="visually-hidden" id="home-page-title">Lakshmi Motors Group: Car care, service, repair and maintenance</h1>
        <img
          className="home-page-banner-image"
          src={homePageBanner}
          alt="Lakshmi Motors Group automotive banner featuring car service, repairs, maintenance, expert mechanics and trusted workshop services"
          width="1365"
          height="768"
          fetchpriority="high"
        />
        <div className="home-page-banner-actions container">
          <Link className="button button-primary" to="/services">Explore our services <ArrowRight size={16} /></Link>
          <Link className="button button-gold" to="/contact">Contact us <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="section welcome-section">
        <div className="container about-intro-grid">
          <div>
            <p className="eyebrow">WELCOME TO LAKSHMI MOTORS GROUP</p>
            <h2>Automotive support, <em>all in one place.</em></h2>
          </div>
          <div className="about-body">
            <p>Explore four connected businesses serving different automotive needs in Jangareddygudem: vehicle repairs, spare parts, digital meter and key services, and used-car enquiries.</p>
            <p>Choose the team that best fits your enquiry, then contact them directly to discuss service details and availability.</p>
          </div>
        </div>
      </section>

      <section className="section divisions-section">
        <div className="container">
          <SectionHeading
            eyebrow="ONE CONNECTED AUTOMOTIVE BRAND"
            title="Four divisions,"
            accent="one point of contact"
            description="Choose the business division that best matches your automotive enquiry."
          />
          <DivisionCards />
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Automotive support"
            accent="made accessible"
            description="Browse the main service categories and open a card for details."
          />
          <ServiceCatalog featured />
        </div>
      </section>

      <WhyChooseUs />
      <section className="section home-gallery-section">
        <div className="container">
          <SectionHeading
            eyebrow="AUTOMOTIVE GALLERY"
            title="A closer look at"
            accent="our services"
            description="Photos from our business locations, vehicle service areas and spare parts shop."
          />
          <div className="home-gallery-grid">
            {homeGalleryImages.map((image) => (
              <figure key={image.title}>
                <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                <figcaption>{image.category}</figcaption>
              </figure>
            ))}
          </div>
          <div className="section-action">
            <Link className="button button-primary" to="/gallery">View full gallery <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <LocationSection compact />

      <section className="home-contact-cta">
        <div className="container home-contact-cta-inner">
          <div>
            <p className="eyebrow">NEED PROFESSIONAL AUTOMOTIVE SERVICE?</p>
            <h2>Talk to the right team.</h2>
          </div>
          <div className="home-contact-actions">
            <a className="button button-gold" href={`tel:${phones[0]}`}><Phone size={16} /> Call now</a>
            <WhatsAppButton />
            <a className="button button-outline" href={mapUrl(locations[0])} target="_blank" rel="noreferrer"><MapPin size={16} /> Get directions</a>
          </div>
        </div>
      </section>

      <section className="section home-enquiry-section">
        <div className="container home-enquiry-grid">
          <div className="home-enquiry-copy">
            <p className="eyebrow">TALK TO OUR TEAM</p>
            <h2>Have a vehicle question?</h2>
            <p>Share the details of your enquiry. You can review it in WhatsApp before choosing whether to send it, once a verified number is configured.</p>
            <PhoneLinks />
          </div>
          <EnquiryForm compact />
        </div>
      </section>
    </main>
  );
}

function About() {
  return (
    <main>
      <section className="page-image-banner">
        <h1 className="visually-hidden">About Lakshmi Motors Group</h1>
        <img
          src={aboutUsBanner}
          alt="Lakshmi Motors Group showcasing its car repair and service, spare parts, digital motors and used-car divisions."
          width="1536"
          height="768"
          fetchpriority="high"
          decoding="async"
        />
      </section>
      <section className="section about-intro">
        <div className="container about-intro-grid">
          <div>
            <p className="eyebrow">OUR APPROACH</p>
            <h2>Find the right team for your <em>vehicle enquiry.</em></h2>
          </div>
          <div className="about-body">
            <p>Lakshmi Motors is the main automotive brand, with associated business divisions serving different vehicle needs. Customers can get in touch about repairs, replacement parts, digital meters, keys, diagnostics and used cars.</p>
            <p>Each division has its own focus while sharing one connected identity and local presence in Jangareddygudem. Contact the team to discuss availability and the details of your request.</p>
          </div>
        </div>
      </section>
      <section className="section about-divisions">
        <div className="container">
          <SectionHeading eyebrow="OUR BUSINESS DIVISIONS" title="Four names," accent="distinct services" />
          <DivisionCards />
        </div>
      </section>
      <section className="section about-commitment-section">
        <div className="container about-commitment-grid">
          <div>
            <p className="eyebrow">OUR SERVICE APPROACH</p>
            <h2>Clear enquiries. <em>Connected support.</em></h2>
          </div>
          <div className="about-body">
            <p>Customers can choose the relevant business, share their vehicle details and speak with the team about the service they need. The group’s four divisions cover repair, parts, digital services and used-car enquiries.</p>
            <p>Service scope, stock and vehicle availability are confirmed directly with each business. Contact us if you need help finding the right team.</p>
          </div>
        </div>
      </section>
      <LocationSection compact />
    </main>
  );
}

function Services() {
  return (
    <main>
      <section className="page-image-banner">
        <h1 className="visually-hidden">Lakshmi Motors Group automotive services</h1>
        <img
          src={servicesPageBanner}
          alt="Lakshmi Motors Group automotive services: repairs and service, spare parts, digital motors, and used cars."
          width="2048"
          height="768"
          fetchpriority="high"
          decoding="async"
        />
      </section>
      <section className="section services-section">
        <div className="container">
          <SectionHeading
            eyebrow="FOUR CONNECTED BUSINESSES"
            title="Choose the right"
            accent="automotive team"
            description="Each Lakshmi Motors Group business has a distinct focus. Photographs are illustrative; confirm service details and availability directly with the relevant team."
          />
          <div className="business-service-groups">
            {businessServiceGroups.map((group) => {
              const business = divisions.find(({ name }) => name === group.name);
              const Icon = business?.icon || CarFront;
              return (
                <article className="business-service-group" key={group.name}>
                  <img src={group.image} alt="" loading="lazy" decoding="async" />
                  <div className="business-service-group-content">
                    <p className="eyebrow"><Icon size={15} aria-hidden="true" /> BUSINESS {businessServiceGroups.indexOf(group) + 1}</p>
                    <h2>{group.name}</h2>
                    <p>{group.description}</p>
                    <ul>
                      {group.serviceTitles.map((title) => <li key={title}>{title}</li>)}
                    </ul>
                    <div className="business-service-actions">
                      <Link className="button button-primary" to={group.href}>View details <ArrowRight size={16} /></Link>
                      <WhatsAppButton business={group.name}>WhatsApp enquiry</WhatsAppButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section services-all-section">
        <div className="container">
          <SectionHeading
            eyebrow="SERVICE DETAILS"
            title="Browse all"
            accent="service enquiries"
            description="Select a service for more details and a pre-filled contact form."
          />
          <ServiceCatalog />
        </div>
      </section>
    </main>
  );
}

function BusinessPage({ page }) {
  const group = businessServiceGroups[page.groupIndex];
  const business = divisions.find(({ name }) => name === page.name);
  const Icon = business?.icon || CarFront;
  const pageServices = group.serviceTitles
    .map((title) => services.find((service) => service.title === title))
    .filter(Boolean);

  return (
    <main>
      {page.banner ? (
        <section className="page-image-banner">
          <h1 className="visually-hidden">{page.name} in Jangareddygudem</h1>
          <img
            src={page.banner}
            alt={page.bannerAlt}
            fetchpriority="high"
            decoding="async"
          />
        </section>
      ) : (
        <PageHero
          eyebrow={page.eyebrow}
          title={page.title}
          accent={page.accent}
          description={page.description}
          image={page.image}
          imageAlt={page.imageAlt}
        />
      )}
      <section className="section business-introduction">
        <div className="container business-introduction-grid">
          <div className="business-introduction-copy">
            <p className="eyebrow"><Icon size={16} aria-hidden="true" /> ABOUT THIS BUSINESS</p>
            <h2>{page.name} <em>in Jangareddygudem.</em></h2>
            <p>{page.introduction}</p>
            <div className="business-page-actions">
              <a className="button button-primary" href={`tel:${phones[0]}`}><Phone size={16} /> Call now</a>
              <WhatsAppButton business={page.name} />
              <a className="button button-outline" href={mapUrl(page.location)} target="_blank" rel="noreferrer"><MapPin size={16} /> Get directions</a>
            </div>
          </div>
          <LocationCard location={page.location} />
        </div>
      </section>
      {page.gallery && (
        <section className="section business-image-gallery">
          <div className="container">
            <SectionHeading
              eyebrow={page.name.toUpperCase()}
              title={page.galleryTitle}
              accent={page.galleryAccent}
              description={page.galleryDescription}
            />
            <div className={page.groupIndex === 1 ? 'spare-parts-grid' : 'business-photo-grid'}>
              {page.gallery.map((image) => (
                <figure className={page.groupIndex === 1 ? 'spare-part-card' : 'business-photo-card'} key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  <figcaption>{image.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section business-services-section">
        <div className="container">
          <SectionHeading
            eyebrow={`${page.name.toUpperCase()} SERVICES`}
            title="Services and"
            accent="enquiries"
            description="Choose a service to ask a specific question. Confirm details and availability directly with the business."
          />
          <div className="business-detail-service-grid">
            {pageServices.map((service) => {
              const ServiceIcon = service.icon;
              return (
                <article className="business-detail-service" key={service.title}>
                  <span><ServiceIcon size={23} aria-hidden="true" /></span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="business-detail-service-actions">
                    <Link className="text-link" to={`/contact?business=${encodeURIComponent(page.name)}&service=${encodeURIComponent(service.title)}#enquiry`}>Ask about this service <ArrowRight size={15} /></Link>
                    <WhatsAppButton className="business-service-whatsapp" business={page.name} service={service.title}>WhatsApp</WhatsAppButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section business-why-section">
        <div className="container business-why-card">
          <span className="business-why-icon"><ShieldCheck size={28} aria-hidden="true" /></span>
          <div>
            <p className="eyebrow">WHY CONTACT {page.name.toUpperCase()}</p>
            <h2>A focused team for <em>your enquiry.</em></h2>
            <p>{page.reason}</p>
            <Link className="button button-primary" to={`/contact?business=${encodeURIComponent(page.name)}#enquiry`}>Send an enquiry <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <section className="section related-businesses-section">
        <div className="container">
          <SectionHeading eyebrow="CONNECTED BUSINESSES" title="Explore the"
            accent="Lakshmi Motors Group" description="Find related automotive services and enquiry teams." />
          <div className="related-business-links">
            {divisions.filter((item) => item.name !== page.name).map((item) => (
              <Link to={item.href} key={item.name}>{item.name}<ArrowRight size={16} aria-hidden="true" /></Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function GalleryLightbox({ images, imageIndex, onChange, onClose }) {
  const closeButton = useRef(null);
  const image = images[imageIndex];

  useEffect(() => {
    const previousFocus = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((imageIndex + 1) % images.length);
      if (event.key === 'ArrowLeft') onChange((imageIndex - 1 + images.length) % images.length);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [images.length, imageIndex, onChange, onClose]);

  return (
    <div className="lightbox-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Image preview">
        <button className="lightbox-close" ref={closeButton} type="button" aria-label="Close image preview" onClick={onClose}><X /></button>
        <button className="lightbox-arrow lightbox-previous" type="button" aria-label="Previous image" onClick={() => onChange((imageIndex - 1 + images.length) % images.length)}><ChevronLeft /></button>
        <figure>
          <img src={image.src} alt={image.alt} />
          <figcaption>{image.title} <span>{imageIndex + 1} / {images.length}</span></figcaption>
        </figure>
        <button className="lightbox-arrow lightbox-next" type="button" aria-label="Next image" onClick={() => onChange((imageIndex + 1) % images.length)}><ChevronRight /></button>
      </section>
    </div>
  );
}

function Gallery() {
  const [imageIndex, setImageIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const close = () => setImageIndex(null);
  const categories = ['All', ...new Set(galleryImages.map((image) => image.category))];
  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((image) => image.category === activeCategory);

  return (
    <main>
      <section className="page-image-banner">
        <h1 className="visually-hidden">Lakshmi Motors Group automotive gallery</h1>
        <img
          src={galleryBanner}
          alt="Lakshmi Motors Group automotive banner featuring vehicle repairs, diagnostics, wheel alignment, detailing, key services and used cars."
          fetchpriority="high"
          decoding="async"
        />
      </section>
      <section className="section gallery-section">
        <div className="container">
          <SectionHeading eyebrow="REPAIR · PARTS · DIGITAL · VEHICLES" title="A closer"
            accent="look" description="These photographs are illustrative and are not represented as completed Lakshmi Motors customer work. Select a category or photo to explore." />
          <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
            {categories.map((category) => (
              <button
                className={`gallery-filter${activeCategory === category ? ' is-active' : ''}`}
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setImageIndex(null);
                }}
              >
                {category}
              </button>
            ))}
          </div>
          <Reveal><div className="gallery-grid">
            {filteredImages.map((image, index) => (
              <button className="gallery-card" type="button" key={`${image.category}-${image.title}-${index}`} onClick={() => setImageIndex(index)} aria-label={`Preview ${image.title}`}>
                <img src={image.src} alt={image.alt} loading="eager" decoding="async" />
                <span>{image.title}<ArrowRight size={16} aria-hidden="true" /></span>
              </button>
            ))}
          </div></Reveal>
        </div>
      </section>
      {imageIndex !== null && <GalleryLightbox images={filteredImages} imageIndex={imageIndex} onChange={setImageIndex} onClose={close} />}
    </main>
  );
}

function Contact() {
  return (
    <main>
      <section className="page-image-banner">
        <h1 className="visually-hidden">Contact Lakshmi Motors Group</h1>
        <img
          src={contactPageBanner}
          alt="Lakshmi Motors car care, service, repair, maintenance and trusted workshop banner."
          width="1536"
          height="768"
          fetchpriority="high"
          decoding="async"
        />
      </section>
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-intro">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Speak with our <em>team.</em></h2>
            <p>Call any of the numbers below or choose a business in the enquiry form. WhatsApp opens a prepared message for you to review before sending.</p>
            <h3>Call Lakshmi Motors</h3>
            <PhoneLinks />
            <div className="hours-panel"><Clock3 size={20} /><div><strong>Business hours</strong><span>{businessHours}</span></div></div>
            <WhatsAppButton>WhatsApp enquiry</WhatsAppButton>
            {!whatsappEnabled && <p className="contact-note">WhatsApp is unavailable. Please call one of the numbers listed here.</p>}
          </div>
          <EnquiryForm />
        </div>
      </section>
      <LocationSection />
    </main>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <div className="container">
        <p className="eyebrow">PAGE NOT FOUND</p>
        <h1>This page is not available.</h1>
        <Link className="button button-primary" to="/">Return to home <ArrowRight size={16} /></Link>
      </div>
    </main>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <NavLink className="brand footer-brand" to="/">
            <img src={lakshmiEmblem} alt="" />
            <span><strong>LAKSHMI MOTORS</strong><small>JANGAREDDYGUDEM</small></span>
          </NavLink>
          <p>Automotive service, spare parts, digital motors and used-car enquiries under one connected brand.</p>
        </div>
        <div className="footer-column">
          <h2>Business divisions</h2>
          {divisions.map(({ name, href }) => <Link key={name} to={href}>{name}</Link>)}
          <h2 className="footer-subheading">Explore</h2>
          {navigation.filter(([label]) => label !== 'Home').map(([label, href]) => <NavLink key={href} to={href}>{label}</NavLink>)}
        </div>
        <div className="footer-column footer-contact">
          <h2>Locations & contact</h2>
          {locations.map((location) => <div className="footer-address" key={location.name}><strong>{location.name}</strong><span>{location.address}</span></div>)}
          <PhoneLinks />
          <p className="footer-hours"><Clock3 size={15} /> {businessHours}</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  return (
    <div className="floating-actions">
      <a className="floating-call" href={`tel:${phones[0]}`} aria-label="Call Lakshmi Motors"><Phone size={20} aria-hidden="true" /></a>
      <WhatsAppButton
        className="floating-whatsapp"
        business="Lakshmi Motors Group"
        ariaLabel="Send a WhatsApp enquiry"
        children=""
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <PageMetadata />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          {Object.entries(businessPageDetails).map(([path, page]) => <Route path={path} element={<BusinessPage page={page} />} key={path} />)}
          <Route path="/spare-parts" element={<Navigate to="/services/spare-parts" replace />} />
          <Route path="/digital-motors" element={<Navigate to="/services/digital-motors" replace />} />
          <Route path="/used-cars" element={<Navigate to="/services/lm-car-zone" replace />} />
          <Route path="/lm-car-zone" element={<Navigate to="/services/lm-car-zone" replace />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <SiteFooter />
      <FloatingActions />
    </BrowserRouter>
  );
}

export default App;
