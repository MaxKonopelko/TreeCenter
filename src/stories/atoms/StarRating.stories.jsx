import { StarRating } from '../../components/atoms/StarRating';

export default {
  title: '🔵 Atoms/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  argTypes: {
    rating:  { control: { type: 'range', min: 1, max: 5, step: 0.1 } },
    reviews: { control: 'number' },
    size:    { control: { type: 'range', min: 10, max: 24 } },
  },
};

const T = args => <StarRating {...args}/>;

export const Default     = T.bind({}); Default.args     = { rating: 4.8, reviews: 1923 };
export const FiveStars   = T.bind({}); FiveStars.args   = { rating: 5.0, reviews: 2847 };
export const NoReviews   = T.bind({}); NoReviews.args   = { rating: 3.5 };
export const LargeSize   = T.bind({}); LargeSize.args   = { rating: 4.7, reviews: 412, size: 20 };
