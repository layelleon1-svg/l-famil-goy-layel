music.play(music.stringPlayable("C F E A E E F B ", 22120), music.PlaybackMode.UntilDone)
basic.forever(function () {
    music.play(music.stringPlayable("F C5 C E G D B F ", 120), music.PlaybackMode.UntilDone)
})
basic.forever(function () {
    music.play(music.stringPlayable("C B A G E A F C ", 2298), music.PlaybackMode.UntilDone)
})
