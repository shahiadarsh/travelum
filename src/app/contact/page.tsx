import Image from "next/image";
import { cormorant } from "@/app/fonts";
import { images } from "@/assets/images";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import MapSection from "@/components/contact/MapSection";
import InstagramGallery from "@/components/shared/InstagramGallery";

export default function ContactPage() {
  return (
    <main className={`${cormorant.variable} min-h-screen`}>
      {/* Page Title */}
      <div className="box2 mx-auto pt-12 pb-20 text-center">
        <h1
          className={`${cormorant.className} text-[32px] font-semibold md:text-[35px] lg:text-[40px] text-heading`}
        >
          Contact
        </h1>
      </div>

      {/* Map Section */}
      <MapSection />

      {/* Contact Information */}
      <ContactInfo />

      {/* Contact Form Section */}
      <section className="max-w-7xl mx-auto pt-10 pb-24 md:py-16 lg:pb-24 box2 border-b border-b-[1px]-black">
        <div className="grid lg:grid-cols-2 gap-7 items-center">
          <div className="relative h-[250px] md:h-[500px] w-full">
            <Image
              alt="Ellipse magazines"
              className="lg:pb-10 object-cover"
              fill
              priority
              src={images.contactImg}
            />
          </div>
          <div className="space-y-6 lg:pt-5">
            <h2
              className={`${cormorant.className} text-3xl font-semibold tracking-tight text-heading`}
            >
              Feel free to write us
            </h2>
            <p className="text-[#7f7f7f] text-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
              finibus, nisi vitae dapibus luctus, ante magna auctor magna,
              aliquet lacinia mauris.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <div className="py">
        <InstagramGallery username="travelum" />
      </div>
    </main>
  );
}
