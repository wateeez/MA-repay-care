
import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import AnimatedPage from '../../components/AnimatedPage';

const Services: React.FC = () => {
  const { content } = useContent();
  const { services } = content;

  return (
    <AnimatedPage>
      <div className="bg-white">
        <div className="container mx-auto px-6 py-16 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-blue-900 mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Our Caregiving Services
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            We offer a comprehensive range of services to meet the unique needs of each individual.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 text-blue-600 rounded-lg p-3 text-2xl">
                      <span>{service.icon.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Services;
