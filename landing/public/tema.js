// Runs before the first paint: applies the theme chosen with the toggle, so the page never flashes the other theme.
// Must match STORAGE_KEY and the theme-color handling in src/composables/useTheme.ts.
;(function () {
  try {
    var theme = localStorage.getItem('cuenca-tema')
    if (theme !== 'light' && theme !== 'dark') return
    document.documentElement.dataset.theme = theme
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.media = meta.dataset.tema === theme ? 'all' : 'not all'
    })
  } catch (e) {}
})()
