import { cormorant } from "@/app/fonts";

export default function ContactInfo() {
  return (
    <section className={` max-w-7xl mx-auto box2 py-10`}>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        <div className="space-y-2">
          <h2
            className={`${cormorant.className} text-2xl font-medium tracking-tight text-heading`}
          >
            Head Office
          </h2>
          <address
            className={` not-italic space-y-2 text-[#7f7f7f] font-normal`}
          >
            <p>Kungsträdgårdsgatan 16</p>
            <p>ellipse@qode.com</p>
            <p>(00) 207-582-4803</p>
          </address>
        </div>
        <div className="md:hidden w-full h-px bg-gray-200 mt-6"></div>
        <div className="space-y-4">
          <h2
            className={`${cormorant.className} text-2xl font-medium tracking-tight text-heading`}
          >
            General Quarries
          </h2>
          <address
            className={`not-italic space-y-2 text-[#7f7f7f] font-normal`}
          >
            <p>Kungsträdgårdsgatan 16</p>
            <p>ellipse@qode.com</p>
            <p>(00) 207-582-4803</p>
          </address>
        </div>
        <div className="md:hidden w-full h-px bg-gray-200 mt-6"></div>
        <div className="space-y-4">
          <h2
            className={`${cormorant.className} text-2xl font-medium tracking-tight text-heading`}
          >
            Advertising
          </h2>
          <address
            className={` not-italic space-y-2 text-[#7f7f7f] font-normal`}
          >
            <p>Kungsträdgårdsgatan 16</p>
            <p>ellipse@qode.com</p>
            <p>(00) 207-582-4803</p>
          </address>
        </div>
        <div className="md:hidden w-full h-px bg-gray-200 mt-6"></div>
        <div className="space-y-4">
          <h2
            className={`${cormorant.className} text-2xl font-medium tracking-tight text-heading`}
          >
            Sales
          </h2>
          <address
            className={` not-italic space-y-2 text-[#7f7f7f] font-normal`}
          >
            <p>Kungsträdgårdsgatan 16</p>
            <p>ellipse@qode.com</p>
            <p>(00) 207-582-4803</p>
          </address>
        </div>
      </div>

      <div className="md:hidden lg:block w-full h-px bg-gray-200 mt-14"></div>
    </section>
  );
}
