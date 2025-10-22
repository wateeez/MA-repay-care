import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { generateContentFromPrompt } from '../../services/geminiService';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import Label from '../../components/ui/Label';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import type { Service, Testimonial } from '../../types';

const AdminDashboard: React.FC = () => {
  const { content, setContent } = useContent();
  const [prompt, setPrompt] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleContentChange = <T extends keyof typeof content>(
    section: T,
    field: keyof typeof content[T],
    value: any
  ) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };
  
  const handleNestedContentChange = (section: 'home', subSection: 'hero' | 'about', field: string, value: string) => {
     setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subSection]: {
            ...prev[section][subSection],
            [field]: value
        }
      }
    }));
  }

  // FIX: Replaced the generic `handleArrayChange` with an overloaded function.
  // The original function was not type-safe, causing a compiler error because
  // TypeScript could not determine if the item being updated was a `Service` or
  // a `Testimonial`. The new implementation uses overloads to correctly type
  // the `field` parameter based on the `arrayName`, making it type-safe.
  function handleArrayChange(arrayName: 'services', index: number, field: keyof Service, value: string): void;
  function handleArrayChange(arrayName: 'testimonials', index: number, field: keyof Testimonial, value: string): void;
  function handleArrayChange(
    arrayName: 'services' | 'testimonials',
    index: number,
    field: keyof Service | keyof Testimonial,
    value: string
  ): void {
    setContent(prev => {
      if (arrayName === 'services') {
        const newServices = [...prev.services];
        newServices[index] = {
          ...newServices[index],
          [field as keyof Service]: value,
        };
        return { ...prev, services: newServices };
      } else { // 'testimonials'
        const newTestimonials = [...prev.home.testimonials];
        newTestimonials[index] = {
          ...newTestimonials[index],
          [field as keyof Testimonial]: value,
        };
        return {
          ...prev,
          home: {
            ...prev.home,
            testimonials: newTestimonials,
          },
        };
      }
    });
  }

  const handleGenerateContent = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setGeneratedContent('');
    try {
      const result = await generateContentFromPrompt(prompt);
      setGeneratedContent(result);
    } catch (error) {
      setGeneratedContent('Failed to generate content. Check console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Home Page Editor */}
          <Card>
            <CardHeader>
              <CardTitle>Home Page Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold">Hero Section</h3>
              <div className="space-y-2">
                <Label htmlFor="heroTitle">Title</Label>
                <Input id="heroTitle" value={content.home.hero.title} onChange={e => handleNestedContentChange('home', 'hero', 'title', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Subtitle</Label>
                <Textarea id="heroSubtitle" value={content.home.hero.subtitle} onChange={e => handleNestedContentChange('home', 'hero', 'subtitle', e.target.value)} />
              </div>
            </CardContent>
          </Card>
          
          {/* Services Editor */}
          <Card>
            <CardHeader><CardTitle>Services</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {content.services.map((service, index) => (
                <div key={service.id} className="p-4 border rounded-md">
                  <div className="space-y-2">
                    <Label>Service #{index+1} Title</Label>
                    <Input value={service.title} onChange={e => handleArrayChange('services', index, 'title', e.target.value)} />
                  </div>
                   <div className="space-y-2 mt-2">
                    <Label>Description</Label>
                    <Textarea value={service.description} onChange={e => handleArrayChange('services', index, 'description', e.target.value)} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

        </div>
        {/* Gemini Content Generator */}
        <div className="lg:col-span-1">
            <Card className="sticky top-24">
                <CardHeader>
                    <CardTitle>Gemini Content Generator</CardTitle>
                    <CardDescription>Generate text for your website sections.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="prompt">Prompt</Label>
                        <Textarea id="prompt" placeholder="e.g., Write a short paragraph about the importance of companion care for seniors." value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                    </div>
                    <Button onClick={handleGenerateContent} disabled={isLoading} className="w-full">
                        {isLoading ? 'Generating...' : 'Generate Content'}
                    </Button>
                    {generatedContent && (
                        <div className="p-4 border bg-gray-50 rounded-md mt-4">
                            <h4 className="font-semibold mb-2">Generated Content:</h4>
                            <p className="text-sm text-gray-700 whitespace-pre-wrap">{generatedContent}</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
