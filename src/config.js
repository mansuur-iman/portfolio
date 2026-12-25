// EDIT THIS FILE. Links left as '' look normal but do nothing.
export const config = {
  whatsapp: "+254746529997",
  email: "mansuriman18@gmail.com",
  photo: "images/me.jpg",
  profile: "images/social.jpeg",
  github: "mansuur-iman",
  handle: "mansuriman",
  posts: {
    // Add a url once the post exists, and change the text to match it.
    x: {
      url: "https://x.com/mansuur_iman",
      handle: "mansuur_iman",
      date: "Dec 24",
      text: `Any thoughts on OpenAI Skydive? I think it's the future of interfaces. I expected it to take years, but it's happening now. No more navigating: just say it and it gets done. What would you use it for?`,
      replies: "",
      reposts: "",
      likes: "",
      views: "",
    },
    tiktok: {
      url: "https://www.tiktok.com/@mansuriman.dev?_r=1&_t=ZS-9CWc22opdi9",
      video: "https://vt.tiktok.com/ZSterxfLj/",
      handle: "mansuriman.dev",
      title: "Short build videos",
      likes: "",
      comments: "",
      saves: "",
      shares: "",
    },
    youtube: {
      url: "",
      video: "",
      title: "Longer project walkthroughs",
      text: "How the things I build work, step by step.",
    },
  },
};

// Spread onto a link. While the address is empty the link looks normal but goes nowhere.
export const ext = (url) =>
  url ? { href: url, target: "_blank", rel: "noopener noreferrer" } : {};

export const waLink = () =>
  ext(
    config.whatsapp &&
      `https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Hi Mansur, I’d like to discuss a project.")}`,
  );
