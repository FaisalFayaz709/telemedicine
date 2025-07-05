import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Ayesha K.',
    quote: 'The AI diagnosis helped me get treated quickly. Highly recommend!',
  },
  {
    name: 'Ahmed R.',
    quote: 'Booked an appointment with a great doctor in just 2 minutes!',
  },
  {
    name: 'Zainab S.',
    quote: 'Very easy to use and the doctors were helpful and professional.',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section py-5 bg-white">
      <div className="container text-center">
        <h2 className="text-primary mb-4">What Our Patients Say</h2>
        <div className="row justify-content-center">
          {testimonials.map((testimonial, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card border-0 shadow-sm h-100 p-3">
                <div className="card-body">
                  <FaQuoteLeft className="text-primary display-6 mb-3" />
                  <p className="text-muted fst-italic">"{testimonial.quote}"</p>
                  <h6 className="mt-3 fw-bold">{testimonial.name}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
