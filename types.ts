
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  relation: string;
  quote: string;
}

export interface Content {
  home: {
    hero: {
      title: string;
      subtitle: string;
      image: string;
    };
    about: {
      title: string;
      text: string;
    };
    testimonials: Testimonial[];
  };
  about: {
    title: string;
    mission: string;
    values: string;
    image: string;
  };
  services: Service[];
}
