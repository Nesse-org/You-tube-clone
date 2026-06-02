import { NextResponse } from 'next/server';

const openVideos = [
  { id: "1", title: "I Spent 50 Hours Buried Alive", channel: "MrBeast", views: "245M views", time: "2 years ago", duration: "09:56", videoId: "aqz-KE-bpKQ" },
  { id: "2", title: "World's Most Dangerous Escape Room", channel: "MrBeast", views: "189M views", time: "1 year ago", duration: "14:48", videoId: "eRsGyueVLvQ" },
  { id: "3", title: "I Built a House in 24 Hours", channel: "MrBeast", views: "122M views", time: "8 months ago", duration: "12:10", videoId: "R6MlUcmOul8" },
  { id: "4", title: "Surviving 24 Hours Straight In The Bermuda Triangle", channel: "MrBeast", views: "98M views", time: "1 year ago", duration: "12:10", videoId: "Y-rmzh0PI3c" },
  { id: "5", title: "I Ate The World's Largest Slice of Pizza", channel: "MrBeast", views: "72M views", time: "6 months ago", duration: "10:54", videoId: "TLkA0RELQ1g" },
  { id: "6", title: "JavaScript in 100 Seconds", channel: "Fireship", views: "5M views", time: "1 year ago", duration: "01:40", videoId: "lHhRsgVAd2E" },
  { id: "7", title: "How Does the Internet Work?", channel: "Kurzgesagt", views: "31M views", time: "2 years ago", duration: "08:22", videoId: "TNQsmPf24go" },
  { id: "8", title: "iPhone 16 Pro - Full Review", channel: "MKBHD", views: "7M views", time: "8 months ago", duration: "05:30", videoId: "WhWc3b3KhnY" },
  { id: "9", title: "Tesla Cybertruck - 1 Year Later", channel: "MKBHD", views: "9.2M views", time: "6 months ago", duration: "18:22", videoId: "DHjqpvDnNGE" },
  { id: "10", title: "The Best Smartphone of 2024", channel: "MKBHD", views: "12.8M views", time: "4 months ago", duration: "22:10", videoId: "Tn6-PIqc4UM" },
  { id: "11", title: "I Learned to Cook in 30 Days", channel: "Joshua Weissman", views: "8.9M views", time: "1 year ago", duration: "18:40", videoId: "OEV8gMkCHXQ" },
  { id: "12", title: "Making the Perfect Burger at Home", channel: "Joshua Weissman", views: "14.1M views", time: "2 years ago", duration: "12:30", videoId: "x7X9w_GIm1s" },
  { id: "13", title: "What Happens to Your Body After You Die?", channel: "Kurzgesagt", views: "19M views", time: "3 years ago", duration: "08:30", videoId: "daFbNH5d7b4" },
  { id: "14", title: "How Nuclear Energy Works", channel: "Kurzgesagt", views: "25M views", time: "4 years ago", duration: "09:15", videoId: "rcOFV4y5z8c" },
  { id: "15", title: "Ronaldo vs Messi - Who is Greater?", channel: "GOAL", views: "44.3M views", time: "1 year ago", duration: "15:45", videoId: "whPV5RN4xjE" },
  { id: "16", title: "React in 100 Seconds", channel: "Fireship", views: "3.5M views", time: "1 year ago", duration: "01:40", videoId: "Sklc_fQBmcs" },
  { id: "17", title: "I Trained Like Floyd Mayweather for 30 Days", channel: "Yes Theory", views: "12.1M views", time: "2 years ago", duration: "21:40", videoId: "zQnBQ4tB3ZA" },
  { id: "18", title: "We Said Yes to Everything for 24 Hours", channel: "Yes Theory", views: "8M views", time: "1 year ago", duration: "18:30", videoId: "mJeNghZXtMo" },
  { id: "19", title: "GTA 6 - Everything We Know", channel: "GameSpot", views: "19.7M views", time: "5 months ago", duration: "14:10", videoId: "WhWc3b3KhnY" },
  { id: "20", title: "PS5 Pro vs Xbox Series X - Full Comparison", channel: "IGN", views: "6.8M views", time: "3 months ago", duration: "12:40", videoId: "Gjnup-PuquQ" },
  { id: "21", title: "Top 10 Places to Visit Before You Die", channel: "Mark Wiens", views: "4.3M views", time: "1 year ago", duration: "16:20", videoId: "PziYflu8cB8" },
  { id: "22", title: "I Lived in Japan for 30 Days", channel: "Mark Wiens", views: "7.2M views", time: "8 months ago", duration: "22:50", videoId: "wbR-5mHI6bo" },
  { id: "23", title: "Python Full Course for Beginners", channel: "freeCodeCamp", views: "34.4M views", time: "2 years ago", duration: "04:26:52", videoId: "hwP7WQkmECE" },
  { id: "24", title: "How to Make $1000/Day with AI", channel: "Ali Abdaal", views: "3.9M views", time: "4 months ago", duration: "18:20", videoId: "NtfbWkxJTHw" },
  { id: "25", title: "I Read 100 Books - Here is What I Learned", channel: "Ali Abdaal", views: "5.7M views", time: "6 months ago", duration: "14:05", videoId: "JhHMJCUmq28" }
];

const openShorts = [
  { id: "s1", title: "Ocean Waves Drone Shot 4K", likes: "12M", videoId: "W0LHTWG-UmQ" },
  { id: "s2", title: "Mountain Sunset Timelapse", likes: "8M", videoId: "9o_Yzp84wdI" },
  { id: "s3", title: "Avalanche in Slow Motion", likes: "15M", videoId: "TZyFALPbNEk" },
  { id: "s4", title: "Tropical Forest Drone Flyover", likes: "9M", videoId: "7C4p_HaILm8" },
  { id: "s5", title: "Northern Lights in Norway", likes: "21M", videoId: "86ZWsl3B_3g" }
];

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  if (type === 'shorts') {
    return NextResponse.json(openShorts);
  }
  return NextResponse.json(openVideos);
}
