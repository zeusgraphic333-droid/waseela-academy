import React from 'react';
import { motion } from 'motion/react';
import { Gift, UserCheck, ClipboardList, MicVocal } from 'lucide-react';

const featuresData = [
  {
    id: 'free-trial',
    title: 'حصص تجريبية مجانية',
    description: 'نقدم حصة تجريبية مجانية لتقييم مستوى الطفل وتحديد المسار التعليمي الأنسب له قبل الاشتراك، لضمان البداية الصحيحة.',
    icon: Gift,
  },
  {
    id: 'expert-teachers',
    title: 'معلمون متخصصون',
    description: 'نخبة من المعلمين والمعلمات المجازين بالسند المتصل إلى رسول الله ﷺ، والمؤهلين تربوياً للتعامل مع الأطفال وتحفيزهم.',
    icon: UserCheck,
  },
  {
    id: 'regular-followup',
    title: 'متابعة دورية',
    description: 'تقارير دورية مفصلة وتواصل مستمر مع أولياء الأمور لمتابعة تطور مستوى الطفل خطوة بخطوة والاحتفال بإنجازاته.',
    icon: ClipboardList,
  },
  {
    id: 'recitation-correction',
    title: 'تصحيح تلاوة',
    description: 'التركيز الدقيق على مخارج الحروف والصفات والنطق السليم من خلال جلسات تصحيح التلاوة المباشرة والتفاعلية.',
    icon: MicVocal,
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-primary font-bold mb-4"
          >
            لماذا تختار أكاديمية وسيلة؟
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1.5 bg-secondary mx-auto rounded-full"
          />
        </div>

        {/* Zig-Zag Features Layout */}
        <div className="space-y-20 lg:space-y-32">
          {featuresData.map((feature, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={feature.id} 
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${isEven ? '' : 'lg:flex-row-reverse'}`}
              >
                {/* Icon / Visual Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="w-full lg:w-1/2 flex justify-center"
                >
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    {/* Decorative Blobs */}
                    <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl transform scale-110" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white rounded-[3rem] shadow-xl rotate-3 transition-transform hover:rotate-6 duration-500" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary rounded-[3rem] shadow-lg -rotate-3 opacity-5" />
                    
                    {/* Icon Container */}
                    <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
                      <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center">
                        <feature.icon className="w-12 h-12 text-secondary" />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Text Content Side */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                  className="w-full lg:w-1/2 text-center lg:text-right"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-6 lg:mb-8">
                    <span className="font-serif text-2xl font-bold">{index + 1}</span>
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-6 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-lg md:text-xl text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
