export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/_redirects");
  // Generated example pages: copy verbatim, never template-process.
  // Hand-written `.md` pages under `examples/` are templated normally,
  // so exclude them from the passthrough copy.
  eleventyConfig.addPassthroughCopy("src/examples", {
    filter: (filePath) => !filePath.endsWith(".md"),
  });
  eleventyConfig.ignores.add("src/examples/**/*.html");
  eleventyConfig.addPassthroughCopy({ "src/images/favicon.ico": "favicon.ico" });

  eleventyConfig.addFilter("currentYear", () => new Date().getFullYear());

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
