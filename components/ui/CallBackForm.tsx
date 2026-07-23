"use client";

import { FormEvent, useState } from "react";

type CallBackFormProps = {
  onSuccess?: () => void;
};

export function CallBackForm({ onSuccess }: CallBackFormProps) {
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      onSuccess?.();
      e.currentTarget.reset();
    }, 400);
  }

  return (
    <div className="call-back-form">
      <div className="call-back-form__section">
        <form className="call-back-form__form" onSubmit={handleSubmit}>
          <div className="call-back-form__inputs">
            <div className="call-back-form__input">
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                required
              />
            </div>
            <div className="call-back-form__input">
              <input
                type="email"
                name="email"
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div className="call-back-form__input">
              <input
                type="text"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </div>
            <div className="call-back-form__textarea">
              <textarea
                name="message"
                className="text-feedback"
                placeholder="Tell us about your project..."
                required
              />
            </div>
            <div className="call-back-form__bottom">
              <button
                className="call-back-form__btn-submit btn-general"
                type="submit"
                disabled={sending}
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
