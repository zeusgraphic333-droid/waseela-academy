import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Mic, Sparkles, Users, GraduationCap, BookA } from 'lucide-react';

const programsData = [
  {
    id: 'memorization',
    title: 'تحفيظ القرآن الكريم',
    description: 'خطة منهجية مخصصة لكل طفل تعتمد على التكرار والمراجعة المستمرة لضمان الحفظ المتقن وتثبيته.',
    icon: BookOpen,
    color: 'primary',
    ageGroup: 'جميع الأعمار',
  },
  {
    id: 'tajweed',
    title: 'تعليم التجويد',
    description: 'تطبيق عملي ونظري لأحكام التجويد بطرق مبسطة تناسب استيعاب الأطفال وتجعل النطق السليم عادًة.',
    icon: Mic,
    color: 'secondary',
    ageGroup: '٧ سنوات فأكثر',
  },
  {
    id: 'noorani',
    title: 'القاعدة النورانية',
    description: 'التأسيس السليم للقراءة والكتابة باللغة العربية والنطق الصحيح للحروف من مخارجها.',
    icon: BookA,
    color: 'primary',
    ageGroup: '٤ - ٦ سنوات',
  },
  {
    id: 'baraem',
    title: 'برنامج البراعم',
    description: 'حلقات تفاعلية مليئة بالقصص والأناشيد لغرس حب القرآن في قلوب الصغار في بيئة مرحة.',
    icon: Sparkles,
    color: 'secondary',
    ageGroup: '٤ - ٦ سنوات',
  },
  {
    id: 'ashbal',
    title: 'برنامج الأشبال',
    description: 'مسار متوازن يجمع بين الحفظ الجديد والمراجعة مع غرس القيم والأخلاق القرآنية الأساسية.',
    icon: Users,
    color: 'primary',
    ageGroup: '٧ - ١٠ سنوات',
  },
  {
    id: 'yafeen',
    title: 'برنامج اليافعين',
    description: 'حلقات متقدمة تركز على إتقان الحفظ وفهم المعاني وتدبر الآيات لبناء شخصية إسلامية واعية.',
    icon: GraduationCap,
    color: 'secondary',
    ageGroup: '١١ - ١٥ سنة',
  }
];

export default function Programs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-primary font-bold mb-4"
          >
            برامجنا التعليمية
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1.5 bg-secondary mx-auto rounded-full mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="font-sans text-lg text-gray-600 max-w-2xl mx-auto"
          >
            نقدم مسارات تعليمية متنوعة تناسب كافة الأعمار والمستويات، مصممة بعناية لتجعل رحلة تعلم القرآن ممتعة ومثمرة.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programsData.map((program, index) => {
            const isPrimary = program.color === 'primary';
            const colorClasses = isPrimary 
              ? 'border-primary hover:shadow-primary/20' 
              : 'border-secondary hover:shadow-secondary/20';
            
            const iconBgClasses = isPrimary
              ? 'bg-primary/10 text-primary'
              : 'bg-secondary/10 text-secondary';

            const badgeClasses = isPrimary
              ? 'bg-primary text-white'
              : 'bg-secondary text-white';

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`bg-bg-cream rounded-3xl p-8 border-t-4 ${colorClasses} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative group overflow-hidden`}
              >
                {/* Subtle card background decoration */}
                <div className={`absolute -top-10 -left-10 w-32 h-32 rounded-full opacity-10 transition-transform duration-500 group-hover:scale-150 ${isPrimary ? 'bg-primary' : 'bg-secondary'}`} />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${iconBgClasses} transform transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                      <program.icon className="w-8 h-8" />
                    </div>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${badgeClasses} shadow-sm`}>
                      {program.ageGroup}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-2xl text-gray-900 font-bold mb-3">
                    {program.title}
                  </h3>
                  
                  <p className="font-sans text-gray-600 leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
