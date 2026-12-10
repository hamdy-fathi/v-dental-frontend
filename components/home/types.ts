export type DoctorItem = {
  name?: string;
  short_description?: string;
  small_image?: string;
  image_main?: string;
  instagram?: string;
  facebook?: string;
  /** Branch ids set in the admin ("new-cairo", "nasr-city"). */
  branches?: string[];
};

export type ReviewItem = {
  image?: string;
  rating?: number;
  rating_text?: string;
  review_text?: string;
  reviewer_image?: string;
  reviewer_name?: string;
};

export type BranchItem = {
  iframe?: string;
  working_hours?: string;
  address?: string;
  /** Branch photos uploaded in the admin. */
  images?: string[];
};

export type FeatureItem = {
  title?: string;
  description?: string;
  image?: string;
};

export type AvailableDoctor = {
  image?: string;
  name?: string;
  short_description?: string;
};

