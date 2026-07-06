import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '../services/api';


const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', type: 'contact' });

  const leadMutation = useMutation({
    mutationFn: (data) => api.post('/leads', data),
    onSuccess: () => {
      alert('Message sent successfully! We will contact you soon.');
      setFormData({ name: '', email: '', phone: '', message: '', type: 'contact' });
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    leadMutation.mutate(formData);
  };

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Get in touch with our team</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
              <input type="email" placeholder="Email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
              <input type="tel" placeholder="Phone" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
              <textarea placeholder="Your Message" rows="5" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
              <button type="submit" disabled={leadMutation.isPending} className="w-full bg-secondary text-primary font-bold py-3 rounded-lg hover:bg-yellow-500 transition">
                {leadMutation.isPending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">Our Office</h2>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <span className="text-2xl text-secondary mt-1">📍</span>
                <div>
                  <h3 className="font-semibold text-primary">Office Address</h3>
                  <p className="text-gray-600">B-601, Gandhinagar<br />Gujarat, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl text-secondary mt-1">📞</span>
                <div>
                  <h3 className="font-semibold text-primary">Phone</h3>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl text-secondary mt-1">📧</span>
                <div>
                  <h3 className="font-semibold text-primary">Email</h3>
                  <p className="text-gray-600">mg25@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-200 rounded-xl h-64 overflow-hidden flex items-center justify-center">
              <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                scrolling="no" 
                marginHeight="0" 
                marginWidth="0" 
                src="https://maps.google.com/maps?q=23.176836,72.629172&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Office Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
