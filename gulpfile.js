const gulp = require('gulp');
const nunjucksRender = require('gulp-nunjucks-render');
const data = require('gulp-data');
const rename = require('gulp-rename');
const path = require('path');

async function clean() {
  const { deleteAsync } = await import('del');
  return deleteAsync(['dist/**', '!dist']);
}

function templates() {
  return gulp.src('src/templates/pages/*.njk')
    .pipe(data(file => {
      const pageName = path.basename(file.path, '.njk');
      return { pageName };
    }))
    .pipe(nunjucksRender({ path: ['src/templates/'] }))
    .pipe(rename({ extname: '.html' }))
    .pipe(gulp.dest('dist'));
}

function assets() {
  return gulp.src('src/assets/**/*')
    .pipe(gulp.dest('dist/assets'));
}

function watchFiles() {
  gulp.watch('src/templates/**/*.njk', templates);
  gulp.watch('src/assets/**/*', assets);
}

const build = gulp.series(clean, gulp.parallel(templates, assets));

exports.clean = clean;
exports.templates = templates;
exports.assets = assets;
exports.watch = watchFiles;
exports.build = build;
exports.default = build;
