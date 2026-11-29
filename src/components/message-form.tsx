"use client";

import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { phoneCountries } from "@/lib/phone-countries";


const MessageForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [mountTime, setMountTime] = useState<number>(0);
    const formRef = useRef<HTMLFormElement>(null);
    const phoneRef = useRef<HTMLInputElement>(null);
    const [iso, setIso] = useState("US");
    const country = phoneCountries.find((c) => c.iso === iso) ?? phoneCountries[0];

    useEffect(() => {
        setMountTime(Date.now());
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setFormStatus('idle');
        setErrorMessage('');

        const formData = new FormData(e.currentTarget);
        const data = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            phoneNumber: `${formData.get('countryCode')} ${formData.get('phoneNumber')}`,
            message: formData.get('message'),
            website_url: formData.get('website_url'),
            timestamp: mountTime,
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to send message');
            }

            setFormStatus('success');
            formRef.current?.reset();
        } catch (error) {
            setFormStatus('error');
            setErrorMessage(error instanceof Error ? error.message : 'Failed to send message. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full max-w-[640px] mx-auto px-6 md:px-0 space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-normal">Message us</h2>
                <p className="text-[15px] text-[#6B7280] sm:text-base">Fill up the form and our team will get back to you within 24 hours</p>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="absolute opacity-0 -z-10 w-0 h-0 overflow-hidden">
                    <label htmlFor="website_url">Website URL</label>
                    <input
                        type="text"
                        name="website_url"
                        id="website_url"
                        tabIndex={-1}
                        autoComplete="off"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm">
                            First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            name="firstName"
                            type="text"
                            placeholder="First Name"
                            required
                            className="w-full px-4 py-3 rounded-lg bg-[#F9FAFB] border-0"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm">
                            Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            name="lastName"
                            type="text"
                            placeholder="Last Name"
                            required
                            className="w-full px-4 py-3 rounded-lg bg-[#F9FAFB] border-0"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm">
                        Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        name="email"
                        type="email"
                        placeholder="you@gmail.com"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-[#F9FAFB] border-0"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-sm">
                        Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                        name="subject"
                        type="text"
                        placeholder="What is this about?"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-[#F9FAFB] border-0"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-sm">Phone Number</label>
                    <div className="flex space-x-2">
                        <div className="relative w-[42%] shrink-0 sm:w-1/4">
                        <input type="hidden" name="countryCode" value={country.dial} />
                        <select
                            aria-label="Country code"
                            value={iso}
                            onChange={(e) => {
                                setIso(e.target.value);
                                if (phoneRef.current) phoneRef.current.value = "";
                            }}
                            className="w-full appearance-none truncate rounded-lg border-0 bg-[#F9FAFB] py-3 pl-3 pr-10 sm:pl-4"
                        >
                            {phoneCountries.map((c) => (
                                <option key={c.iso} value={c.iso}>{c.dial} ({c.name})</option>
                            ))}
                        </select>
                        <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#0C0C21]" />
                        </div>
                        <input
                            ref={phoneRef}
                            name="phoneNumber"
                            type="tel"
                            inputMode="numeric"
                            pattern={`[0-9]{${country.min},${country.max}}`}
                            maxLength={country.max}
                            placeholder={country.example}
                            title={country.min === country.max ? `Enter ${country.max} digits` : `Enter ${country.min} to ${country.max} digits`}
                            className="w-full px-4 py-3 rounded-lg bg-[#F9FAFB] border-0"
                            onKeyPress={(e) => {
                                if (!/[0-9]/.test(e.key)) {
                                    e.preventDefault();
                                }
                            }}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, '');
                                e.target.value = value;
                            }}
                            required
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm">
                        Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="message"
                        placeholder="Leave us a message"
                        rows={6}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-[#F9FAFB] border-0 resize-none"
                    />
                </div>

                {formStatus === 'success' && (
                    <p className="text-green-600 text-sm">Message sent successfully! We&apos;ll get back to you soon.</p>
                )}
                {formStatus === 'error' && (
                    <p className="text-red-600 text-sm">{errorMessage}</p>
                )}

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
            </form>
        </div>
    );
};

export default MessageForm;