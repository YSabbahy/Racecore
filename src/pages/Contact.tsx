import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import useSEO from "../hooks/useSEO";
import { api } from "../lib/api";

const EMPTY_FORM = { name: "", email: "", message: "" };
type FormErrors = Partial<Record<keyof typeof EMPTY_FORM, string>>;

export default function Contact() {
  const { showToast } = useStore();
  useSEO({
    title: "Contact Us",
    description: "Questions about fitment, orders, or dealer access — get in touch with RaceCore.",
  });
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = "Enter a valid email";
    if (!form.message.trim()) next.message = "Tell us something";
    setErrors(next);
    if (sending || Object.keys(next).length) return;
    setSending(true);
    setSent(false);
    try {
      await api("/api/contact", { method: "POST", body: JSON.stringify(form) });
      setSent(true);
      showToast("Message sent to the RaceCore pit crew");
      setForm(EMPTY_FORM);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Couldn't send, try again");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="Get in touch"
        title="Contact RaceCore"
        subtitle="Questions about fitment, orders, or dealer access — the pit crew is standing by."
      />
      <div className="max-w-[700px] mx-auto px-5 py-14">
        {sent && (
          <div className="mb-6 bg-panel border border-red text-white text-sm p-4 rounded">
            <i className="fas fa-check-circle text-red mr-2"></i>
            Thanks — your message was received.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="contact-name" className="block text-text-muted text-xs uppercase mb-2">Name</label>
            <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
            {errors.name && <p className="text-red text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-text-muted text-xs uppercase mb-2">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
            {errors.email && <p className="text-red text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-text-muted text-xs uppercase mb-2">Message</label>
            <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} rows={5} className="w-full bg-panel border border-line px-4 py-3 text-white outline-none focus:border-red resize-none" />
            {errors.message && <p className="text-red text-xs mt-1">{errors.message}</p>}
          </div>
          <button
            type="submit"
            disabled={sending}
            className="disabled:opacity-50 py-3 px-8 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
          >
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="mt-14 grid sm:grid-cols-3 gap-6 text-center border-t border-line pt-10">
          <div>
            <i className="fas fa-phone-alt text-red text-xl mb-3"></i>
            <p className="text-text-muted text-sm">+123 456 789</p>
          </div>
          <div>
            <i className="fas fa-envelope text-red text-xl mb-3"></i>
            <p className="text-text-muted text-sm">support@racecore.example</p>
          </div>
          <div>
            <i className="fas fa-map-marker-alt text-red text-xl mb-3"></i>
            <p className="text-text-muted text-sm">Track Row 12, Pit Lane City</p>
          </div>
        </div>
      </div>
    </>
  );
}
