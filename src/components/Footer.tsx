import { RiGithubLine, RiLinkedinFill, RiMapPinUserFill } from "react-icons/ri";
import { IoMailOutline } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";

const contacts = [
  {
    label: "GitHub",
    icon: RiGithubLine,
    link: "https://github.com/AyushVerma87654",
  },
  {
    label: "LinkedIn",
    icon: RiLinkedinFill,
    link: "https://linkedin.com/in/ayush-verma-developer",
  },
  {
    label: "Email",
    icon: IoMailOutline,
    link: "mailto:ayushverma030299@gmail.com",
  },
  {
    label: "Phone",
    icon: FaPhoneAlt,
    link: "tel:+917017560413",
  },
  {
    label: "Location",
    icon: RiMapPinUserFill,
    link: "https://www.google.com/maps/place/Dehradun,+India",
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-100 shadow-md">
      <div className="max-w-7xl mx-auto h-24 px-6 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-1">
        {/* Left: Title */}
        <h2 className="text-2xl font-bold text-gray-900">Get in Touch</h2>

        {/* Right: Contact Icons */}
        <div className="flex items-center gap-4">
          {contacts.map(({ label, icon: Icon, link }) => (
            <a
              key={label}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group p-2 rounded-full hover:bg-white/10 transition-all duration-200"
            >
              <Icon className="text-lg group-hover:text-blue-600 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
