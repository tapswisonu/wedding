import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake, Loader2, Send } from 'lucide-react';
import { submitRsvp, validateRsvpPayload } from '../services/rsvpService';
import { getGuestDisplayName } from '../utils/guestUtils';
import { CardFloralEmbossing, SectionHeading } from './OrnamentalMotifs';

const INITIAL_FORM = {
  name: '',
  phone: '',
  guests: '2',
  attendance: 'accept',
  message: '',
};

export default function RsvpSection({ guestName = '' }) {
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    name: guestName || '',
  }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedData, setConfirmedData] = useState(null);

  const displayName = getGuestDisplayName(guestName);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateRsvpPayload(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitRsvp(form);
      setConfirmedData(result.data || form);
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError('अभी आपका संदेश भेजा नहीं जा सका। कृपया कुछ क्षण बाद पुनः प्रयास करें।');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 royal-paper-bg"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          eyebrow={`Dear ${displayName} ❤️ • कृपया १ अप्रैल २०२७ तक उत्तर दें`}
          title="उपस्थिति एवं आशीर्वाद"
          subtitle="आपकी गरिमामयी उपस्थिति ही हमारे लिए सबसे बड़ा उपहार है। कृपया अपनी उपस्थिति की पुष्टि करें ताकि हम आपके स्वागत की उत्तम व्यवस्था कर सकें।"
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative mt-12 rounded-3xl real-embossed-card p-7 sm:p-11 overflow-hidden"
        >
          <CardFloralEmbossing variant="full" />

          <div className="relative z-10">
            {confirmedData ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-[#711F2C]/10 border border-[#C5A46D]/60 flex items-center justify-center text-[#711F2C]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl sm:text-4xl text-[#711F2C]">
                  धन्यवाद, {confirmedData.name} जी!
                </h3>
                <p className="text-sm sm:text-base text-[#55402E] max-w-md mx-auto leading-relaxed">
                  {confirmedData.attendance === 'accept'
                    ? `७ मई २०२७ को ग्राम हिसामपुर (चन्दवक-डोभी), जौनपुर में आपके (${confirmedData.guests} अतिथि) पावन स्वागत की हमें अत्यंत प्रसन्नता रहेगी।`
                    : 'सूचित करने के लिए हृदय से धन्यवाद। हम आपकी उपस्थिति को याद करेंगे और आपके स्नेह व आशीर्वाद के आभारी हैं।'}
                </p>
                {confirmedData.message && (
                  <blockquote className="max-w-md mx-auto p-4 rounded-2xl bg-[#FDF8F4] border border-[#C5A46D]/35 font-serif italic text-[#711F2C]">
                    “{confirmedData.message}”
                  </blockquote>
                )}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setConfirmedData(null)}
                    className="px-6 py-2.5 rounded-full border border-[#C5A46D]/60 text-[#711F2C] font-serif text-xs sm:text-sm hover:bg-[#711F2C] hover:text-[#FDF8F4] transition-colors cursor-pointer"
                  >
                    एक और प्रतिक्रिया दर्ज करें
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="block font-serif text-sm text-[#711F2C] mb-3 font-medium">
                    क्या आप पधारेंगे? *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        value: 'accept',
                        title: 'सहर्ष स्वीकार',
                        sub: 'हम सपरिवार अवश्य पधारेंगे',
                      },
                      {
                        value: 'decline',
                        title: 'क्षमा सहित असमर्थ',
                        sub: 'दूर से ही स्नेह एवं आशीर्वाद भेज रहे हैं',
                      },
                    ].map((option) => {
                      const selected = form.attendance === option.value;
                      return (
                        <label
                          key={option.value}
                          className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                            selected
                              ? 'bg-[#711F2C] text-[#FDF8F4] border-[#711F2C] shadow-md'
                              : 'bg-[#FDF8F4] text-[#55402E] border-[#C5A46D]/45 hover:border-[#C5A46D]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="attendance"
                            value={option.value}
                            checked={selected}
                            onChange={handleChange('attendance')}
                            className="sr-only"
                          />
                          <HeartHandshake
                            className={`w-5 h-5 shrink-0 mt-0.5 ${
                              selected ? 'text-[#E7CE9B]' : 'text-[#C5A46D]'
                            }`}
                          />
                          <div>
                            <span className="block font-serif text-lg font-medium leading-tight">
                              {option.title}
                            </span>
                            <span
                              className={`text-xs ${
                                selected ? 'text-[#F3E6DA]/85' : 'text-[#755C48]'
                              }`}
                            >
                              {option.sub}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                  {errors.attendance && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.attendance}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block font-serif text-sm text-[#711F2C] mb-2 font-medium"
                    >
                      अतिथि का पूरा नाम *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="जैसे — रोहन एवं प्रिया मल्होत्रा"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDF8F4] border border-[#C5A46D]/45 text-[#55402E] placeholder:text-[#755C48]/55 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/50 focus:border-[#711F2C] transition"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-phone"
                      className="block font-serif text-sm text-[#711F2C] mb-2 font-medium"
                    >
                      मोबाइल नंबर *
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDF8F4] border border-[#C5A46D]/45 text-[#55402E] placeholder:text-[#755C48]/55 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/50 focus:border-[#711F2C] transition"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {form.attendance === 'accept' && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block font-serif text-sm text-[#711F2C] mb-2 font-medium"
                    >
                      अतिथियों की संख्या *
                    </label>
                    <select
                      id="rsvp-guests"
                      value={form.guests}
                      onChange={handleChange('guests')}
                      aria-invalid={Boolean(errors.guests)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDF8F4] border border-[#C5A46D]/45 text-[#55402E] focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/50 focus:border-[#711F2C] transition"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={String(n)}>
                          {n} अतिथि
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block font-serif text-sm text-[#711F2C] mb-2 font-medium"
                  >
                    शुभकामनाएँ एवं संदेश (वैकल्पिक)
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="वर-वधू के लिए अपना स्नेह संदेश या आशीर्वाद लिखें..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FDF8F4] border border-[#C5A46D]/45 text-[#55402E] placeholder:text-[#755C48]/55 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/50 focus:border-[#711F2C] transition resize-none"
                  />
                </div>

                {submitError && (
                  <p role="alert" className="text-sm text-[#9E2A2B] text-center">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#711F2C] via-[#882535] to-[#711F2C] text-[#FDF8F4] font-serif text-sm sm:text-base shadow-[0_14px_35px_rgba(113,31,44,0.28)] hover:shadow-[0_18px_45px_rgba(113,31,44,0.38)] disabled:opacity-70 transition-all duration-300 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      संदेश भेजा जा रहा है...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#E7CE9B]" />
                      उपस्थिति की पुष्टि करें
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
