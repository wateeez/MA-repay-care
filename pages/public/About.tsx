
import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import AnimatedPage from '../../components/AnimatedPage';

const About: React.FC = () => {
  const { content } = useContent();
  const { title, mission, values, image } = content.about;
  
  const fadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  });

  return (
    <AnimatedPage>
      <div className="bg-blue-50">
        <div className="container mx-auto px-6 py-16 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-blue-900"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {title}
          </motion.h1>
        </div>
      </div>
      
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn()}
          >
            <img src={image} alt="Our team" className="rounded-2xl shadow-xl w-full" />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn(0.2)}
          >
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-8">{mission}</p>
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Our Values</h2>
            <p className="text-gray-600">{values}</p>
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default About;
