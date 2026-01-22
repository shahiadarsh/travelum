export default function MapSection() {
  return (
    <section className="max-w-7xl h-[500px] mx-auto relative box2 mb-16">
      <iframe
        allowFullScreen
        aria-label="Map of Bangalore, India"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.886539542!2d77.4908140670898!3d12.953997399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sus!4v1715608123456!5m2!1sen!2sus"
        style={{ border: 0 }}
        width={"100%"}
        title="Map of Bangalore, India"
      ></iframe>
    </section>
  );
}
