// Central image assets file
export const images = {
  //Logo
  logo: "/logo.svg",
  logoWhite: "/logo-white.svg",

  // Placeholder
  placeholder: "/placeholder.svg",

  // About page images
  aboutImg1: "/about/about_img1.jpg",
  aboutBlog: "/about/home5_blog19.jpg",

  // Contact page images
  contactImg: "/contact/about_img2.jpg",

  // Magazine images
  magazineCover: "/mag-cover.png",
  magazineOpen: "/mag-open.png",
  magazineGallery: "/magzine/gall_05.jpg",
  magazineVideo: "/magzine/magzine-watch-video.jpg",

  // Carousel images (commonly used)
  carousel1: "/carsoul1.jpg",
  carousel2: "/carsoul2.jpg",
  carousel3: "/carsoul3.jpg",

  // Home blog images
  homeBlog1: "/home_blog_1.jpg",
  homeBlog2: "/home_blog_2.jpg",
  homeBlog3: "/home_blog_3.jpg",

  grayPaperBg: "/gray-paper-bg.jpeg",
} as const;

export type ImageKey = keyof typeof images;
