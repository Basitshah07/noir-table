export type Testimonial = {
  id: string;
  name: string;
  initials: string;
  context: string;
  review: string;
  rating: number;
};

/**
 * Sample testimonials for demonstration only — replace with genuine
 * customer reviews before any real launch.
 */
export const testimonials: Testimonial[] = [
  {
    id: "sample-ayesha",
    name: "Ayesha Khan",
    initials: "AK",
    context: "Family dinner",
    review:
      "The room feels calm and premium without being stiff. Our family dinner ran long because nobody wanted to leave — the grilled chicken steak and lava cake were the highlights.",
    rating: 5,
  },
  {
    id: "sample-bilal",
    name: "Bilal Ahmed",
    initials: "BA",
    context: "Weekend visit",
    review:
      "You can tell the kitchen cares about presentation. The alfredo was properly creamy, the mocktail fresh, and the service unhurried in the best way.",
    rating: 5,
  },
  {
    id: "sample-fatima",
    name: "Fatima Noor",
    initials: "FN",
    context: "Birthday celebration",
    review:
      "We booked for a small birthday and the team made it feel special — beautiful table, great coffee to finish, and a menu with something for everyone.",
    rating: 4,
  },
];
