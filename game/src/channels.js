// channels.js — the six broadcasts, their painters and difficulty curve.
import { paintTestCard, TESTCARD_DIFFS } from './paint-testcard.js';
import { paintWeather, WEATHER_DIFFS } from './paint-weather.js';
import { paintGameShow, GAMESHOW_DIFFS } from './paint-gameshow.js';
import { paintMoon, MOON_DIFFS } from './paint-moon.js';
import { paintCooking, COOKING_DIFFS } from './paint-cooking.js';
import { paintNews, NEWS_DIFFS } from './paint-news.js';

export const CHANNELS = [
  { ch: '03', name: 'TEST CARD', tag: 'Please stand by. Something is lying.', time: 240, accent: '#f4d35e', paint: paintTestCard, diffs: TESTCARD_DIFFS },
  { ch: '07', name: 'WEATHER WALL', tag: 'Sunny, said the map. The tape disagrees.', time: 230, accent: '#3a86ff', paint: paintWeather, diffs: WEATHER_DIFFS },
  { ch: '11', name: 'GAME SHOW', tag: 'Win big — if the wheel is honest.', time: 220, accent: '#ff006e', paint: paintGameShow, diffs: GAMESHOW_DIFFS },
  { ch: '19', name: 'MOON LANDING', tag: 'Live from the surface. Allegedly.', time: 210, accent: '#bfe9ff', paint: paintMoon, diffs: MOON_DIFFS },
  { ch: '23', name: 'COOKING LIVE', tag: 'One ingredient is not what it seems.', time: 200, accent: '#f77f00', paint: paintCooking, diffs: COOKING_DIFFS },
  { ch: '31', name: 'NEWS AT NINE', tag: 'Breaking: the ticker cannot be trusted.', time: 190, accent: '#e63946', paint: paintNews, diffs: NEWS_DIFFS },
];

export const TOTAL_DIFFS = CHANNELS.reduce((n, ch) => n + ch.diffs.length, 0);
