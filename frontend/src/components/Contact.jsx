import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  MessageCircle, 
  Video, 
  Mail, 
  Send, 
  ExternalLink,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useProfile, useContact } from '../hooks/useApi';
import { useToast } from '../hooks/use-toast';
import LoadingSpinner from './LoadingSpinner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const { data: profile } = useProfile();
  const { submitContact, submitLoading, submitError, submitSuccess, resetContact } = useContact();
  const { toast } = useToast();

  const handleInputChange = (e) => {
    if (submitSuccess) {
      resetContact();
    }
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await submitContact(formData);
      
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out! I'll get back to you soon.",
        duration: 5000,
      });
      
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Error",
        description: submitError || "Failed to send message. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    }
  };

  const socialPlatforms = [
    {
      name: 'TikTok',
      username: profile?.social?.tiktok?.username || '@lokrogaming',
      url: profile?.social?.tiktok?.url || '#',
      icon: Video,
      color: 'text-pink-400',
      bgColor: 'bg-pink-500/20',
      borderColor: 'border-pink-500/50'
    },
    {
      name: 'Discord',
      username: profile?.social?.discord?.invite || 'dcs.lol/lokrogaming',
      url: profile?.social?.discord?.url || '#',
      icon: MessageCircle,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/50'
    },
    {
      name: 'WhatsApp',
      username: 'Direct Message',
      url: profile?.social?.whatsapp?.url || '#',
      icon: MessageCircle,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/50'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's <span className="text-green-400">Connect</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to collaborate, game together, or discuss new projects? I'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center">
                <Mail className="w-6 h-6 text-green-400 mr-3" />
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-2 block">
                      Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your name"
                      className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-2 block">
                      Email *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                      className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">
                    Subject *
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="What's this about?"
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-green-500 focus:border-green-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">
                    Message *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    placeholder="Tell me more about your project or collaboration idea..."
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-green-500 focus:border-green-500"
                  />
                </div>

                {submitError && (
                  <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                    <p className="text-red-400 text-sm">{submitError}</p>
                  </div>
                )}

                {submitSuccess && (
                  <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <p className="text-green-400 text-sm">Message sent successfully! I'll get back to you soon.</p>
                  </div>
                )}

                <Button 
                  type="submit" 
                  disabled={submitLoading}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 transition-all transform hover:scale-105"
                >
                  {submitLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Social Links & Info */}
          <div className="space-y-8">
            {/* Social Platforms */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white">
                  Connect on Social
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {socialPlatforms.map((platform) => {
                  const IconComponent = platform.icon;
                  return (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-all transform hover:scale-105 group"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-lg ${platform.bgColor}`}>
                          <IconComponent className={`w-6 h-6 ${platform.color}`} />
                        </div>
                        <div>
                          <h3 className="text-white font-medium group-hover:text-green-400 transition-colors">
                            {platform.name}
                          </h3>
                          <p className="text-gray-400 text-sm">
                            {platform.username}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    </a>
                  );
                })}
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white">
                  Quick Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Usually responds within 24 hours</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Open to collaborations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Available for gaming sessions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-300">Best reached via Discord for urgent matters</span>
                </div>
              </CardContent>
            </Card>

            {/* Collaboration Types */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  I'm Open To
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    Development Projects
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50">
                    Gaming Collaborations
                  </Badge>
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50">
                    Content Creation
                  </Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">
                    Streaming Together
                  </Badge>
                  <Badge className="bg-pink-500/20 text-pink-400 border-pink-500/50">
                    Startup Ideas
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;