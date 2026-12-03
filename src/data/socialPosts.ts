import andeMommo450 from '@/assets/images/social/post-ande-mommo-450.webp';
import andeMommo from '@/assets/images/social/post-ande-mommo.webp';
import hayasebatAlternative450 from '@/assets/images/social/post-hayasebat-alternative-450.webp';
import hayasebatAlternative from '@/assets/images/social/post-hayasebat-alternative.webp';
import hayasebatBeThatBrand450 from '@/assets/images/social/post-hayasebat-be-that-brand-450.webp';
import hayasebatBeThatBrand from '@/assets/images/social/post-hayasebat-be-that-brand.webp';
import hayasebatEveryFamily450 from '@/assets/images/social/post-hayasebat-every-family-450.webp';
import hayasebatEveryFamily from '@/assets/images/social/post-hayasebat-every-family.webp';
import hayasebatLife450 from '@/assets/images/social/post-hayasebat-life-450.webp';
import hayasebatLife from '@/assets/images/social/post-hayasebat-life.webp';
import hayasebatPlanting450 from '@/assets/images/social/post-hayasebat-planting-450.webp';
import hayasebatPlanting from '@/assets/images/social/post-hayasebat-planting.webp';
import hayasebatPremium450 from '@/assets/images/social/post-hayasebat-premium-450.webp';
import hayasebatPremium from '@/assets/images/social/post-hayasebat-premium.webp';
import hayasebatTraining450 from '@/assets/images/social/post-hayasebat-training-450.webp';
import hayasebatTraining from '@/assets/images/social/post-hayasebat-training.webp';
import miawaPremium450 from '@/assets/images/social/post-miawa-premium-450.webp';
import miawaPremium from '@/assets/images/social/post-miawa-premium.webp';
import ovidBuyingMadeEasy450 from '@/assets/images/social/post-ovid-buying-made-easy-450.webp';
import ovidBuyingMadeEasy from '@/assets/images/social/post-ovid-buying-made-easy.webp';
import ovidDownPayment450 from '@/assets/images/social/post-ovid-down-payment-450.webp';
import ovidDownPayment from '@/assets/images/social/post-ovid-down-payment.webp';
import ovidFurnished450 from '@/assets/images/social/post-ovid-furnished-450.webp';
import ovidFurnished from '@/assets/images/social/post-ovid-furnished.webp';
import ovidNewYear450 from '@/assets/images/social/post-ovid-new-year-450.webp';
import ovidNewYear from '@/assets/images/social/post-ovid-new-year.webp';
import ovidPaymentPlans450 from '@/assets/images/social/post-ovid-payment-plans-450.webp';
import ovidPaymentPlans from '@/assets/images/social/post-ovid-payment-plans.webp';
import ovidSpeedAndQuality450 from '@/assets/images/social/post-ovid-speed-and-quality-450.webp';
import ovidSpeedAndQuality from '@/assets/images/social/post-ovid-speed-and-quality.webp';
import type { ImageAsset, SocialPost } from '@/types/content';

function postImage(src: string, src450: string): ImageAsset {
  return {
    src,
    srcSet: `${src450} 450w, ${src} 900w`,
    width: 900,
    height: 900,
  };
}

/**
 * Square post artwork exported from the supplied social samples, paired with
 * live Instagram chrome in `InstagramCard`. Keep captions and hashtags here so
 * new campaigns only need a data entry and artwork file.
 */
export const socialPosts: SocialPost[] = [
  {
    id: 'ovid-new-year',
    title: 'Ovid — New Year, New Home',
    image: postImage(ovidNewYear, ovidNewYear450),
    alt: 'Ovid Real Estate post with high-rise buildings behind a field of yellow flowers and an Amharic New Year headline.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'hayasebat-premium',
    title: 'HayaSebat — Premium Branding',
    image: postImage(hayasebatPremium, hayasebatPremium450),
    alt: 'HayaSebat post with a red frame around a black-and-white photo of a person holding a tablet and Amharic copy.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'hayasebat-be-that-brand',
    title: 'HayaSebat — Be That Brand',
    image: postImage(hayasebatBeThatBrand, hayasebatBeThatBrand450),
    alt: 'HayaSebat post reading “Don’t Just Have a Brand, Be That Brand!” beside a stack of branded boxes.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'miawa-premium',
    title: 'Miawa — Premium Refreshment',
    image: postImage(miawaPremium, miawaPremium450),
    alt: 'Miawa Spring Water post with a water bottle in front of a waterfall and the headline “Premium Refreshment.”',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'ovid-buying-made-easy',
    title: 'Ovid — Buying Made Easy',
    image: postImage(ovidBuyingMadeEasy, ovidBuyingMadeEasy450),
    alt: 'Ovid Real Estate post with a hand holding a house key in front of an apartment building and an Amharic headline.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'ande-mommo-spirit',
    title: "Ande Mommo — The Spirit of Mommo's Love",
    image: postImage(andeMommo, andeMommo450),
    alt: 'Ande Mommo post with a group of women in traditional dress holding woven baskets against a green background.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'ovid-payment-plans',
    title: 'Ovid — Flexible Payment Plans',
    image: postImage(ovidPaymentPlans, ovidPaymentPlans450),
    alt: 'Ovid Real Estate post with Kings’ Towers branding, three Amharic payment-plan cards, and a city building backdrop.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'hayasebat-planting',
    title: 'HayaSebat — Planting Campaign',
    image: postImage(hayasebatPlanting, hayasebatPlanting450),
    alt: 'HayaSebat post with a hand planting seeds in dark soil, a red header, and Amharic copy.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'hayasebat-training',
    title: 'HayaSebat — Brand Training',
    image: postImage(hayasebatTraining, hayasebatTraining450),
    alt: 'HayaSebat training post with a man in a suit, a megaphone graphic, and the headline “Only Few Seats Left! Register Now!”',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'ovid-furnished',
    title: 'Ovid — Fully Furnished Homes',
    image: postImage(ovidFurnished, ovidFurnished450),
    alt: 'Ovid Real Estate post with a furnished living room, a price tag, and a blue gradient background.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'hayasebat-life',
    title: 'HayaSebat — Life',
    image: postImage(hayasebatLife, hayasebatLife450),
    alt: 'HayaSebat post with a red background, a statue of a man raising a hammer, and Amharic copy.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'hayasebat-alternative',
    title: 'HayaSebat — Alternative',
    image: postImage(hayasebatAlternative, hayasebatAlternative450),
    alt: 'HayaSebat post with bold outlined Amharic lettering inside a speech bubble on a red background.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'ovid-down-payment',
    title: 'Ovid — 8% Down Payment',
    image: postImage(ovidDownPayment, ovidDownPayment450),
    alt: 'Ovid Real Estate post with apartment buildings, a 60,000 birr headline, and an 8% down-payment badge.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'ovid-speed-and-quality',
    title: 'Ovid — Speed and Quality',
    image: postImage(ovidSpeedAndQuality, ovidSpeedAndQuality450),
    alt: 'Ovid Real Estate post with angled apartment-building photos above a blue city skyline and an Amharic headline.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
  {
    id: 'hayasebat-every-family',
    title: 'HayaSebat — Every Family',
    image: postImage(hayasebatEveryFamily, hayasebatEveryFamily450),
    alt: 'HayaSebat post with a lone tree on desert sand, a large quotation mark, and Amharic copy.',
    username: 'heyy_user',
    likes: 1992,
    caption: 'The quick brown fox',
    hashtags: ['#OMG', '#NICE', '#cats', '#fine', '#lovely', '#family'],
  },
];
