# IDM241 Microinteractions

William Kalb's coursework for IDM241 Microinteractions. Over the term, one object with multiple microinteractions was designed, described, and built in three stages: alpha, beta, and final.

## The microinteraction object

The Pinterest pin card. Each stage adds to the same object:

- **Alpha:** hovering on and off a pin shows and hides its overlay (gradient, board selector, Save, and Share buttons).
- **Beta:** clicking "Save" saves and unsaves the pin, with a "Saved!" pop and a burst of lines.
- **Final:** the board selector, Share, and "..." buttons open and close menus that spring out of the button, "Visit site" opens the pin's website, and clicking the card opens the pin on Pinterest.

## Assignments

| Assignment        | Page                                                         | Folder         |
| ----------------- | ------------------------------------------------------------ | -------------- |
| Alpha Description | [alpha/](https://idm241-wjk44.vercel.app/alpha/)             | `alpha/`       |
| Alpha Build       | [alpha/build/](https://idm241-wjk44.vercel.app/alpha/build/) | `alpha/build/` |
| Beta Description  | [beta/](https://idm241-wjk44.vercel.app/beta/)               | `beta/`        |
| Beta Build        | [beta/build/](https://idm241-wjk44.vercel.app/beta/build/)   | `beta/build/`  |
| Final Description | [final/](https://idm241-wjk44.vercel.app/final/)             | `final/`       |
| Final Build       | [final/build/](https://idm241-wjk44.vercel.app/final/build/) | `final/build/` |

Each description page covers the object's Triggers, Rules, Feedback, and Loops and Modes, with a recording and still images. Each build page has the working, coded object at the top and the same breakdown underneath.

## How it's built

- Plain HTML, CSS, and JavaScript, with no frameworks or build step
- The Inter font, stored locally in each stage's `fonts/` folder
- Each stage has its own `index.html` and `css/styles.css`; each build adds its own `css/pin.css` (and `js/pin.js` from the beta on)
- Hosted on Vercel from the repo root; `vercel.json` adds trailing slashes so each folder's relative paths load correctly

## AI use

I used Claude (Anthropic's AI assistant) during this project. Each AI-assisted HTML, CSS, and JS file starts with a comment describing what Claude did and what I did.

## Credits

The pin images are from Pinterest and belong to their creators. Each pin on the Final Build links to its Pinterest page and source site. This project is a class exercise and isn't affiliated with Pinterest.
