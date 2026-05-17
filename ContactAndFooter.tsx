import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MessageCircle, MapPin, Facebook, Twitter, Instagram, Youtube, BookOpen } from 'lucide-react';

export default function ContactAndFooter() {
  return (
    <>
      {/* Contact Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Contact Information */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-primary font-bold mb-6">
                تواصل معنا
              </h2>
              <div className="h-1.5 bg-secondary w-20 rounded-full mb-8" />
              <p className="font-sans text-lg text-gray-600 mb-10 leading-relaxed">
                نحن هنا للإجابة على جميع استفساراتكم ومساعدتكم في اختيار البرنامج الأنسب لطفلك. لا تترددوا في التواصل معنا لبدء رحلتكم القرآنية.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">واتساب</p>
                    <p className="font-bold text-gray-900 text-lg" dir="ltr">+966 50 123 4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">رقم الهاتف</p>
                    <p className="font-bold text-gray-900 text-lg" dir="ltr">+966 12 345 6789</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">البريد الإلكتروني</p>
                    <p className="font-bold text-gray-900 text-lg">info@waseela.academy</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">العنوان</p>
                    <p className="font-bold text-gray-900 text-lg">المملكة العربية السعودية، الرياض</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              <form className="bg-bg-cream p-8 md:p-10 rounded-[2rem] shadow-xl border border-gray-100 flex flex-col gap-6">
                <h3 className="font-serif text-2xl text-primary font-bold mb-2">أرسل رسالة</h3>
                
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">الاسم الكامل</label>
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="أدخل اسمك الكامل"
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white font-sans"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    placeholder="أدخل رقم هاتفك"
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white font-sans text-right"
                    dir="rtl"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">الرسالة</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    placeholder="كيف يمكننا مساعدتك؟"
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white font-sans resize-none"
                  ></textarea>
                </div>

                <button 
                  type="button"
                  className="w-full bg-secondary text-white font-bold text-lg py-4 rounded-xl hover:bg-amber-600 transition-colors shadow-md hover:shadow-lg mt-2 cursor-pointer"
                >
                  إرسال الرسالة
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-primary text-white pt-16 pb-8 border-t-4 border-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand & Description */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-8 h-8 text-secondary" />
                <h2 className="font-serif text-3xl font-bold text-white">أكاديمية وسيلة</h2>
              </div>
              <p className="font-sans text-gray-300 leading-relaxed max-w-md mb-8">
                نجمع بين عراقة التراث الإسلامي والأساليب الحديثة الممتعة لتحفيظ القرآن الكريم للأطفال، لنبني جيلاً يعتز بهويته وأخلاقه.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-serif text-xl font-bold mb-6 text-secondary">روابط سريعة</h3>
              <ul className="space-y-4 font-sans text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>الرئيسية</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>عن الأكاديمية</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>برامجنا التعليمية</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>آراء أولياء الأمور</a></li>
              </ul>
            </div>

            {/* Programs Links */}
            <div>
              <h3 className="font-serif text-xl font-bold mb-6 text-secondary">برامجنا</h3>
              <ul className="space-y-4 font-sans text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>تحفيظ القرآن</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>تعليم التجويد</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>القاعدة النورانية</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>تأسيس اللغة العربية</a></li>
              </ul>
            </div>

          </div>

          {/* Copyright */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-sans text-gray-400">
            <p>© {new Date().getFullYear()} أكاديمية وسيلة. جميع الحقوق محفوظة.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
