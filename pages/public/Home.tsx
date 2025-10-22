import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardFooter, CardHeader } from '../../components/ui/Card';
import AnimatedPage from '../../components/AnimatedPage';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { content } = useContent();
  const { hero, about, testimonials } = content.home;
  const { services } = content;

  const fadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  });

  return (
    <AnimatedPage>
      {/* Hero Section */}
      <div className="relative bg-blue-100">
        <div className="container mx-auto px-6 py-20 md:py-32 flex flex-col md:flex-row items-center">
          <motion.div 
            className="md:w-1/2 text-center md:text-left mb-10 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-blue-900 leading-tight mb-4">{hero.title}</h1>
            <p className="text-lg text-blue-800 mb-8">{hero.subtitle}</p>
            <Link to="/contact">
              <Button>Get in Touch</Button>
            </Link>
          </motion.div>
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img src={hero.image} alt="Caregiver with patient" className="rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </div>
      
      {/* About Section */}
      <motion.section 
        className="container mx-auto px-6 py-16 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeIn()}
      >
        <h2 className="text-3xl font-bold text-blue-900 mb-4">{about.title}</h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-8">{about.text}</p>
        <Link to="/about">
          <Button variant="pastelRed">Learn More</Button>
        </Link>
      </motion.section>

      {/* Services Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <motion.h2 
            className="text-3xl font-bold text-center text-blue-900 mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn()}
          >
            Our Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div key={service.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn(index * 0.1)}>
                <Card className="text-center h-full transition-transform duration-300 hover:-translate-y-2">
                  <CardHeader>
                    {/* Placeholder for icon */}
                    <div className="mx-auto bg-blue-100 text-blue-600 rounded-full h-16 w-16 flex items-center justify-center text-3xl mb-4">
                      <span>{service.icon.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-blue-50 py-16">
        <div className="container mx-auto px-6">
          <motion.h2 
            className="text-3xl font-bold text-center text-blue-900 mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn()}
          >
            What Our Families Say
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div key={testimonial.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn(index * 0.2)}>
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                  </CardContent>
                  <CardFooter>
                    <p className="font-semibold text-blue-800">{testimonial.name}, <span className="font-normal text-gray-500">{testimonial.relation}</span></p>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
};

export default Home;