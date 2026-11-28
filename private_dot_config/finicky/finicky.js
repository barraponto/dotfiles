export default {
  defaultBrowser: () => {
    if (finicky.isAppRunning("org.mozilla.firefox")) {
      return "Firefox";
    }
    if (finicky.isAppRunning("com.google.Chrome")) {
      return "Google Chrome";
    }
    return "Firefox";
  },
  handlers: [
    {
      match: ["*.youtube.com/*"],
      browser: "YouTube",
    },
  ],
};
