// Applies the saved (or system) theme before first paint so static pages do not
// flash. Loaded as a synchronous <script src> in the head under a strict CSP.
;(function () {
  var themeMeta = document.getElementById('theme-color')
  var favicon = document.getElementById('favicon')

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#071a2b' : '#ffffff')
    }
    if (favicon) {
      favicon.setAttribute('href', theme === 'dark' ? '/favicon-white.svg' : '/favicon.svg')
    }
  }

  try {
    var stored = localStorage.getItem('crestbridge-theme')
    var theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
    applyTheme(theme)
  } catch (error) {
    applyTheme('light')
  }
})()
