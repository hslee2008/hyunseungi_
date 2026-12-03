export default defineAppConfig({
  global: {
    picture: {
      dark: "https://avatars.githubusercontent.com/u/78584173?s=400&u=3e17d55345d57102e88f3e0159b2fe21615dd151&v=4",
      light:
        "https://avatars.githubusercontent.com/u/78584173?s=400&u=3e17d55345d57102e88f3e0159b2fe21615dd151&v=4",
      alt: "프로필 사진",
    },

    meetingLink: "https://cal.com/",
    email: "ui-pro@nuxt.com",
    available: true,
  },
  ui: {
    colors: {
      primary: "blue",
      neutral: "neutral",
    },
    pageHero: {
      slots: {
        container: "py-18 sm:py-24 lg:py-32",
        title: "mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl",
        description:
          "mt-2 text-base mx-auto max-w-2xl text-pretty sm:text-base text-muted",
      },
    },
  },
  footer: {
    credits: `이현승 • © ${new Date().getFullYear()}`,
    colorMode: false,
    links: [
      {
        icon: "i-simple-icons-instagram",
        to: "https://instagram.com/hyunseungi_",
        target: "_blank",
        "aria-label": "인스타그램",
      },
      {
        icon: "i-simple-icons-github",
        to: "https://github.com/hslee2008",
        target: "_blank",
        "aria-label": "깃허브",
      },
    ],
  },
});
