import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Project Director',
    company: 'Major Infrastructure Corp',
    content: 'Gigfactory has transformed how we approach construction planning. Their BIM and 4D services have reduced our project delays significantly.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Construction Manager',
    company: 'Urban Development Ltd',
    content: 'The level of detail and accuracy in their documentation is outstanding. They have become an integral part of our project success.',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    role: 'Chief Engineer',
    company: 'Skyline Builders',
    content: 'Their intelligent planning and cost control services have helped us stay within budget while maintaining quality standards.',
    rating: 5,
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="h-1 w-24 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto mb-6"
          ></motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-4xl mx-auto">
            Trusted by construction leaders across India and the UK
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all border-2 border-slate-200 hover:border-amber-500"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-slate-700 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="border-t pt-4">
                <p className="font-bold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-600">{testimonial.role}</p>
                <p className="text-sm text-amber-600 font-semibold">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
