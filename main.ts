// make.fun - Lock the Character, Lock the Look
// Entry: one reusable AI video formula (1-1000 chars) that keeps an
// animated character recognizable in every shot, with one steady voice.
import fs from 'node:fs';
import path from 'node:path';

const formula = [
  'LOCK THE CHARACTER',
  '1 SHEET front/side/back/full+4 expressions; approve ONE face close-up=anchor. Anchors verbatim/shot: face(shape/eyes/lips,"no mole"),hair,outfit,palette,proportions. Face/body apart.',
  '2 GATE first frame from anchor+sheet; approve,animate THAT frame(img2vid,same seed,ref/LoRA). Never text2vid for identity.',
  '3 TEMPLATE Format[s,ratio,size,1 move] Master[style verbatim] Character[anchors] Action[1 action,beats] Light[dir+temp] Avoid face/outfit change,extra fingers,text. Identity:exact features+costume/frame. Tempo[BPM].',
  '4 CONTINUITY wardrobe/props/bg named identically; endN=startN+1 or .5s fade.',
  '5 VOICE one clone/TTS profile(age/timbre/pace) all lines; dialogue first,shots timed to audio,lip-sync,mouth still if silent; ambience-24dB,music ducked,SFX on beats.',
  '6 QC frame-by-frame: drift,hands/feet,outfit,splice±3f,frame1=cover. Fail:redo shot,1 variable only.',
  '7 FINISH upscale post-QC,24/30fps,deflicker,H.264,-14LUFS. FIX drift:anchor↑motion↓ morph:shorter hands:wider.',
].join('\n');

// The competition gate: UTF-8 text, 1-1000 characters, not only whitespace.
if (!formula.trim() || formula.length < 1 || formula.length > 1000) {
  throw new Error(`Formula must be 1-1000 characters, got ${formula.length}`);
}
const dir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), formula, 'utf8');
const written = fs.readFileSync(path.join(dir, 'entry.txt'), 'utf8');
if (written !== formula) {
  throw new Error(`Wrote ${written.length} chars, expected ${formula.length}`);
}
console.log(`Wrote character-lock formula (${formula.length} chars) to ${path.join(dir, 'entry.txt')}`);
