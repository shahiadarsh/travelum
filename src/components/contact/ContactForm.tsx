"use client";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import axiosInstance from "@/config/axios";
import { formatName } from "@/lib/utils";
import CustomArrow from "../ui/CustomArrow";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    message: "",
    email: "",
    name: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({
    message: "",
    email: "",
    name: "",
  });

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value))
          return "Name should contain only letters";
        return "";
      case "message":
        if (!value.trim()) return "Message is required";
        if (!/^[a-zA-Z\s.,!?]+$/.test(value))
          return "Message should contain only letters and basic punctuation";
        return "";
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Please enter a valid email address";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "name" ? formatName(value) : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };

    setErrors(newErrors);

    // Check if there are any errors
    if (Object.values(newErrors).some((error) => error !== "")) {
      toast.error("Please fix the errors before submitting");
      return;
    }

    setIsSubmitting(true);

    try {
      await axiosInstance.post("/public/leads", formData);

      // Success
      toast.success("Thank you! Your message has been received.");

      // Reset form
      setFormData({ message: "", email: "", name: "" });
      setErrors({ message: "", email: "", name: "" });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(
        "There was a problem submitting your form. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your Message *"
          className={`w-full border mt-7 lg:mt-0 p-4 min-h-[160px] focus:outline-none transition-colors ${
            errors.message
              ? "border-red-500"
              : "border-black focus:border-black"
          }`}
          required
          disabled={isSubmitting}
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message}</p>
        )}
      </div>

      <div>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your Email *"
          className={`w-full border-b pt-4 px-2 pb-1 focus:outline-none transition-colors ${
            errors.email ? "border-red-500" : "border-black focus:border-black"
          }`}
          required
          disabled={isSubmitting}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      <div>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your Name *"
          className={`w-full border-b pt-4 px-2 pb-1 focus:outline-none transition-colors ${
            errors.name ? "border-red-500" : "border-black focus:border-black"
          }`}
          required
          disabled={isSubmitting}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center group cursor-pointer disabled:opacity-70"
      >
        <span className="flex items-center font-medium uppercase text-gray-900 group-hover:text-[#D6986A] ">
          {isSubmitting ? "Sending..." : "Send"}
          <CustomArrow direction="left" size="xlarge" className="ml-2" />
        </span>
      </button>
    </form>
  );
}
