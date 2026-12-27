Hooks.once('ready', () => {
  setTimeout(() => {
    game.modules.get('kars-3d-support')?.api?.registerAssets?.('kars-revenge-of-runelords', {
      'lady-ashley': 'Players/LadyAshley.glb',
      'lady-ashley-idle': 'Players/LadyAshley.glb',
      'sorshen': 'Unique/Sorshen.glb',
      'sorshen-idle': 'Unique/Sorshen.glb',
      'ser-andren': 'Players/SerAndren.glb',
      'ser-andren-idle': 'Players/SerAndren.glb',
      'ser-andren-helmed': 'Players/SerAndrenHelmed.glb',
      'ser-andren-helmed-idle': 'Players/SerAndrenHelmed.glb'
    })
  }, 0)
})
