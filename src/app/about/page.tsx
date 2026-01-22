"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cormorant } from "@/app/fonts";
import { images } from "@/assets/images";
import CustomArrow from "@/components/ui/CustomArrow";

export default function AboutPage() {
  return (
    <div className=" mx-auto box2 pb-20">
      {/* Header Section */}
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="py-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <h1
          className={`${cormorant.className} font-semibold text-[32px] md:text-[35px] lg:text-[40px] text-heading`}
        >
          About Travelum
        </h1>
      </motion.div>

      {/* Workspace Image Section */}
      <motion.div
        animate={{ opacity: 1 }}
        className="w-full mb-20 overflow-hidden"
        initial={{ opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="">
          <Image
            alt="Magazine workspace with laptop and books"
            className="w-full h-auto"
            height={800}
            priority
            src={images.aboutImg1}
            width={1800}
          />
        </div>
      </motion.div>

      {/* Text Section with Decorative M */}
      <div className="max-w-6xl mx-auto mb-20 px-4 md:px-12 lg:px-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="relative">
              <motion.div
                animate={{ opacity: 1 }}
                className="text-gray-600"
                initial={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <p className="mb-6">
                  <span
                    className={`${cormorant.className} float-left text-[120px] md:text-[120px] text-[#D6986A] leading-[0.8] mr-4 mt-1`}
                    style={{
                      marginBottom: "-20px",
                    }}
                  >
                    M
                  </span>
                  <span className="text-md text-[#7f7f7f] leading-relaxed">
                    orem ipsum dolor sit amet, consectetur adipiscing elit.
                    Phasellus finibus, nisi vitae dapibus luctus, ante magna
                    auctor magna, aliquet lacinia mauris magna a ligula. Nunc
                    pharetra lectus eros, at blandit nisi iaculis vel. Donec
                    vehicula eros nibh, in efficitur libero luctus vel. Nunc ac
                    augue sapien. Praesent mollis dolor a velit porta, non
                    egestas mauris facilisis.
                  </span>
                </p>
                <p className="text-md text-[#7f7f7f] leading-relaxed">
                  Quisque venenatis tempor enim, quis mollis quam hendrerit ut.
                  Praesent tempor, eros in sodales dignissim, augue tellus
                  convallis eros, at ultrices nibh neque sed turpis. Cras
                  consequat placerat enim in varius.
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p className="mb-6 text-md text-[#7f7f7f] leading-relaxed">
              Etiam turpis nunc, pulvinar ac mauris ut, sagittis eleifend magna.
              Aenean eu lectus non massa dignissim blandit. Nullam convallis
              elit in pretium condimentum. Vestibulum placerat ullamcorper eros
              at vehicula. Integer commodo eu quam eu molestie. Nunc tempor sit
              amet lorem ac vulputate.
            </p>
            <p className="text-md text-[#7f7f7f] leading-relaxed">
              Nunc tempor sit amet lorem ac vulputate. Fusce porta molestie ex,
              sit amet pulvinar odio bibendum eget. Integer condimentum elit sit
              amet sem ullamcorper, ut malesuada orci.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tablet Reading Section */}
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#F7F3E8] mb-20 "
        initial={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="mx-auto pt-6 md:pt-0 pb-10 md:pb-24 lg:pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center 2xl:w-full">
            <div className="overflow-hidden">
              <Image
                alt="Tablet showing magazine content"
                className="w-full md:w-[600px] h-auto"
                height={600}
                src={images.aboutBlog}
                width={600}
              />
            </div>
            <div className="space-y-6 px-5 md:pr-20 md:pl-5">
              <motion.h2
                className={`${cormorant.className} text-3xl md:text-4xl lg:text-[40px] font-medium text-heading`}
                transition={{ duration: 0.3 }}
                whileHover={{ opacity: 0.8 }}
              >
                <span className="bg-left-bottom text-md font-semibold inline-block">
                  Adding a moments of good reading, enjoy now!
                </span>
              </motion.h2>
              <p className="text-[#7f7f7f] leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
                egestas a enim in convallis. Curabitur condimentum, arcu nec.
              </p>
              <div className="flex items-center group/readmore cursor-pointer">
                <span className="font-medium uppercase text-gray-900 group-hover/readmore:text-[#D6986A] transition-colors duration-300">
                  Find Out
                </span>
                <div className="-ml-3 transform transition-transform duration-300 ease-out group-hover/readmore:translate-x-1">
                  <CustomArrow
                    className="ml-4 text-gray-900 group-hover/readmore:text-[#D6986A]"
                    direction="left"
                    size="xlarge"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
