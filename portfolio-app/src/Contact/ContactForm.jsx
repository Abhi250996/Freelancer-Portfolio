import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setSuccess("Message sent successfully 🚀");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 flex flex-col gap-6"
    >
      {/* Header */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800">Let’s Talk 👋</h3>
        <p className="text-sm text-gray-500 mt-1">
          Fill the form and I’ll get back to you within 24 hours.
        </p>
      </div>

      {/* Name */}
      <div className="relative">
        <input
          type="text"
          name="name"
          required
          placeholder=" "
          value={formData.name}
          onChange={handleChange}
          className="peer w-full px-4 py-3 rounded-lg border border-gray-300 
                     focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500 
                     outline-none transition"
        />
        <label
          className="absolute left-4 top-3 text-gray-500 text-sm bg-white px-1 transition-all
                          peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm
                          peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-600"
        >
          Your Name
        </label>
      </div>

      {/* Email */}
      <div className="relative">
        <input
          type="email"
          name="email"
          required
          placeholder=" "
          value={formData.email}
          onChange={handleChange}
          className="peer w-full px-4 py-3 rounded-lg border border-gray-300 
                     focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500 
                     outline-none transition"
        />
        <label
          className="absolute left-4 top-3 text-gray-500 text-sm bg-white px-1 transition-all
                          peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm
                          peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-600"
        >
          Email Address
        </label>
      </div>

      {/* Message */}
      <div className="relative">
        <textarea
          rows="4"
          name="message"
          required
          placeholder=" "
          value={formData.message}
          onChange={handleChange}
          className="peer w-full px-4 py-3 rounded-lg border border-gray-300 
                     focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500 
                     outline-none resize-none transition"
        />
        <label
          className="absolute left-4 top-3 text-gray-500 text-sm bg-white px-1 transition-all
                          peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm
                          peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-600"
        >
          Message
        </label>
      </div>

      {/* Button */}
      <button
        type="submit"
        disabled={loading}
        className="mt-2 w-full py-3 rounded-lg text-white font-semibold
                   bg-gradient-to-r from-blue-900 to-blue-900
                   hover:from-indigo-700 hover:to-blue-700
                   transition-all duration-300 shadow-md hover:shadow-lg
                   disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message 🚀"}
      </button>

      {/* Feedback */}
      {success && (
        <p className="text-green-600 text-sm text-center">{success}</p>
      )}
      {error && <p className="text-red-600 text-sm text-center">{error}</p>}
    </form>
  );
}
