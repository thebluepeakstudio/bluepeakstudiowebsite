import React, { useState } from "react";
import Button from "./Button";
import FormFieldLabel from "./FormFieldLabel";
import toast from "react-hot-toast";
import { apiUrl } from "../../utils/apiBase";

const ContactForm = ({ variant = "page", onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    contactNo: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.contactNo || !formData.email || !formData.message) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Form has been submitted successfully!");

        setFormData({
          name: "",
          contactNo: "",
          email: "",
          message: "",
        });
        onSuccess?.();
      } else {
        toast.error(data.message || "Something went wrong!");
      }
    } catch {
      toast.error("Server error — please try again later");
    } finally {
      setLoading(false);
    }
  };

  const isPopup = variant === "popup";
  const isEditorial = variant === "editorial";

  const fieldLabel = (text) =>
    isEditorial ? (
      <label className="font-mono text-mono-xs uppercase text-ink-secondary">{text}</label>
    ) : (
      <FormFieldLabel required>{text}</FormFieldLabel>
    );

  const inputClass = isEditorial ? "bp-input" : "";

  return (
    <div
      className={
        isPopup || isEditorial
          ? ""
          : "overflow-hidden rounded-3xl border border-white/10 bg-white/5 py-10 px-4 shadow-xl backdrop-blur-xl lg:ml-16 lg:mr-16 lg:px-10"
      }
    >
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-gutter-md ${isEditorial ? "" : "contact-us-form dm-sans justify-center gap-3"}`}
      >
        <div className="flex flex-col gap-gutter-xs">
          {fieldLabel("Your name")}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder={isEditorial ? "Alex Rivera" : undefined}
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          {fieldLabel("Contact number")}
          <input
            type="text"
            name="contactNo"
            value={formData.contactNo}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          {fieldLabel("Email")}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder={isEditorial ? "alex@company.com" : undefined}
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          {fieldLabel("Project brief")}
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={isEditorial ? 4 : undefined}
            className={isEditorial ? "bp-input min-h-[120px] resize-y" : undefined}
            placeholder={isEditorial ? "Tell us about your goals and timeline…" : undefined}
          />
        </div>

        <div className={isEditorial ? "flex justify-center pt-gutter-xs" : isPopup ? "flex justify-center pt-1" : "mx-auto flex w-[50%] items-center justify-center"}>
          {isEditorial ? (
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-full bg-pill-surface px-gutter-xl py-3.5 font-body text-label-pill uppercase text-pill-ink transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              {loading ? "Sending…" : "Send enquiry"}
            </button>
          ) : (
            <Button type="submit" disabled={loading} title={loading ? "Sending..." : "Submit!"} />
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
