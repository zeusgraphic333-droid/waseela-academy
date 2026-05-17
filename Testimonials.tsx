import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonialsData = [
  {
    id: 1,
    name: 'أم أحمد',
    role: 'ولية أمر',
    content: 'تجربة رائعة جداً، ابني تطور بشكل ملحوظ في حفظ القرآن وتجويده خلال فترة قصيرة. المعلمون صبورون جداً ويستخدمون أساليب تحفيزية ممتازة.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150',
  },
  {
    id: 2,
    name: 'أبو يوسف',
    role: 'ولي أمر',
    content: 'أفضل أكاديمية تعاملت معها. الأسلوب المتبع يحبب الأطفال في القرآن، وابنتي تنتظر موعد الحصة بفارغ الصبر. جزاكم الله خيراً على هذا الجهد.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
  },
  {
    id: 3,
    name: 'أم سارة',
    role: 'ولية أمر',
    content: 'المنصة سهلة الاستخدام والمتابعة الدورية من الإدارة ممتازة. أشعر باطمئنان كبير على تأسيس أبنائي الديني والأخلاقي معكم.',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1b88ce?auto=format&fit=crop&q=80&w=150&h=150',
  }
];

export default function Testimonials() {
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
            آراء أولياء الأمور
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
            نفخر بثقة مئات الأسر التي اختارت أكاديمية وسيلة لتكون شريكاً في تربية أبنائهم وتنشئتهم على حب القرآن.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative z-10 border border-gray-50 flex flex-col"
            >
              {/* Subtle Quote Icon Background */}
              <Quote className="absolute top-6 right-6 w-24 h-24 text-secondary opacity-10 rotate-180 -z-10" />
              
              {/* 5-Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              
              {/* Review Text */}
              <p className="font-sans text-gray-700 text-lg leading-relaxed mb-8 relative z-20 flex-grow">
                "{testimonial.content}"
              </p>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-bg-cream shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-primary text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
