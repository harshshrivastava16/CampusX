import React from 'react';
import { motion } from 'framer-motion';

const PageHeader = ({ title, description }) => {
  return (
    <div className="bg-gradient-to-r from-emerald-200 via-mint-100 to-amber-100 p-12 rounded-b-3xl shadow-sm text-center mb-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-extrabold text-gray-900"
      >
        {title}
      </motion.h1>
      <p className="text-gray-600 mt-3 text-lg">
        {description}
      </p>
    </div>
  );
};

export default PageHeader;
