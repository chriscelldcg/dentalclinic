import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MapPin, Phone, Calendar, Facebook } from "lucide-react";

/*
  FULL MULTI-PAGE WEBSITE STRUCTURE
  - Healthy Smile
  - Perfect Teeth
  - 1Smile City
  - Branch Locator
  - Services per Specialty
  - Doctor Profiles (CV-style)
  - Appointment Form
  - Messenger / Viber CTA
  - SEO-ready content
*/

export default function DentalCenterGroupWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* NAVBAR */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Dental Center Group</h1>
          <nav className="flex gap-6 text-sm">
            <a href="#healthy">Healthy Smile</a>
            <a href="#perfect">Perfect Teeth</a>
            <a href="#onesmile">1Smile City</a>
            <a href="#services">Services</a>
            <a href="#branches">Branches</a>
            <a href="#doctors">Doctors</a>
            <a href="#appointment">Appointment</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Transforming Smiles Across the Philippines
            </h2>
            <p className="mt-6 text-lg max-w-xl">
              A nationwide network of modern, multi-specialty dental clinics located in major malls across Luzon, Visayas, and Mindanao.
            </p>
            <div className="mt-8 flex gap-4">
              <Button className="rounded-2xl px-6"><Calendar className="mr-2"/>Book Appointment</Button>
              <Button variant="outline" className="rounded-2xl px-6">Find a Branch</Button>
            </div>
          </motion.div>
          <motion.img
            src="/images/hero-clinic.jpg"
            alt="Dental Clinic Interior"
            className="rounded-2xl shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        </div>
      </section>

      {/* BRAND PAGES */}
      <section id="healthy" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold mb-6">Healthy Smile Dental Center</h2>
        <img src="/images/healthy-smile.jpg" className="rounded-2xl mb-6" />
        <p className="max-w-4xl text-lg">
          Healthy Smile Dental Center is a multi-specialty dental, skin, and wellness clinic equipped with state-of-the-art dental chairs, panoramic X-rays, CBCT systems, and modern sterilization facilities.
        </p>
      </section>

      <section id="perfect" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-6">Perfect Teeth Dental Center</h2>
          <img src="/images/perfect-teeth.jpg" className="rounded-2xl mb-6" />
          <p className="max-w-4xl text-lg">
            Perfect Teeth Dental Center offers the same comprehensive dental services with a strong focus on orthodontics, esthetic dentistry, and patient-centered care.
          </p>
        </div>
      </section>

      <section id="onesmile" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold mb-6">1Smile City Dental Center</h2>
        <img src="/images/1smile.jpg" className="rounded-2xl mb-6" />
        <p className="max-w-4xl text-lg">
          1Smile City Dental Center delivers accessible, high-quality dental services conveniently located in lifestyle and commercial centers.
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-10">Dental Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["General Dentistry", "Orthodontics & Clear Aligners", "Dental Implants", "Oral Surgery", "Cosmetic Dentistry", "Pediatric Dentistry"].map(service => (
              <Card key={service} className="rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-xl">{service}</h3>
                  <p className="mt-3 text-sm">Advanced treatment delivered by experienced dental specialists.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section id="doctors" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold mb-10">Our Dental Professionals</h2>
        <div className="grid md:grid-cols-4 gap-6">

          <Card className="rounded-2xl">
            <CardContent className="p-6 text-center">
              <img src="/images/dr-sophia-dela-cruz.png" alt="Dr. Sophia Dela Cruz" className="h-28 w-28 mx-auto rounded-full mb-4 object-cover" />
              <h3 className="font-semibold">Dr. Sophia Dela Cruz</h3>
              <p className="text-sm mt-1">Founder & Treasurer</p>
              <p className="text-xs">Orthodontics • Esthetic Dentistry</p>
              <Button variant="outline" className="mt-4 rounded-xl">View Full CV</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6 text-center">
              <img src="/images/dr-jose-reuben.png" alt="Dr. Jose Reuben Dela Cruz" className="h-28 w-28 mx-auto rounded-full mb-4 object-cover" />
              <h3 className="font-semibold">Dr. Jose Reuben Dela Cruz</h3>
              <p className="text-sm mt-1">Clinic Director</p>
              <p className="text-xs">Orthodontics • Surgery</p>
              <Button variant="outline" className="mt-4 rounded-xl">View Full CV</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6 text-center">
              <img src="/images/dr-ceed-manuel.png" alt="Dr. Ceed Manuel Dela Cruz" className="h-28 w-28 mx-auto rounded-full mb-4 object-cover" />
              <h3 className="font-semibold">Dr. Ceed Manuel Dela Cruz</h3>
              <p className="text-sm mt-1">Operations Head</p>
              <p className="text-xs">Orthodontics</p>
              <Button variant="outline" className="mt-4 rounded-xl">View Full CV</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6 text-center">
              <img src="/images/dr-carmela-dela-cruz.png" alt="Dr. Carmela Dela Cruz" className="h-28 w-28 mx-auto rounded-full mb-4 object-cover" />
              <h3 className="font-semibold">Dr. Carmela Dela Cruz</h3>
              <p className="text-sm mt-1">Operations Head</p>
              <p className="text-xs">General Dentistry</p>
              <Button variant="outline" className="mt-4 rounded-xl">View Full CV</Button>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* BRANCH LOCATOR */}
      <section id="branches" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-6">Branch Locator</h2>
          <input placeholder="Search by city or mall" className="w-full max-w-md p-3 border rounded-xl mb-6" />
          <div className="grid md:grid-cols-3 gap-6">
            {["SM Fairview", "SM North EDSA", "SM Seaside Cebu", "SM Davao"].map(branch => (
              <Card key={branch} className="rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="font-semibold">{branch}</h3>
                  <p className="text-sm mt-2 flex items-center"><MapPin className="mr-2 h-4"/>Mall Location</p>
                  <Button className="mt-4 rounded-xl">View Details</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* APPOINTMENT */}
      <section id="appointment" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold mb-6">Book an Appointment</h2>
        <p className="mb-4 text-sm max-w-xl">Choose your preferred booking option. Our team will respond promptly.</p>

        {/* GOOGLE FORM EMBED / LINK */}
        <div className="mb-6">
          <a
            href="https://forms.gle/YOUR_GOOGLE_FORM_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-2xl"
          >
            Book via Google Form
          </a>
        </div>

        {/* GMAIL OPTION */}
        <div className="mb-6">
          <a
            href="mailto:appointments@dentalcentergroup.ph?subject=Dental Appointment Request"
            className="inline-block bg-gray-800 text-white px-6 py-3 rounded-2xl"
          >
            Book via Email (Gmail)
          </a>
        </div>

        {/* WHATSAPP / VIBER */}
        <div className="flex gap-4">
          <a
            href="https://wa.me/639XXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-6 py-3 rounded-2xl"
          >
            WhatsApp
          </a>
          <a
            href="viber://chat?number=639XXXXXXXXX"
            className="bg-purple-600 text-white px-6 py-3 rounded-2xl"
          >
            Viber
          </a>
        </div>
      </section>

      {/* FLOATING CHAT */}
      <a href="#" className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg">
        <Facebook />
      </a>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-200 py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold">Dental Center Group</h4>
            <p className="text-sm mt-2">Caring • Modern • Nationwide</p>
          </div>
          <div>
            <h4 className="font-semibold">Head Office</h4>
            <p className="text-sm">1147 Isidro Mendoza St., Paco, Manila</p>
          </div>
          <div>
            <h4 className="font-semibold">Connect</h4>
            <p className="text-sm">Facebook | Messenger | Viber</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
