import Image from "next/image";
import Link from "next/link";
import { cormorant } from "@/app/fonts";
import CustomArrow from "../ui/CustomArrow";

const MagazineBanner = () => {
  return (
    <div className="w-[95%] mx-auto px-4 lg:px-0 pb-12 pt-3 md:py-12">
      <div className="px-8 pt-8 pb-20 md:px-10 md:py-20 lg:py-32 lg:px-14 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] bg-[#f7f4ed] gap-2">
        <div className="grid grid-cols-1 md:flex lg:grid-cols-3 items-center justify-center gap-y-8 md:gap-3">
          <Image
            src="/mag-cover.png"
            height={500}
            width={500}
            alt="mag cover"
            className="w-full md:w-[15rem] lg:w-[13rem] 2xl:w-[18rem]"
          />
          <Image
            src="/mag-open.png"
            height={800}
            width={800}
            alt="mag open"
            className="md:w-[23rem] lg:w-[20rem] 2xl:w-[28rem] col-span-2 mt-2"
          />
        </div>
        <div className="flex flex-col gap-10 md:px-10 lg:px-0 2xl:px-10">
          <h2
            className={`${cormorant.className}  text-5xl md:text-6xl lg:text-6xl 2xl:text-7xl mt-8 xl:mt-0 text-heading`}
          >
            GET IMMERSED IN THE WORLD OF PURE ELEGANCE & STYLE
          </h2>
          <Link href={"#"} className="inline-flex items-center group">
            <span className="font-medium uppercase text-black group-hover:text-[#D6986A] transition-colors duration-300 flex items-center">
              Find out more
              <CustomArrow direction="left" className="ml-2" size="xlarge" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MagazineBanner;
