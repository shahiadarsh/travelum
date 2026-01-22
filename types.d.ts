type TBlog = {
  [x: string]: ReactNode;
  _id: string;
  title: string;
  subtitle: string;
  content: string;
  thumbnail: string;
  createdAt: string;
  categories: Array;
  publishedAt: string;
  featured: boolean;
  slug: string;
  author: {
    bio: ReactNode;
    fullName: string;
    image: string;
  };
};

type TMagazine = {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  createdAt: string;
  slug: string;
  category: string;
  isFeatured: boolean;
};

type TCategory = {
  _id: string;
  title: string;
  image: string;
  forBlogs: boolean;
  forMagazines: boolean;
};

type TEdition = {
  _id: string;
  title: string;
  slug: string;
  thumbnail: string;
  createdAt: string;
  price: { $numberDecimal: string };
};
