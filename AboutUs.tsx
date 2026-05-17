import React from 'react';
import { motion } from 'motion/react';
import { Eye, Target, Heart } from 'lucide-react';

const aboutData = [
  {
    id: 'vision',
    title: 'الرؤية',
    description: 'أن نكون الأكاديمية الرائدة عالمياً في تحفيظ القرآن الكريم للأطفال، وبناء جيل قرآني يعتز بهويته الإسلامية ويتحلى بأخلاق القرآن في حياته اليومية.',
    icon: Eye,
  },
  {
    id: 'mission',
    title: 'الرسالة',
    description: 'تقديم بيئة تعليمية تفاعلية وآمنة، تستخدم أحدث التقنيات التربوية والأساليب الممتعة لربط الأطفال بكتاب الله، مع نخبة من المعلمين المجازين والمؤهلين.',
    icon: Target,
  },
  {
    id: 'values',
    title: 'القيم',
    description: 'الإخلاص، الإتقان، الرحمة، التشجيع الإيجابي، والابتكار في طرق التعليم بما يتناسب مع المراحل العمرية المختلفة لأطفالنا.',
    icon: Heart,
  }
];

export default function AboutUs() {
  return (
    <section className="py-20 bg-bg-cream relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-primary font-bold mb-4"
          >
            من نحن
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1.5 bg-secondary mx-auto rounded-full"
          />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-50 flex flex-col items-center text-center md:items-start md:text-right"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl text-primary font-bold mb-4">
                {item.title}
              </h3>
              <p className="font-sans text-gray-600 leading-relaxed text-lg">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
