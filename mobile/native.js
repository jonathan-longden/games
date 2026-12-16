/* Android's back button: step back through the game, and only leave from the
   front screen. Progress saves itself on every move. */
(function () {
  const App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (!App) return;
  App.addListener('backButton', function () {
    if (S.screen === 'home') return App.exitApp();
    const solved = S.prog[S.caseId] && S.prog[S.caseId].result;
    if (S.screen === 'doc' || (S.screen === 'accuse' && !solved)) {
      return go('case', { tab: S.screen === 'doc' ? S.docFrom : S.tab, doc: null });
    }
    if (S.screen === 'case' && S.tab !== 'leads') return go('case', { tab: 'leads' });
    go('home', { pending: null, ask: null });
  });
})();
