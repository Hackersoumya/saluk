import { useState, useEffect } from 'react';
import { MapPin, Phone, Instagram, Facebook, Flower2, Clock, Navigation, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import storefrontImage from './assets/images/regenerated_image_1781498233382.png';
import interiorImage from './assets/images/regenerated_image_1781498273892.png';
import galleryImg5 from './assets/images/regenerated_image_1781498585035.png';

import galleryImg1 from './assets/images/regenerated_image_1781498846785.jpg';
import galleryImg2 from './assets/images/regenerated_image_1781498844578.jpg';
import galleryImg3 from './assets/images/regenerated_image_1781498758424.png';
import galleryImg4 from './assets/images/regenerated_image_1781498799390.png';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const galleryImages = [
    galleryImg1,
    galleryImg2,
    galleryImg3,
    galleryImg4,
    galleryImg5
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [galleryImages.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    const navHeight = 96; // Offset for sticky nav
    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 1200; // Slow smooth scroll duration (ms)
    let start: number | null = null;

    // Easing function for smooth acceleration and deceleration
    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const percentage = Math.min(progress / duration, 1);
      
      window.scrollTo(0, startPosition + distance * easeInOutCubic(percentage));

      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-yellow-200 flex justify-center overflow-x-hidden">
      <div className="w-full max-w-[1440px] border-x border-slate-200 bg-white flex flex-col relative shadow-2xl">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className="px-5 md:px-12">
            <div className="flex justify-between items-center h-20 md:h-24">
              <div className="flex items-center gap-3 md:gap-4">
                <Flower2 className="w-5 h-5 md:w-6 md:h-6 text-red-600" strokeWidth={2} />
                <span className="font-light tracking-[0.3em] uppercase text-slate-900 text-lg md:text-2xl">Shaluk</span>
              </div>
              <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-widest text-slate-500 font-medium">
                <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-red-600 transition-colors">Our Story</a>
                <a href="#collection" onClick={(e) => scrollToSection(e, 'collection')} className="hover:text-red-600 transition-colors">Collection</a>
                <a href="#gallery" onClick={(e) => scrollToSection(e, 'gallery')} className="hover:text-red-600 transition-colors">Gallery</a>
                <a href="#visit" onClick={(e) => scrollToSection(e, 'visit')} className="hover:text-red-600 transition-colors">Visit Us</a>
              </div>
              <button 
                className="md:hidden text-slate-600 p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
          
          {/* Mobile Menu Content */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-b border-slate-200 absolute w-full shadow-lg z-40 animate-fade-in">
              <div className="flex flex-col py-6 px-8 gap-6 text-[11px] uppercase tracking-widest text-slate-700 font-medium bg-sky-50/50">
                <a href="#about" className="hover:text-red-600 transition-colors border-b border-slate-200 pb-3" onClick={(e) => scrollToSection(e, 'about')}>Our Story</a>
                <a href="#collection" className="hover:text-red-600 transition-colors border-b border-slate-200 pb-3" onClick={(e) => scrollToSection(e, 'collection')}>Collection</a>
                <a href="#gallery" className="hover:text-red-600 transition-colors border-b border-slate-200 pb-3" onClick={(e) => scrollToSection(e, 'gallery')}>Gallery</a>
                <a href="#visit" className="hover:text-red-600 transition-colors pb-3" onClick={(e) => scrollToSection(e, 'visit')}>Visit Us</a>
              </div>
            </div>
          )}
        </nav>

        <main>
          {/* Hero Section */}
          <section id="about" className="border-b border-slate-200">
            <div className="grid md:grid-cols-12 gap-0 items-stretch min-h-[70vh] md:min-h-[80vh]">
              <div className="col-span-12 md:col-span-5 flex flex-col justify-center px-6 sm:px-8 md:px-12 py-12 md:py-16 border-b md:border-b-0 md:border-r border-slate-200 space-y-6 md:space-y-8">
                <div className="inline-block px-3 py-1 border border-yellow-400 bg-yellow-50 rounded-full text-[9px] uppercase tracking-tighter text-yellow-700 font-bold self-start">
                  স্থাপিত ২০১৮
                </div>
                <h1 className="font-serif leading-[1.1] md:leading-[1.1] italic text-slate-900 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                  প্রতিটি সুতোয় <br className="hidden sm:block" />
                  <span className="text-red-600">বোনা আভিজাত্য</span>
                </h1>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-sm font-light">
                  অপূর্ব শাড়ি এবং প্রিমিয়াম কাপড়ের অনন্য সংগ্রহ। শালুক-এ আসুন আর আপনার আগামী উৎসবের জন্য বেছে নিন নিখুঁত সাজ।
                </p>
                <div className="flex gap-4 pt-4">
                  <a href="#visit" className="px-8 py-4 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2 inline-flex w-max shadow-sm shadow-red-200">
                    <Navigation className="w-3 h-3" />
                    পথনির্দেশ
                  </a>
                </div>
              </div>
              
              {/* Storefront Image */}
              <div className="col-span-12 md:col-span-7 flex flex-col p-6 md:p-8 gap-6 md:gap-8 bg-sky-50">
                <div className="flex-1 border-2 border-solid border-white bg-white relative group flex items-center justify-center overflow-hidden min-h-[250px] sm:min-h-[350px] md:min-h-[400px] shadow-sm">
                  <img src={storefrontImage} alt="Shaluk Storefront" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                  
                  {/* Artistic corner markers */}
                  <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white z-10 drop-shadow-md"></div>
                  <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white z-10 drop-shadow-md"></div>
                  <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white z-10 drop-shadow-md"></div>
                  <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white z-10 drop-shadow-md"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Collection/Interior Section */}
          <section id="collection" className="border-b border-slate-200 bg-white">
            <div className="grid md:grid-cols-12 gap-0 items-stretch">
              <div className="col-span-12 flex flex-col items-center text-center px-5 sm:px-8 md:px-12 py-10 md:py-16 border-b border-slate-200 bg-red-600">
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-3 md:mb-6 italic leading-[1.2] md:leading-[1.1]">Our Magnificent Collection</h2>
                <p className="text-red-100 text-sm md:text-base font-light max-w-xl leading-relaxed px-2 md:px-0">
                  Immerse yourself in a vibrant kaleidoscope of colors. From traditional handlooms to modern party wear, our carefully organized shelves hold a saree for every story.
                </p>
              </div>

              <div className="col-span-12 grid md:grid-cols-12 gap-0">
                {/* Interior Image */}
                <div className="col-span-12 md:col-span-7 p-5 sm:p-6 md:p-8 bg-white border-b md:border-b-0 md:border-r border-slate-200">
                  <div className="aspect-[16/10] w-full border-2 border-solid border-yellow-100 bg-yellow-50 flex items-center justify-center relative overflow-hidden min-h-[200px] sm:min-h-[250px] md:min-h-[300px] shadow-inner">
                     <img src={interiorImage} alt="Inside Shaluk Boutique" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                     
                     <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white z-10 drop-shadow-md"></div>
                     <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white z-10 drop-shadow-md"></div>
                     <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white z-10 drop-shadow-md"></div>
                     <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white z-10 drop-shadow-md"></div>
                  </div>
                </div>
                
                <div className="col-span-12 md:col-span-5 space-y-0 flex flex-col justify-center bg-sky-50">
                  <div className="px-5 sm:px-8 md:px-12 py-8 md:py-12 border-b border-sky-100 space-y-3 md:space-y-4">
                    <h3 className="text-[10px] uppercase tracking-widest text-sky-800 font-bold flex items-center gap-2 sm:gap-3">
                       <span className="w-3 sm:w-4 h-[1px] bg-sky-400 inline-block"></span>
                       বৈচিত্র্যময় সম্ভার
                    </h3>
                    <p className="text-slate-600 text-sm md:text-base font-light leading-relaxed">
                      নিখুঁতভাবে সাজানো প্রিমিয়াম কাপড়ের এক বিশাল সমাহার ঘুরে দেখুন। আমাদের সংগ্রহে রয়েছে অনবদ্য কারুকার্য এবং অতুলনীয় গুণমান।
                    </p>
                  </div>
                  <div className="px-5 sm:px-8 md:px-12 py-8 md:py-12 space-y-3 md:space-y-4">
                    <h3 className="text-[10px] uppercase tracking-widest text-sky-800 font-bold flex items-center gap-2 sm:gap-3">
                       <span className="w-3 sm:w-4 h-[1px] bg-sky-400 inline-block"></span>
                       স্বাচ্ছন্দ্যময় পরিবেশ
                    </h3>
                    <p className="text-slate-600 text-sm md:text-base font-light leading-relaxed">
                      সময় নিয়ে বেছে নিন। আমাদের আরামদায়ক বসার জায়গায় বিশ্রাম নিন, আর আমরা আপনার রুচিসম্মত সেরা শাড়িগুলো আপনার সামনে তুলে ধরবো।
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section id="gallery" className="border-b border-slate-200 bg-sky-50 py-12 md:py-24 overflow-hidden">
            <div className="flex flex-col items-center text-center px-6 md:px-12 mb-8 md:mb-12">
              <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4 md:mb-6 italic leading-[1.1]">Gallery</h2>
              <p className="text-slate-600 text-sm md:text-base font-light max-w-xl leading-relaxed">
                Take a glimpse into our exclusive collection through these carefully curated highlights.
              </p>
            </div>
            
            <div className="relative max-w-5xl mx-auto px-4 md:px-12 group">
              <div className="relative h-[60vh] md:h-[80vh] overflow-hidden bg-white shadow-xl shadow-sky-900/5 group">
                {/* Images */}
                <div 
                  className="flex h-full transition-transform duration-700 ease-in-out" 
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {galleryImages.map((src, idx) => (
                    <div key={idx} className="w-full h-full flex-shrink-0 relative">
                      <img src={src} alt={`Gallery slide ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>

                {/* Decorative border */}
                <div className="absolute inset-4 border border-white/50 z-10 pointer-events-none mix-blend-overlay"></div>

                {/* Navigation Buttons */}
                <button 
                  onClick={prevSlide}
                  className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur flex items-center justify-center rounded-full shadow-lg text-slate-800 transition-all opacity-0 group-hover:opacity-100 z-20"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur flex items-center justify-center rounded-full shadow-lg text-slate-800 transition-all opacity-0 group-hover:opacity-100 z-20"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Indicators */}
              <div className="flex justify-center gap-3 mt-8">
                {galleryImages.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-red-600' : 'w-4 bg-red-600/30'} rounded-full`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Info & Location Section */}
          <section id="visit" className="bg-white">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-200 bg-white">
                <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-8 md:mb-12 italic leading-[1.1]">আজই আসুন শালুক-এ</h2>
                
                <div className="space-y-8 md:space-y-10">
                  <div className="flex gap-6">
                    <Phone className="w-5 h-5 text-sky-500 shrink-0" strokeWidth={2} />
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-slate-400 mb-2 font-bold">যোগাযোগ</p>
                      <p className="text-sm text-slate-700 font-light">+91 99334 37005</p>
                      <p className="text-sm text-slate-700 font-light">+91 83439 36103</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-6">
                    <Clock className="w-5 h-5 text-sky-500 shrink-0" strokeWidth={2} />
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-slate-400 mb-2 font-bold">খোলার সময়</p>
                      <p className="text-sm text-slate-700 font-light">সোমবার - রবিবার</p>
                      <p className="text-sm text-slate-700 font-light">সকাল ১০:০০ - রাত ৯:০০</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <MapPin className="w-5 h-5 text-sky-500 shrink-0" strokeWidth={2} />
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-slate-400 mb-2 font-bold">ঠিকানা</p>
                      <p className="text-sm text-slate-700 font-light max-w-[250px] mb-3">গুগলের ম্যাপে আমাদের বুটিকের অবস্থান খুঁজুন।</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Visuals */}
              <div className="p-6 md:p-8 flex items-center justify-center min-h-[350px] md:min-h-[400px] relative group bg-sky-50">
                <div className="absolute inset-8 border-2 border-solid border-white bg-slate-100 flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d139136.09232683416!2d87.8270587!3d23.2614461!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f837e54437bc47%3A0x7cf9b89e2c100321!2sShaluk!5e1!3m2!1sen!2sin!4v1781492053041!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 z-0"></iframe>
                  
                  <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-sky-400 z-10 pointer-events-none"></div>
                  <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-sky-400 z-10 pointer-events-none"></div>
                  <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-sky-400 z-10 pointer-events-none"></div>
                  <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-sky-400 z-10 pointer-events-none"></div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 flex flex-col w-full mt-auto">
          {/* Extended Information Section */}
          <div className="py-12 md:py-16 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 border-b border-slate-200">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Flower2 className="w-6 h-6 text-red-600" strokeWidth={2} />
                <span className="font-light tracking-[0.3em] uppercase text-slate-900 text-xl">Shaluk</span>
              </div>
              <p className="text-sm text-slate-600 font-light leading-relaxed">
                Elegance woven into every thread. Your premier destination for hand-picked, exquisite sarees and vibrant ethnic wear.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-800 font-bold">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-600 font-light">
                <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-red-600 transition-colors">Our Story</a></li>
                <li><a href="#collection" onClick={(e) => scrollToSection(e, 'collection')} className="hover:text-red-600 transition-colors">Collection</a></li>
                <li><a href="#visit" onClick={(e) => scrollToSection(e, 'visit')} className="hover:text-red-600 transition-colors">Visit Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Testimonials</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-800 font-bold">Customer Care</h4>
              <ul className="space-y-4 text-sm text-slate-600 font-light">
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Returns & Exchanges</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-800 font-bold">Newsletter</h4>
              <p className="text-sm text-slate-600 font-light">Subscribe to receive updates, access to exclusive deals, and more.</p>
              <div className="flex mt-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-sky-50 border border-sky-200 border-r-0 text-slate-800 text-sm px-4 py-3 w-full focus:outline-none focus:border-red-400 font-light rounded-l min-w-0"
                />
                <button className="bg-red-600 text-white px-4 md:px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors whitespace-nowrap shadow-sm shadow-red-200 rounded-r flex-shrink-0">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="py-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 w-full text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></div>
              <span className="text-[10px] uppercase tracking-widest text-slate-600 font-bold">এখন খোলা আছে</span>
            </div>
            
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <p>&copy; {new Date().getFullYear()} শালুক বুটিক. সর্বসত্ব সংরক্ষিত.</p>
              <span className="hidden md:inline-block w-1 h-1 bg-slate-300 rounded-full"></span>
              <p className="normal-case tracking-normal font-medium text-slate-500">This website made by <a href="http://novelladigital.shop" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors uppercase tracking-widest text-[9px] font-bold border-b border-slate-300 hover:border-red-500 pb-0.5 ml-1">DW corporation</a></p>
            </div>
            
            <div className="flex gap-8">
              <a href="#" aria-label="Instagram" className="text-sky-500 hover:text-red-600 transition-colors">
                <Instagram className="w-5 h-5 md:w-4 md:h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="text-sky-500 hover:text-red-600 transition-colors">
                <Facebook className="w-5 h-5 md:w-4 md:h-4" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
