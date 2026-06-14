import React from 'react';
import { HeartPulse, Stethoscope, Microscope, Phone, CalendarCheck, ShieldCheck, ChevronRight, Play, MapPin, Clock, Mail } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

function App() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-500 selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/95 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <motion.div 
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="p-2 bg-brand-50 rounded-lg group-hover:bg-brand-100 transition-colors"
              >
                <HeartPulse className="h-8 w-8 text-brand-600" />
              </motion.div>
              <span className="text-2xl font-black text-slate-900 tracking-tight">Alfa Prevenir</span>
            </div>
            <div className="hidden md:flex items-center gap-8 font-semibold text-slate-600">
              <a href="#servicios" className="hover:text-brand-600 transition-colors relative group">
                Especialidades
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
              </a>
              <a href="#nosotros" className="hover:text-brand-600 transition-colors relative group">
                Clínica
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
              </a>
              <a href="#contacto" className="hover:text-brand-600 transition-colors relative group">
                Contacto
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
              </a>
            </div>
            <div>
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(14,165,233,0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-brand-600 to-brand-500 text-white px-6 py-2.5 rounded-full font-bold transition-all relative overflow-hidden group"
              >
                <span className="relative z-10">Portal Pacientes</span>
                <div className="absolute inset-0 h-full w-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section with Gynecology Focus */}
      <section className="relative bg-white overflow-hidden h-[90vh] flex items-center">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          {/* Unsplash Image: Female Doctor / Gynecology Vibe */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/20 mix-blend-multiply z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Doctora Especialista Atendiendo" 
            className="w-full h-full object-cover object-top"
          />
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="inline-block py-1.5 px-4 rounded-full bg-rose-500/20 text-rose-100 backdrop-blur-md border border-rose-400/30 font-black tracking-widest uppercase text-xs mb-6 shadow-lg shadow-rose-500/20">
                Líderes en Salud Femenina
              </motion.span>
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 drop-shadow-2xl">
                Especialistas en <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-pink-200">Ginecología</span> y Salud Integral.
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-slate-200 mb-10 leading-relaxed drop-shadow-lg max-w-2xl font-medium">
                En Policlínico Alfa Prevenir, la salud de la mujer es nuestra prioridad. Diagnósticos precisos, patología avanzada y un equipo humano dedicado a tu bienestar.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-5">
                <motion.button 
                  animate={{ boxShadow: ["0px 0px 0px rgba(244,63,94,0)", "0px 0px 25px rgba(244,63,94,0.6)", "0px 0px 0px rgba(244,63,94,0)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-rose-600 to-rose-500 text-white px-8 py-4 rounded-full font-black text-lg transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
                >
                  <CalendarCheck className="h-6 w-6 group-hover:rotate-12 transition-transform" />
                  <span className="relative z-10">Agendar Cita Hoy</span>
                  <div className="absolute inset-0 bg-white/20 w-full h-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 backdrop-blur-md border-2 border-white/40 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3"
                >
                  <Phone className="h-5 w-5" />
                  Emergencias 24/7
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-32 bg-slate-50 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-24"
          >
            <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">Nuestras Especialidades</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-rose-500 to-brand-500 mx-auto rounded-full mb-8"></div>
            <p className="text-slate-600 max-w-2xl mx-auto text-xl font-medium">Atención médica de élite impulsada por diagnóstico de alta precisión.</p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-3 gap-10"
          >
            {/* Card 1: Ginecología (STAR CARD) */}
            <motion.div variants={fadeInUp} whileHover={{ y: -20, scale: 1.02 }} className="bg-white rounded-[2rem] overflow-hidden shadow-2xl border-2 border-rose-500 hover:shadow-rose-500/30 transition-all duration-500 group relative">
              <div className="absolute top-5 left-5 z-20">
                <span className="bg-rose-500 text-white text-xs font-black px-4 py-2 rounded-full shadow-lg shadow-rose-500/40 animate-pulse tracking-widest">
                  ESPECIALIDAD ESTRELLA
                </span>
              </div>
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>
                <img src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Ginecología" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <h3 className="absolute bottom-6 left-8 text-3xl font-black text-white z-20 drop-shadow-md">Ginecología</h3>
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-12 right-8 h-20 w-20 bg-gradient-to-br from-rose-500 to-rose-600 rounded-3xl shadow-xl flex items-center justify-center z-20 transform group-hover:rotate-[360deg] transition-transform duration-700">
                  <HeartPulse className="h-10 w-10 text-white" />
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed text-lg font-medium mt-4">
                  Cuidado integral de la mujer en todas sus etapas. Prevención, control prenatal, ecografías avanzadas y tratamientos especializados.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-rose-600 font-bold text-lg hover:text-rose-800 transition-colors group/link">
                  Agendar consulta <ChevronRight className="h-5 w-5 transform group-hover/link:translate-x-2 transition-transform" />
                </a>
              </div>
            </motion.div>

            {/* Card 2: Patología */}
            <motion.div variants={fadeInUp} whileHover={{ y: -20, scale: 1.02 }} className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group relative mt-0 lg:mt-12">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>
                <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Anatomía Patológica" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <h3 className="absolute bottom-6 left-8 text-3xl font-black text-white z-20 drop-shadow-md leading-tight">Laboratorio de<br/>Anatomía Patológica</h3>
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-12 right-8 h-20 w-20 bg-white rounded-3xl shadow-xl flex items-center justify-center z-20 transform group-hover:rotate-12 transition-transform duration-500">
                  <Microscope className="h-10 w-10 text-brand-600" />
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed text-lg font-medium mt-4">
                  Especialistas en el procesamiento y diagnóstico de biopsias, piezas quirúrgicas y citologías. Máxima precisión clínica y tiempos de respuesta optimizados para su tranquilidad.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-brand-600 font-bold text-lg hover:text-brand-800 transition-colors group/link">
                  Ver resultados <ChevronRight className="h-5 w-5 transform group-hover/link:translate-x-2 transition-transform" />
                </a>
              </div>
            </motion.div>

            {/* Card 3: Medicina General */}
            <motion.div variants={fadeInUp} whileHover={{ y: -20, scale: 1.02 }} className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group relative mt-0 lg:mt-24">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Medicina General" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <h3 className="absolute bottom-6 left-8 text-3xl font-black text-white z-20 drop-shadow-md">Medicina General</h3>
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-12 right-8 h-20 w-20 bg-white rounded-3xl shadow-xl flex items-center justify-center z-20 transform group-hover:rotate-12 transition-transform duration-500">
                  <Stethoscope className="h-10 w-10 text-emerald-600" />
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed text-lg font-medium mt-4">
                  Evaluaciones completas para tu familia. Chequeos preventivos, tratamiento de enfermedades comunes y control nutricional.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-emerald-600 font-bold text-lg hover:text-emerald-800 transition-colors group/link">
                  Saber más <ChevronRight className="h-5 w-5 transform group-hover/link:translate-x-2 transition-transform" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-slate-900 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center"
          >
            <motion.div variants={fadeInUp} className="flex flex-col items-center group">
              <div className="h-24 w-24 bg-slate-800/50 backdrop-blur-md rounded-3xl flex items-center justify-center border border-slate-700 mb-8 group-hover:bg-slate-700 transition-colors duration-500">
                <ShieldCheck className="h-12 w-12 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="text-3xl font-black mb-4">Certificación MINSA</h4>
              <p className="text-slate-400 leading-relaxed text-lg">Infraestructura y protocolos médicos avalados por las normativas de salud peruanas vigentes.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-col items-center group">
              <div className="h-24 w-24 bg-slate-800/50 backdrop-blur-md rounded-3xl flex items-center justify-center border border-slate-700 mb-8 group-hover:bg-slate-700 transition-colors duration-500">
                <Microscope className="h-12 w-12 text-brand-400 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="text-3xl font-black mb-4">Laboratorio Propio</h4>
              <p className="text-slate-400 leading-relaxed text-lg">No tercerizamos. Garantizamos la confidencialidad y rapidez de sus resultados patológicos.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-col items-center group">
              <div className="h-24 w-24 bg-slate-800/50 backdrop-blur-md rounded-3xl flex items-center justify-center border border-slate-700 mb-8 group-hover:bg-slate-700 transition-colors duration-500">
                <HeartPulse className="h-12 w-12 text-rose-400 group-hover:scale-110 transition-transform" />
              </div>
              <h4 className="text-3xl font-black mb-4">Atención Humana</h4>
              <p className="text-slate-400 leading-relaxed text-lg">Más que pacientes, tratamos personas. Empatía, respeto y privacidad en cada consulta.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section (NEW) */}
      <section id="contacto" className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-black text-slate-900 mb-6">Estamos aquí para ti.</h2>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">Ubícanos fácilmente en nuestras instalaciones modernas. Reserva tu cita por teléfono o visítanos directamente.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="h-14 w-14 bg-brand-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-600 transition-colors duration-300">
                    <MapPin className="h-6 w-6 text-brand-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">Dirección Principal</h4>
                    <p className="text-slate-600 text-lg">Av. Principal de la Salud 123, Distrito Central<br/>Lima, Perú</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6 group">
                  <div className="h-14 w-14 bg-rose-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-rose-600 transition-colors duration-300">
                    <Clock className="h-6 w-6 text-rose-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">Horario de Atención</h4>
                    <p className="text-slate-600 text-lg">Lunes - Sábado: 8:00 AM - 8:00 PM<br/>Emergencias: 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="h-14 w-14 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-emerald-600 transition-colors duration-300">
                    <Phone className="h-6 w-6 text-emerald-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">Central Telefónica</h4>
                    <p className="text-slate-600 text-lg">+51 987 654 321<br/>(01) 456-7890</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <h3 className="text-3xl font-black text-slate-900 mb-8 relative z-10">Déjanos tus datos</h3>
              <form className="space-y-6 relative z-10">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nombre completo</label>
                  <input type="text" className="w-full bg-white border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="Ej. María Pérez" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Número de celular (WhatsApp)</label>
                  <input type="tel" className="w-full bg-white border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="+51 999 999 999" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Especialidad requerida</label>
                  <select className="w-full bg-white border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all text-slate-700">
                    <option>Ginecología y Obstetricia</option>
                    <option>Análisis Clínicos</option>
                    <option>Medicina General</option>
                    <option>Otra</option>
                  </select>
                </div>
                <button type="button" className="w-full bg-slate-900 hover:bg-brand-600 text-white font-black text-lg py-5 rounded-xl shadow-lg transition-colors mt-4">
                  Solicitar Cita Ahora
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 text-center border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm font-medium">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <HeartPulse className="h-6 w-6 text-brand-600" />
              <span className="text-xl font-black text-white tracking-tight">Alfa Prevenir</span>
            </div>
            <p>© 2026 Empresa de Salud Alfa Prevenir S.A.C. Todos los derechos reservados.</p>
            <div className="mt-4 md:mt-0 space-x-6">
              <a href="#" className="hover:text-white transition-colors">Términos Legales</a>
              <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
