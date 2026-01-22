'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formSections, FormField } from '@/config/formSections';
import { FormData } from '@/types/form';

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [formData, setFormData] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const currentSection = formSections[currentStep];
  const progress = ((currentStep + 1) / formSections.length) * 100;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const handleNext = () => {
    if (currentStep < formSections.length - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (sectionId: string, fieldName: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [sectionId]: {
        ...(prev[sectionId as keyof FormData] as any),
        [fieldName]: value,
      },
    }));
  };

  const handleCheckboxChange = (sectionId: string, fieldName: string, option: string, checked: boolean) => {
    const currentValues = ((formData[sectionId as keyof FormData] as any)?.[fieldName] as string[]) || [];
    const newValues = checked
      ? [...currentValues, option]
      : currentValues.filter((v) => v !== option);

    handleInputChange(sectionId, fieldName, newValues);
  };

  const validateCurrentSection = (): boolean => {
    const section = formSections[currentStep];
    const sectionData = formData[section.id as keyof FormData] as any;

    for (const field of section.fields) {
      if (field.required) {
        const value = sectionData?.[field.name];
        if (!value || (typeof value === 'string' && value.trim() === '')) {
          alert(`Please fill in the required field: ${field.label}`);
          return false;
        }
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateCurrentSection()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setSubmitSuccess(true);
    } catch (error) {
      setSubmitError('Failed to submit form. Please try again or contact us directly.');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormField) => {
    const sectionData = formData[currentSection.id as keyof FormData] as any;
    const value = sectionData?.[field.name] || '';

    const baseInputClasses = "w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 border-gray-700/50 rounded-xl text-white text-lg placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:bg-gray-800/70 transition-all duration-200 hover:border-gray-600";

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(currentSection.id, field.name, e.target.value)}
            placeholder={field.placeholder}
            rows={3}
            className={`${baseInputClasses} resize-none`}
            required={field.required}
          />
        );

      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(currentSection.id, field.name, e.target.value)}
            className={`${baseInputClasses} cursor-pointer`}
            required={field.required}
          >
            <option value="" className="bg-gray-900">{field.placeholder || 'Select an option'}</option>
            {field.options?.map((option) => (
              <option key={option} value={option} className="bg-gray-900 py-2">
                {option}
              </option>
            ))}
          </select>
        );

      case 'radio':
        return (
          <div className="space-y-3">
            {field.options?.map((option) => (
              <label key={option} className="flex items-center space-x-4 cursor-pointer group px-5 py-3 rounded-xl hover:bg-gray-800/30 transition-all">
                <div className="relative">
                  <input
                    type="radio"
                    name={field.name}
                    value={option}
                    checked={value === option}
                    onChange={(e) => handleInputChange(currentSection.id, field.name, e.target.value)}
                    className="w-6 h-6 text-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 bg-gray-700 border-2 border-gray-600"
                    required={field.required}
                  />
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors text-base">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        const checkboxValues = (value as string[]) || [];
        return (
          <div className="space-y-3 max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
            {field.options?.map((option) => (
              <label key={option} className="flex items-center space-x-4 cursor-pointer group px-5 py-3 rounded-xl hover:bg-gray-800/30 transition-all">
                <input
                  type="checkbox"
                  checked={checkboxValues.includes(option)}
                  onChange={(e) => handleCheckboxChange(currentSection.id, field.name, option, e.target.checked)}
                  className="w-6 h-6 text-blue-500 rounded-md focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 bg-gray-700 border-2 border-gray-600"
                />
                <span className="text-gray-300 group-hover:text-white transition-colors text-base">{option}</span>
              </label>
            ))}
          </div>
        );

      default:
        return (
          <input
            type={field.type}
            value={value}
            onChange={(e) => handleInputChange(currentSection.id, field.name, e.target.value)}
            placeholder={field.placeholder}
            className={baseInputClasses}
            required={field.required}
          />
        );
    }
  };

  if (submitSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-screen flex items-center justify-center p-8 overflow-hidden"
      >
        <div className="max-w-2xl w-full text-center space-y-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl"
          >
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
          <h1 className="text-6xl font-black text-white">Thank You!</h1>
          <p className="text-2xl text-gray-400">
            Your project briefing has been submitted successfully. We'll review your information and get back to you within 24 hours.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="mt-8 px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-xl font-semibold transition-colors shadow-xl"
          >
            Submit Another Project
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-gray-800 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Step Counter */}
      <div className="fixed top-8 right-8 px-5 py-2 bg-gray-800/80 backdrop-blur-md rounded-full border border-gray-700 text-base font-semibold text-white z-40">
        {currentStep + 1} / {formSections.length}
      </div>

      {/* Main Content - Fixed height, no scroll */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 overflow-hidden">
        <div className="w-full max-w-4xl h-full flex flex-col justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="flex flex-col h-full"
            >
              {/* Section Header */}
              <div className="mb-8">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl md:text-7xl font-black text-white leading-tight mb-4"
                >
                  {currentSection.title}
                </motion.h1>
                {currentSection.description && (
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-400 font-medium"
                  >
                    {currentSection.description}
                  </motion.p>
                )}
              </div>

              {/* Fields - Scrollable area */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex-1 overflow-y-auto pr-4 space-y-8 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
              >
                {currentSection.fields.map((field, index) => (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="space-y-3"
                  >
                    <label className="block text-xl font-bold text-white">
                      {field.label}
                      {field.required && <span className="text-red-400 ml-2 text-2xl">*</span>}
                    </label>
                    {field.description && (
                      <p className="text-base text-gray-500 font-medium">{field.description}</p>
                    )}
                    {renderField(field)}
                  </motion.div>
                ))}
              </motion.div>

              {/* Error Message */}
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-5 bg-red-500/20 border-2 border-red-500 rounded-xl text-red-400 font-semibold text-lg"
                >
                  {submitError}
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex justify-between items-center mt-8 pt-6 border-t border-gray-800"
              >
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="px-8 py-4 text-lg text-gray-400 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors font-bold flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                {currentStep < formSections.length - 1 ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (validateCurrentSection()) {
                        handleNext();
                      }
                    }}
                    className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-xl font-bold transition-colors shadow-xl flex items-center gap-2"
                  >
                    Next
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg rounded-xl font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl flex items-center gap-2"
                  >
                    {isSubmitting ? 'Submitting...' : (
                      <>
                        Submit Project
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </>
                    )}
                  </motion.button>
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
