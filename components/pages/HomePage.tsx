
import React from 'react';
import Header from '../Header';
import Footer from '../Footer';

interface HomePageProps {
  onStart: () => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in text-center">
    <div className="flex justify-center items-center mb-4 text-brand-blue">{icon}</div>
    <h3 className="font-sans font-bold text-xl mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const TestimonialCard: React.FC<{ quote: string; author: string }> = ({ quote, author }) => (
    <div className="bg-white p-6 rounded-lg shadow-md animate-fade-in">
        <p className="text-lg italic text-gray-700 mb-4">"{quote}"</p>
        <p className="font-bold text-right text-brand-blue">- {author}</p>
    </div>
);


const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
  return (
    <>
      <Header onGoHome={() => {}}/>
      <main>
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=2574&auto=format&fit=crop')` }}>
          <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div className="relative text-center p-4 animate-fade-in max-w-5xl">
            <h1 className="font-sans font-black text-4xl md:text-6xl mb-4 drop-shadow-lg leading-tight">
              ලිපි, තෑගි, ආරාධනා සහ <br/>
              <span className="text-yellow-400">රජයේ දඩ ගෙවීම්</span> එකම තැනකින්!
            </h1>
            <p className="font-sans text-xl md:text-2xl mb-8 drop-shadow-md">
              ඩිජිටල් ලෝකයේ පහසුව සමඟ, ආදරණීයයන්ට තෑගි යවන්න, උත්සව ආරාධනා යවන්න.
              <br/><span className="text-sm opacity-80 mt-2 block">Letters | Gifts | Invitations | Printing | Fine Payments</span>
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4 flex-wrap">
                <button onClick={onStart} className="bg-brand-blue text-white font-bold text-lg py-3 px-8 rounded-full hover:bg-brand-blue-dark transition-transform duration-300 transform hover:scale-105 shadow-lg">
                සියල්ල ආරම්භ කරන්න
                </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">අපගේ සේවාවන්</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              <FeatureCard icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="currentColor" className="text-brand-blue"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>} title="Letters" description="ලිපි මුද්‍රණය කර තැපැල් කරන්න." />
              <FeatureCard icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>} title="Gifts" description="මල් සහ තෑගි ගෙදරටම යවන්න." />
              <FeatureCard icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} title="Invitations" description="උත්සව සඳහා ආරාධනා පත්‍ර." />
              <FeatureCard icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>} title="Printing" description="බැනර් සහ ෆ්ලයිස් මුද්‍රණය." />
              <FeatureCard icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>} title="Fines" description="රථවාහන සහ දඩ මුදල් ගෙවන්න." />
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-12">අපගේ පාරිභෝගිකයින් පවසන දේ</h2>
                <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <TestimonialCard quote="මගේ පෙම්වතියට උපන්දිනයට මල් සහ චොකලට් යැව්වා. වෙලාවටම ලැබිලා තිබුණා." author="නිශාන්, කොළඹ" />
                    <TestimonialCard quote="රථවාහන දඩයක් ගෙවන්න තැපැල් කන්තෝරුවට යන්න ඕන වුණේ නෑ. OnePost එකෙන් ගෙදර ඉඳන්ම ගෙව්වා." author="සුරේෂ්, ගාල්ල" />
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;