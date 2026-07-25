export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  publishedDate: string;
  image: string;
}

export interface Testimonial {
  id: string;
  content: string;
  author: string;
  rating: number;
}
