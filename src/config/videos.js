// PASTE YOUR YOUTUBE LINKS HERE. This is the only list you need to edit.
// Videos must be Public or Unlisted, with "Allow embedding" switched on.
// Any link format works: watch?v=, youtu.be, shorts or embed.
// Shorts links show in a tall frame. For a vertical video with another link type, add vertical: true.
// featured: true puts a video on the home page (use three).

const WORK = 'Editing and channel management'
const v = (category, id, title, description, extra = {}) => ({
  title, category, link: `https://youtu.be/${id}`, client: WORK, description, ...extra,
})

// To add a video, copy this shape into the list:
// { title: '', category: 'Short-form', link: 'https://youtube.com/shorts/...', client: '', description: '' },

export const videos = [
  v('Beauty & Skincare', '3xtxF9MMTYw', 'Neo Presol for Acne: My Honest Experience and Results', 'A product experience and results review.'),
  v('Beauty & Skincare', 'joTPsAjQb9w', 'I Tried Anua Niacinamide 10% + TXA 4% Serum: Is It Worth It?', 'A serum review with a clear question to answer.', { featured: true }),
  v('Beauty & Skincare', 'tJqD696vv3I', 'Feah UltraHigh Sunblock and SkinScience Sunscreen Lotion', 'A sunscreen review.'),
  v('Beauty & Skincare', 'A6umuMhJu60', 'Nivea Radiant and Beauty Review', 'A body care product review.'),
  v('Beauty & Skincare', 'Rhv4LmEj8ps', 'Most Effective Bar Soaps for Even Skin Tone: Dettol Soaps', 'A bar soap round-up.'),

  v('Talking Head', '9BdkaHSGryg', "I Hit My Limit, But Here's How I'm Rising Again", 'A personal, to-camera story.'),
  v('Talking Head', 'LJEGFKq0P7A', "Not So Obvious Reasons Women Don't Feel Pretty", 'A to-camera conversation piece.', { featured: true }),
  v('Talking Head', 'mTguqk06XZU', 'University of Ilorin Accommodation Guide', 'A practical guide for students.'),
  v('Talking Head', 'SzA2ms1JJnA', "I Fell Off, But I'm Back: Life Update", 'A life update told straight to camera.'),
  v('Talking Head', 'lHLI84UtRck', "Why You're Getting Darker", 'A skincare explainer.'),

  v('Vlogs & Lifestyle', '-6MMcjlSzh8', 'Unilorin Vlog 13: My Final Year Architecture Jury', 'A student vlog from jury day.'),
  v('Vlogs & Lifestyle', 'UTi_X6Nzxik', 'Abuja Diaries 2: A Package and a Skincare Haul', 'A day-in-the-life vlog with a haul.'),
  v('Vlogs & Lifestyle', 'BP8L6oJgKCY', 'My Second Construction Project in Abuja, Plus a Giant Shawarma', 'A work milestone and a food challenge.'),

  v('Podcast', 'PJsMtaVV4dg', 'Unveiling the Secrets of Abuja', 'The story behind the glamour.'),
  v('Podcast', '2YCguQQ0rsE', "I Stopped Using Skincare in 2024 and Here's Why", 'A solo episode on skincare.'),
  v('Podcast', 'Gmx5ZhBiV0Q', 'Girl Talk: Questions Girls Are Too Afraid to Ask Guys', 'A candid question and answer episode.'),
  v('Podcast', '6VALAl6HY-g', 'I Entered a One-Chance Car in Abuja: My Testimony', 'A personal testimony.'),
  v('Podcast', '8Q-9DDT-rAs', 'Navigating Life at 20s: Why This Decade Can Be Challenging', 'A reflective episode.'),

  v('House Tours', 'GbzT1upXfBY', 'Abuja House Tour: A Small 3 Bedroom Luxury with BQ', 'A walk through a three bedroom home.', { featured: true }),
  v('House Tours', 'A1HT7QEO2i8', 'Abuja House Tour: 5 Bedroom Furnished Home', 'A furnished home tour.'),
  v('House Tours', 'yvX4t3OoIFY', 'Luxurious 5 Bedroom House Tour in Abuja', 'A luxury home tour.'),
  v('House Tours', 'BEx7R6obyHc', 'University Room Tour: Primrose Hostel, Unilorin', 'A student hostel tour.'),
]

// A category only appears on the site once it has at least one video.
export const categories = {
  'Beauty & Skincare': 'Product stories with a clear verdict and room for the details.',
  'Talking Head': 'Tight pacing that keeps your voice at the centre.',
  'Vlogs & Lifestyle': 'Real days, shaped into stories with a beginning and a payoff.',
  'Commentary': 'Sharp timing that lets your point of view land.',
  'Podcast': 'Long conversations, made easy to stay with.',
  'House Tours': 'Rooms that flow, so viewers feel they walked through.',
  'Short-form': 'Quick hooks, clean captions and no wasted seconds.',
}
