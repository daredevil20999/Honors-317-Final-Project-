// MUSIC SETTINGS
// Each section of the game points to an MP3 in the "music" folder.
// To change a track, swap the file name. Leave a section as "" for silence.
// File names must match exactly (capital letters count).
const THEME = "music/theme.mp3";
window.MUSIC = {
  title:     THEME,                 // title screen and character select
  home:      THEME,                 // Act 1, life at home
  leaving:   THEME,                 // leaving, the journey, time skips
  tension:   THEME,                 // scam scenes between decisions
  hopeful:   THEME,                 // things going right
  reveal:    THEME,                 // "What really happens" cards
  death:     THEME,                 // bad endings
  continued: THEME,                 // "to be continued" screen (not used now)
  decision:  "music/tense.mp3",     // every scene where the player has to choose
  triumph:   "music/triumph.mp3"    // successful endings (right now: Gianni's "Home port")
};
// To give another ending the triumphant music, open story.js, find that ending,
// and change its music to "triumph".
