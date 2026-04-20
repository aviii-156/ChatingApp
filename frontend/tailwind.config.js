/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
      extend: {
          "colors": {
              "outline-variant": "#c2c6d6",
              "tertiary-fixed": "#ffddb8",
              "surface-container-lowest": "#ffffff",
              "background": "#fff8f5",
              "primary": "#0051d5",
              "primary-fixed-dim": "#b4c5ff",
              "secondary-container": "#93c5fd",
              "on-error": "#ffffff",
              "tertiary": "#825100",
              "on-primary": "#ffffff",
              "on-tertiary-container": "#fffbff",
              "tertiary-fixed-dim": "#ffb95f",
              "surface-container": "#f6ece6",
              "secondary-fixed-dim": "#9ccaff",
              "inverse-on-surface": "#f9efe8",
              "surface-container-high": "#f0e6e0",
              "surface-tint": "#0053db",
              "on-primary-container": "#fefcff",
              "on-secondary-fixed-variant": "#03497a",
              "primary-container": "#316bf3",
              "on-error-container": "#93000a",
              "tertiary-container": "#a36700",
              "on-primary-fixed-variant": "#003ea8",
              "surface-container-low": "#fcf2eb",
              "inverse-surface": "#342f2b",
              "surface-container-highest": "#eae1da",
              "on-secondary-fixed": "#001d35",
              "on-secondary-container": "#145283",
              "on-primary-fixed": "#00174b",
              "surface-bright": "#fff8f5",
              "surface-variant": "#eae1da",
              "on-surface": "#1f1b17",
              "on-tertiary-fixed-variant": "#653e00",
              "outline": "#727785",
              "on-secondary": "#ffffff",
              "secondary-fixed": "#d0e4ff",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed": "#2a1700",
              "inverse-primary": "#b4c5ff",
              "surface": "#fff8f5",
              "error-container": "#ffdad6",
              "surface-dim": "#e2d8d2",
              "primary-fixed": "#dbe1ff",
              "error": "#ba1a1a",
              "on-surface-variant": "#424754",
              "on-background": "#1f1b17",
              "secondary": "#2b6193"
          },
          "borderRadius": {
              "DEFAULT": "1rem",
              "lg": "2rem",
              "xl": "3rem",
              "full": "9999px"
          },
          "fontFamily": {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Be Vietnam Pro"],
              "label": ["Be Vietnam Pro"]
          }
      },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}

