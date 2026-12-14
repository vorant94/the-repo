import cloudflare from "@astrojs/cloudflare";
import { satteri, satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";
import { toString as mdastToString } from "mdast-util-to-string";
import getReadingTime from "reading-time";
import { defineHastPlugin, defineMdastPlugin } from "satteri";
import {
  defaultLang,
  languages,
  languageToLocale,
} from "./src/globals/i18n.ts";

const legacyI18nRedirects = {
  "/": `/${defaultLang}`,
  "/about/": `/${defaultLang}/about`,
  "/rss.xml": `/${defaultLang}/rss.xml`,
  "/posts/": `/${defaultLang}/posts`,
  "/posts/aws-amplify-functions-on-steroids/": `/${defaultLang}/posts/aws-amplify-functions-on-steroids`,
  "/posts/divide-and-conquer-right-concerns-to-separate/": `/${defaultLang}/posts/divide-and-conquer-right-concerns-to-separate`,
  "/posts/typescript-monorepos-are-a-mess/": `/${defaultLang}/posts/typescript-monorepos-are-a-mess`,
  "/posts/pitfalls-of-aws-amplify-serverless-containers/": `/${defaultLang}/posts/pitfalls-of-aws-amplify-serverless-containers`,
  "/posts/dart-through-the-eyes-of-a-js-ts-dev/": `/${defaultLang}/posts/dart-through-the-eyes-of-a-js-ts-dev`,
  "/posts/branding-an-angular-app-with-docker-volumes-and-css3-variables/": `/${defaultLang}/posts/branding-an-angular-app-with-docker-volumes-and-css3-variables`,
  "/posts/usecallback-react-isnt-as-simple-as-people-consider-it/": `/${defaultLang}/posts/usecallback-react-isnt-as-simple-as-people-consider-it`,
  "/posts/war-in-israel/": `/${defaultLang}/posts/war-in-israel`,
  "/posts/why-brave-new-world-is-actually-a-utopia/": `/${defaultLang}/posts/why-brave-new-world-is-actually-a-utopia`,
  "/tags/react/": `/${defaultLang}/tags/react`,
  "/tags/books/": `/${defaultLang}/tags/books`,
  "/tags/lambda/": `/${defaultLang}/tags/lambda`,
  "/tags/angular/": `/${defaultLang}/tags/angular`,
  "/tags/dart/": `/${defaultLang}/tags/dart`,
  "/tags/design-patterns/": `/${defaultLang}/tags/design-patterns`,
  "/tags/separation-of-concerns/": `/${defaultLang}/tags/separation-of-concerns`,
  "/tags/programming/": `/${defaultLang}/tags/programming`,
  "/tags/amplify/": `/${defaultLang}/tags/amplify`,
  "/tags/serverless/": `/${defaultLang}/tags/serverless`,
  "/tags/docker/": `/${defaultLang}/tags/docker`,
  "/tags/typescript/": `/${defaultLang}/tags/typescript`,
  "/tags/node/": `/${defaultLang}/tags/node`,
  "/tags/infra/": `/${defaultLang}/tags/infra`,
  "/tags/psychology/": `/${defaultLang}/tags/psychology`,
  "/tags/war/": `/${defaultLang}/tags/war`,
  "/tags/self-reflection/": `/${defaultLang}/tags/self-reflection`,
};

export default defineConfig({
  adapter: cloudflare(),
  site: "https://vorant94.dev",
  trailingSlash: "never",
  prefetch: true,
  env: {
    // everything on the server is a secret even stuff that can be public,
    // motivation here is to avoid bundling env vars so they can be changed without redeployment.
    // additionally since astro middleware is ran at buildtime it evaluates secrets as well there
    // in order to avoid keeping env vars in the GitHub Actions everything should have a default dummy value at least.
    schema: {
      // biome-ignore lint/style/useNamingConvention: env variables have different convention
      GITHUB_CLIENT_ID: envField.string({
        context: "server",
        access: "secret",
        default: "DUMMY_GITHUB_CLIENT_ID",
      }),
      // biome-ignore lint/style/useNamingConvention: env variables have different convention
      GITHUB_CLIENT_SECRET: envField.string({
        context: "server",
        access: "secret",
        default: "DUMMY_GITHUB_CLIENT_SECRET",
      }),
    },
  },
  i18n: {
    locales: [...languages],
    defaultLocale: defaultLang,
    routing: {
      prefixDefaultLocale: true,
    },
  },
  redirects: { ...legacyI18nRedirects },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: defaultLang,
        locales: languageToLocale,
      },
      serialize(item) {
        const maybeI18nRedirect = new URL(item.url).pathname.replace(
          `/${defaultLang}/`,
          "/",
        );
        if (maybeI18nRedirect in legacyI18nRedirects) {
          item.links ??= [];
          item.links.push({
            url: new URL(maybeI18nRedirect, "https://vorant94.dev").toString(),
            lang: defaultLang,
          });
        }

        return item;
      },
    }),
    react(),
  ],
  vite: {
    optimizeDeps: {
      include: ["astro/actions/runtime/entrypoints/route.js"],
      exclude: ["drizzle-orm", "drizzle-zod"],
    },
    css: {
      postcss: {
        plugins: [autoprefixer, cssnano],
      },
    },
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: satteri({
      mdastPlugins: [
        defineMdastPlugin({
          name: "reading-time",
          after(root, context) {
            const astro = context.data.astro;
            if (!astro) {
              return;
            }

            const text = mdastToString(root);
            astro.frontmatter.minutesRead = getReadingTime(text).text;
          },
        }),
      ],
      hastPlugins: [
        satteriHeadingIdsPlugin,
        defineHastPlugin({
          name: "heading-links",
          element: {
            filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
            visit(node, context) {
              const id = node.properties.id;
              if (typeof id !== "string") {
                return;
              }

              const text = node.children.find((child) => child.type === "text");
              const classes = node.properties.className;
              const classNames = Array.isArray(classes)
                ? classes
                : classes
                  ? [classes]
                  : [];
              context.setProperty(node, "className", [...classNames, "group"]);
              context.appendChild(node, {
                type: "element",
                tagName: "a",
                properties: {
                  className: ["no-underline"],
                  ariaLabel: text?.value,
                  href: `#${id}`,
                },
                children: [
                  {
                    type: "element",
                    tagName: "span",
                    properties: {
                      className: [
                        "ml-2",
                        "invisible",
                        "text-sm",
                        "group-hover:visible",
                      ],
                    },
                    children: [{ type: "text", value: "🔗" }],
                  },
                ],
              });
            },
          },
        }),
        defineHastPlugin({
          name: "external-links",
          element: {
            filter: ["a"],
            visit(node, context) {
              const href = node.properties.href;
              if (typeof href !== "string") {
                return;
              }

              const protocol = href.slice(0, href.indexOf(":"));
              if (
                !href.startsWith("//") &&
                protocol !== "http" &&
                protocol !== "https"
              ) {
                return;
              }

              context.setProperty(node, "rel", ["nofollow"]);
              context.setProperty(node, "target", "_blank");
            },
          },
        }),
      ],
    }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
