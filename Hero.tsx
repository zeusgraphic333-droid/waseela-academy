import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-bg-cream overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
      {/* Subtle Islamic Geometric Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23047857\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' 
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content (Right side in RTL Desktop) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center lg:text-right"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span>أكاديمية رائدة في تعليم القرآن</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary font-bold leading-[1.3] mb-6">
              نغرس حب القرآن في <br className="hidden lg:block" />
              <span className="text-secondary">قلوب أطفالكم</span>
            </h1>
            
            <p className="font-sans text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              بيئة تعليمية تفاعلية وآمنة تجمع بين أصالة التجويد ومتعة التعلم، لنبني جيلاً يعتز بهويته الإسلامية وأخلاقه القرآنية.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto bg-secondary text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-amber-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer">
                احجز حصة تجريبية مجانية
              </button>
              <button className="w-full sm:w-auto bg-transparent border-2 border-primary text-primary px-8 py-3.5 rounded-full font-bold text-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer">
                <BookOpen className="w-5 h-5" />
                اكتشف برامجنا
              </button>
            </div>
          </motion.div>

          {/* Image/Video Placeholder (Left side in RTL Desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            {/* Decorative background shapes */}
            <div className="absolute inset-0 bg-primary/5 rounded-[3rem] transform rotate-3 scale-105 -z-10" />
            <div className="absolute inset-0 bg-secondary/10 rounded-[3rem] transform -rotate-3 scale-105 -z-10" />
            
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800&h=600" 
                alt="أطفال يتعلمون القرآن" 
                className="w-full h-auto object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Trust Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-4"
              >
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">معلمون مجازون</p>
                  <p className="font-bold text-primary">+50 معلم ومعلمة</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
