const tailwindBasicConfig= {
    extend: {
      colors: {
        button: {
          primary: "var(--button-primary)",
          secondary: "var(--button-secondary)",
          "button-hover": "var(--button-hover)",
          rounded: {
            sm: "var(--button-rounded-sm)",
            md: "var(--button-rounded-md)",
            lg: "var(--button-rounded-lg)",
          },
        },
        primary: {
          DEFAULT: "var(--primary)",
          100: "var(--primary-100)",
          200: "var(--primary-200)",
          300: "var(--primary-300)",
          400: "var(--primary-400)",
        },
        gray: {
          100: "var(--gray-100)",
          200: "var(--gray-200)",
          300: "var(--gray-300)",
          400: "var(--gray-400)",
          500: "var(--gray-500)",
          600: "var(--gray-600)",
          700: "var(--gray-600)",
        },
        graph: {
          100: "var(--graph-100)",
          200: "var(--graph-200)",
          300: "var(--graph-300)",
          400: "var(--graph-400)",
          500: "var(--graph-500)",
          600: "var(--graph-600)",
          700: "var(--graph-700)",
          800: "var(--graph-800)",
          900: "var(--graph-900)",
        },
        success: {
          DEFAULT: "var(--success-200)",
          100: "var(--success-100)",
          200: "var(--success-200)",
        },
        danger: {
          100: "var(--danger-100)",
          200: "var(--danger-200)",
        },
        warning: {
          100: "var(--warning-100)",
          200: "var(--warning-200)",
        },
        info: {
          100: "var(--info-100)",
          200: "var(--info-200)",
        },
        black: "var(--black)",
        white: "var(--white)",
      },
      fontSize: {
        sm: "var(--text-sm)",
        md: "var(--text-md)",
        lg: "var(--text-lg)",
        xl: "var(--text-xl)",
      },

      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)", //12px
        lg: "calc(var(--radius) + 2px)", //10px
        md: "var(--radius)", //8px
        sm: "calc(var(--radius) - 2px)", //6px
        xs: "calc(var(--radius) - 4px)", //4px
      },
      // screens: {
      //   sm: "var(--breakpoint-small)",
      //   md: "var(--breakpoint-medium)",
      //   lg: "var(--breakpoint-large)",
      //   xl: "var(--breakpoint-x-large)",
      //   "2xl": "var(--breakpoint-xx-large)",
      // },
    },
  }

  export {tailwindBasicConfig}