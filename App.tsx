import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, ChevronLeft, BookOpen, Star, Quote, 
  CheckCircle2, ShieldCheck, Heart, Sparkles, 
  CreditCard, MessageCircle, PlayCircle 
} from 'lucide-react';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      h1: "رحلتك نحو إتقان كتاب الله تبدأ من هنا",
      body: 'أكاديمية "وسيلة".. بيئة قرآنية متكاملة تجمع بين أصالة التلقي وحداثة التعليم المباشر، لنرافقك خطوة بخطوة نحو حفظ وتلاوة القرآن الكريم بسكينة واطمئنان.',
      primaryCTA: "احجز حلقتك التجريبية مجاناً",
      secondaryCTA: "تصفح مساراتنا"
    },
    {
      h1: "اغرس في قلب طفلك نور القرآن",
      body: "مناهج تربوية متخصصة صُممت بعناية لتناسب أعمار أبنائكم، لنؤسسهم على حب القرآن بنطق صحيح وحفظ متقن، ضمن بيئة تفاعلية آمنة ومحفزة.",
      primaryCTA: "سجل لطفلك الآن"
    },
    {
      h1: "إجازتك القرآنية بسند متصل.. في وقتك الخاص",
      body: "حلقات فردية مرنة تراعي انشغالاتك، مع نخبة من المعلمين والمعلمات المجازين. نوفر مساحة مخصصة للنساء لضمان الخصوصية التامة والراحة المطلقة.",
      primaryCTA: "ابدأ رحلة الإتقان"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-[#070B19] text-white font-['Readex_Pro'] overflow-x-hidden selection:bg-[#EAB308]/30">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Kufam:wght@400;600;700&family=Readex+Pro:wght@300;400;600;700&display=swap');
        @keyframes custom-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        .animate-custom-float { animation: custom-float 6s ease-in-out infinite; }
      `}} />

      {/* Ambient Light Leaks */}
      <div className="fixed top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#EAB308]/10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#021C1E] rounded-full blur-[150px] pointer-events-none z-0" />

      <main className="relative z-10 flex flex-col gap-32 pb-24">
        
        {/* 1. Hero Section (Dynamic Carousel) */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-10">
          <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col justify-center items-center text-center">
            
            <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_0_40px_rgba(234,179,8,0.1)] p-10 md:p-16 min-h-[450px] flex items-center">
              
              {/* Carousel Content */}
              <div className="w-full transition-opacity duration-700 ease-in-out" key={currentSlide}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
                  <Sparkles className="w-4 h-4 text-[#EAB308]" />
                  <span className="text-sm text-[#EAB308] font-medium">أكاديمية وسيلة</span>
                </div>
                <h1 className="font-['Kufam'] text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.3] mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                  {slides[currentSlide].h1}
                </h1>
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-10">
                  {slides[currentSlide].body}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button className="bg-gradient-to-r from-[#EAB308] to-yellow-600 text-[#070B19] px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(234,179,8,0.5)] hover:shadow-[0_0_30px_rgba(234,179,8,0.7)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                    {slides[currentSlide].primaryCTA}
                  </button>
                  {slides[currentSlide].secondaryCTA && (
                    <button className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                      <PlayCircle className="w-5 h-5" />
                      {slides[currentSlide].secondaryCTA}
                    </button>
                  )}
                </div>
              </div>

              {/* Navigation Arrows */}
              <button onClick={prevSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#EAB308]/20 border border-white/10 text-white hover:text-[#EAB308] backdrop-blur-md transition-all z-20">
                <ChevronRight className="w-6 h-6" />
              </button>
              <button onClick={nextSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#EAB308]/20 border border-white/10 text-white hover:text-[#EAB308] backdrop-blur-md transition-all z-20">
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex gap-3 mt-8 justify-center">
              {slides.map((_, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-500 ${currentSlide === idx ? 'w-10 bg-[#EAB308] shadow-[0_0_10px_rgba(234,179,8,0.8)]' : 'w-2 bg-white/30 hover:bg-white/50'}`}
                />
              ))}
            </div>
            
          </div>
        </section>

        {/* 2. About Us */}
        <section className="max-w-5xl mx-auto px-6 w-full relative">
          <div className="bg-[#021C1E]/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10 md:p-16 shadow-[0_0_50px_rgba(2,28,30,0.5)] text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#EAB308]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <BookOpen className="w-16 h-16 text-[#EAB308] drop-shadow-[0_0_15px_rgba(234,179,8,0.5)] mx-auto mb-6" />
            <h2 className="font-['Kufam'] text-3xl md:text-4xl font-bold text-white mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)] relative z-10">
              أكاديمية وسيلة: حيث يلتقي الوقار بالاحترافية
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto mb-10 relative z-10">
              نحن لسنا مجرد منصة تعليمية، بل عائلة قرآنية تحتضن طموحك في حفظ كتاب الله. في "وسيلة"، نؤمن أن لكل طالب مساره الخاص وقدراته المتفردة؛ لذا صممنا تجربة تعليمية استثنائية تدمج بين الرعاية الشخصية الحانية، المناهج العلمية الرصينة، والكفاءات المعتمدة، لنصل بك وبأبنائك إلى أعلى مراتب الإتقان في بيئة يملؤها الاحترام والوقار.
            </p>
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3 rounded-full font-medium backdrop-blur-md transition-all relative z-10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              تعرف على رؤيتنا
            </button>
          </div>
        </section>

        {/* 3. Our Programs */}
        <section className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center mb-16">
            <h2 className="font-['Kufam'] text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              مسارات قرآنية صُممت لتناسب الجميع
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#EAB308] to-transparent mx-auto opacity-50" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                title: "تاج الوقار التأسيسي",
                body: "نمهد طريق براعمنا نحو الحروف النورانية بأسلوب تفاعلي ممتع، يحببهم في كلام الله ويبني لديهم أساساً متيناً للنطق الصحيح منذ خطواتهم الأولى.",
                cta: "ابدأ تأسيس طفلك"
              },
              {
                title: "تاج الوقار الأساسي",
                body: "برنامج متكامل يرافق طفلك في رحلة الحفظ والتلاوة، مع متابعة دقيقة لغرس القيم القرآنية النبيلة وتعزيز ثقته بنفسه أثناء القراءة.",
                cta: "احجز مقعده الآن"
              },
              {
                title: "برنامج الإتقان",
                body: "حلقات فردية تفاعلية بمرونة تامة لتناسب جدولك المزدحم، أياً كان مستواك الحالي. بدءاً من تصحيح التلاوة وحتى نيل الإجازة بسند متصل. مع توفير معلمات مجازات لأخواتنا لتجربة تعليمية تتسم بالخصوصية التامة.",
                cta: "التحق ببرنامج الإتقان"
              },
              {
                title: "البرنامج المخصص",
                body: "لأن القرآن رحمة وشفاء للجميع، صممنا هذا المسار الاستثنائي برعاية معلمين مؤهلين للتعامل مع صعوبات التعلم وتشتت الانتباه. نقدم دعماً نفسياً وتعليمياً مخصصاً يضمن تقدم الطالب وتفاعله بكل يسر.",
                cta: "تواصل مع المرشد الأكاديمي"
              }
            ].map((prog, idx) => (
              <div key={idx} className="group relative bg-gradient-to-br from-[#021C1E]/80 to-[#070B19]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_0_30px_rgba(2,28,30,0.8)] overflow-hidden flex flex-col h-full">
                {/* 3D Graphic Placeholder Concept */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#EAB308]/5 rounded-full blur-2xl group-hover:bg-[#EAB308]/10 transition-colors duration-500" />
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative z-10 animate-custom-float mt-2 lg:mt-0">
                  <Star className="w-8 h-8 text-[#EAB308] drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                </div>
                <h3 className="font-['Kufam'] text-2xl font-bold text-white mb-4 relative z-10">{prog.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-8 flex-grow relative z-10">{prog.body}</p>
                <div className="mt-auto relative z-10 pt-6 border-t border-white/5">
                  <button className="text-[#EAB308] font-bold flex items-center gap-2 hover:gap-3 transition-all hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]">
                    {prog.cta} <ChevronLeft className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Why Wasila Academy? */}
        <section className="max-w-7xl mx-auto px-6 w-full">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-[3rem] p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-[#021C1E]/50 to-transparent pointer-events-none" />
            <div className="flex-1 relative z-10">
              <h2 className="font-['Kufam'] text-3xl md:text-4xl font-bold text-white mb-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                لماذا تجعل "وسيلة" وجهتك القرآنية الأولى؟
              </h2>
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-[#EAB308]/10 flex items-center justify-center border border-[#EAB308]/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                      <ShieldCheck className="w-6 h-6 text-[#EAB308]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-['Kufam'] text-xl font-bold text-white mb-2">نخبة مُجازة:</h3>
                    <p className="text-gray-400">نتعاون مع معلمين ومعلمات ذوي كفاءة عالية، يحملون إجازات قرآنية معتمدة، ويتميزون بالصبر وحسن التوجيه.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-[#EAB308]/10 flex items-center justify-center border border-[#EAB308]/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                      <Heart className="w-6 h-6 text-[#EAB308]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-['Kufam'] text-xl font-bold text-white mb-2">رعاية مخصصة:</h3>
                    <p className="text-gray-400">لا نؤمن بالقوالب الثابتة؛ خططنا التعليمية مرنة وتتشكل لتلائم مستوى كل طالب وقدرته الخاصة على الاستيعاب.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-[#EAB308]/10 flex items-center justify-center border border-[#EAB308]/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                      <CheckCircle2 className="w-6 h-6 text-[#EAB308]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-['Kufam'] text-xl font-bold text-white mb-2">احترافية وموثوقية:</h3>
                    <p className="text-gray-400">نلتزم بأعلى معايير الانضباط في المواعيد، مع توفير تقييمات دورية وتقارير مستمرة لتكونوا شركاء في رحلة النجاح.</p>
                  </div>
                </div>
              </div>
              <div className="mt-12">
                <button className="bg-gradient-to-r from-[#EAB308] to-yellow-600 text-[#070B19] px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(234,179,8,0.5)] hover:shadow-[0_0_30px_rgba(234,179,8,0.7)] transition-all inline-flex">
                  انضم إلى عائلتنا القرآنية
                </button>
              </div>
            </div>
            {/* Visual element on right for large screens */}
            <div className="flex-1 hidden lg:flex justify-center items-center relative z-10 w-full animate-custom-float">
               <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-[#021C1E] to-[#EAB308]/20 blur-xl absolute" />
               <div className="w-64 h-64 border border-white/20 bg-white/5 backdrop-blur-xl rounded-full shadow-[0_0_50px_rgba(234,179,8,0.15)] flex items-center justify-center relative z-20">
                  <BookOpen className="w-32 h-32 text-white/80 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
               </div>
            </div>
          </div>
        </section>

        {/* 5. Testimonials */}
        <section className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center mb-16">
            <h2 className="font-['Kufam'] text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              أصداء قرآنية من عائلة وسيلة
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              {
                text: "بفضل الله ثم جهود معلمي أكاديمية وسيلة، تحسنت تلاوة ابني بشكل ملحوظ، وأصبح ينتظر موعد حلقته بشغف. الرعاية والاهتمام الذي وجدناه هنا يفوق الوصف.",
                author: "أم عبد الرحمن"
              },
              {
                text: "كموظفة مشغولة، كان من الصعب عليّ الالتزام بمواعيد صارمة. لكن مرونة برنامج الإتقان، والخصوصية التامة مع المعلمات الفاضلات، جعلت حلمي بحفظ القرآن حقيقة واقعة.",
                author: "سارة م."
              }
            ].map((review, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 relative hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(234,179,8,0.1)] transition-all duration-500">
                <Quote className="absolute top-8 left-8 w-16 h-16 text-[#EAB308]/20 rotate-180 drop-shadow-[0_0_10px_rgba(234,179,8,0.3)]" />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-[#EAB308] text-[#EAB308] drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]" />)}
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10 italic">
                  "{review.text}"
                </p>
                <div className="border-t border-white/5 pt-6 relative z-10">
                  <p className="font-bold text-white text-lg">— {review.author}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <button className="text-[#EAB308] font-bold border border-[#EAB308]/30 hover:bg-[#EAB308]/10 px-8 py-3 rounded-full transition-all">
              اقرأ المزيد من ثمار وسيلة
            </button>
          </div>
        </section>

        {/* 6. Payment Methods & Footer */}
        <section className="max-w-7xl mx-auto px-6 w-full">
          {/* Payment Card */}
          <div className="bg-[#021C1E]/60 backdrop-blur-xl border border-[#EAB308]/20 rounded-3xl p-10 md:p-14 mb-16 text-center shadow-[0_0_40px_rgba(2,28,30,0.8)]">
            <h2 className="font-['Kufam'] text-3xl font-bold text-white mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
              استثمر في رحلتك القرآنية بكل يسر وأمان
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-10">
              نوفر لكم خيارات دفع مرنة وموثوقة 100% عبر بوابات إلكترونية آمنة، لنجعل خطوات انضمامكم سلسة، وتتفرغوا تماماً لرحلتكم التعليمية براحة بال تامة.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 opacity-80">
              <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-bold flex items-center gap-2">مدى</div>
              <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-bold flex items-center gap-2">فيزا</div>
              <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-bold flex items-center gap-2">ماستركارد</div>
              <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-bold flex items-center gap-2">Apple Pay</div>
              <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-bold flex items-center gap-2 flex items-center gap-2">
                <CreditCard className="w-5 h-5"/> تحويل بنكي
              </div>
            </div>
          </div>

          {/* Footer Area */}
          <footer className="border-t border-white/10 pt-16 pb-8 text-center flex flex-col items-center">
            <h3 className="font-['Kufam'] text-2xl font-bold text-white mb-4">هل لديك استفسار؟</h3>
            <p className="text-gray-400 mb-8 max-w-xl">
              فريقنا الأكاديمي متاح دائماً لإرشادك نحو المسار الأنسب لك أو لطفلك.
            </p>
            <button className="bg-[#25D366] text-white hover:bg-[#20bd5a] px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all flex items-center justify-center gap-3 mb-16">
              <MessageCircle className="w-6 h-6" /> تواصل معنا عبر الواتساب
            </button>
            <div className="w-full border-t border-white/5 pt-8 text-sm text-gray-500 font-medium">
              © {new Date().getFullYear()} أكاديمية وسيلة. جميع الحقوق محفوظة.
            </div>
          </footer>
        </section>

      </main>
    </div>
  );
}
