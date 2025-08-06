import { createFFmpeg, fetchFile } from 'https://unpkg.com/@ffmpeg/ffmpeg@0.12.5/dist/ffmpeg.min.js';

const ffmpeg = createFFmpeg({ log: true });
const convertButton = document.getElementById('convertButton');
const audioInput = document.getElementById('audioInput');
const bitrateSelect = document.getElementById('bitrate');

convertButton.addEventListener('click', async () => {
  const file = audioInput.files[0];
  const bitrate = bitrateSelect.value;

  if (!file || !bitrate) {
    alert('Por favor, selecione um arquivo de áudio e a taxa de bits.');
    return;
  }

  if (!ffmpeg.isLoaded()) {
    await ffmpeg.load();
  }

  ffmpeg.FS('writeFile', file.name, await fetchFile(file));
  await ffmpeg.run('-i', file.name, '-b:a', bitrate, 'output.mp3');
  const data = ffmpeg.FS('readFile', 'output.mp3');

  const url = URL.createObjectURL(new Blob([data.buffer], { type: 'audio/mpeg' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'audio_convertido.mp3';
  a.click();

  ffmpeg.FS('unlink', file.name);
  ffmpeg.FS('unlink', 'output.mp3');
});
