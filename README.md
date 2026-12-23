# santa vs cops

One prompt, given to January's Claude and to today's: "santa getting chased by the cops".

January's made two potatoes on a roof. Today's made a chase with a twist, and Santa gets out of it by bribing a kid with a cookie.

**[Watch both](https://isaiahbjork.github.io/santa-vs-cops/)**, with the sound on. Or see [the post on X](https://x.com/isaiah_bjork/status/2135575098283442346).

![Left: a potato shaped Santa on a dark roof. Right: Santa in a sleigh with police cars behind him](og.jpg)

Every frame is drawn by code and so is every sound. There are no video, picture, 3D model or audio files behind either film.

## The test

- Both got the same prompt, word for word. The full text is in [`prompt.txt`](prompt.txt). It sets the length and format, and it asks for a real story with a twist.
- Both had the same tools and the same effort setting, and worked alone.
- One try each. The two `film.html` files are exactly what came back.

| | Model | Time | Lines of code |
| --- | --- | --- | --- |
| [`january/film.html`](january/film.html) | Claude Opus 4.5 | about 10 minutes | 840 |
| [`today/film.html`](today/film.html) | Claude Opus 5.6 | about 41 minutes | 1,027 |

## Run it

You need [Node](https://nodejs.org).

```bash
npm start
```

Then open http://localhost:4174. The page plays recordings, because today's film is too heavy to draw at full speed on most computers. Click **draw it live** and drag the slider to have your own graphics card draw any moment from the code.

To make the video files yourself, you also need Chrome and ffmpeg:

```bash
npm install
npm run render today
```

## Credits

Both films use [three.js](https://threejs.org), which is included with its license.

The code is MIT, so use it however you like.
