# MZ Fitness: start here

## Open the website
1. Unzip the folder. Do not open the files from inside the zip.
2. Double-click `index.html`. The website opens in your browser.
3. To change the code, open VS Code, choose File > Open Folder, and pick this folder.
4. After a change, press Ctrl + S, then refresh the browser.

## Files you can edit
| File | Job |
|---|---|
| `index.html` | Home page |
| `about.html` | About Us page |
| `services.html` | Services, trainers and BMI calculator |
| `plans.html` | Membership plans |
| `contact.html` | Contact / Join Us form |
| `style.css` | Our colors and a few extras |
| `fonts` folder | The Barlow font files. Do not edit. |
| `script.js` | Quotes, BMI and form checks |

Do not edit `bootstrap.min.css`, `bootstrap.bundle.min.js` or `jquery.min.js`. They are ready-made libraries.

## Bootstrap words used in this project
Bootstrap is ready-made CSS. You add a class name and the style appears.

| Class | Meaning |
|---|---|
| `container` | Keeps content in the center with space on the sides |
| `row` | Puts boxes side by side |
| `col-md-4` | The box takes 4 of 12 parts, so 3 boxes fit in a row |
| `col-md-6 col-lg-3` | 2 boxes in a row on tablets, 4 on computers |
| `g-4` | Gap between boxes |
| `p-4`, `py-5` | Space inside: all sides, or top and bottom |
| `mb-3`, `mt-3` | Space outside: bottom, or top |
| `btn` | A button (`btn-rose` and `btn-plum` are our own colors) |
| `w-100` | Full width |
| `sticky-top` | Stays at the top when you scroll |
| `order-md-2` | Moves the photo to the right side on bigger screens |
| `img-fluid` | The picture shrinks to fit the screen |
| `form-control`, `form-select` | A nice text box, a nice dropdown |
| `accordion` | Questions that open and close |
| `alert` | A message box |
| `d-none` | Hidden |

The number is the size: `p-1` is small and `p-5` is big.

## Read the code in this order
1. `about.html` (the easiest page)
2. `style.css`
3. `plans.html`, then `index.html`
4. `script.js`, parts 1 to 3
5. `contact.html` with `script.js` part 4

## Try these small changes
1. **Change a color:** in `style.css` part 1, change `--rose`.
2. **Change a price:** in `plans.html`, find `Rs. 3,000`.
3. **Change the space:** in `about.html`, change a `g-lg-5` to `g-lg-2`.
4. **Add a quote:** in `script.js` part 2, add a new line inside `quotes`. Put a comma after the line before it.
5. **Add an FAQ:** in `index.html`, copy one `accordion-item`. Change `answer4` to `answer5` in both places.
6. **Use a real photo:** see the next part.

## Change a photo
The photos load from unsplash.com, so **you need internet to see them**.

To use your own photo:
1. Make a folder called `images` inside this folder and put your photo in it, like `images/yoga.jpg`.
2. In the HTML, change the `src="https://..."` to `src="images/yoga.jpg"`.
3. For the big photo at the top of a page, change the address inside `--photo: url('...')`.
4. Change the `alt` text so it describes the new photo.

If a photo does not show, check the spelling and the ending (`.jpg`, `.jpeg` or `.png`).

## Good to know
- The menu and footer are repeated in all five HTML files. If you change the menu, change it in all five.
- The form checks what you type and shows a message, but it does not send or save anything. That needs a back end.
- Trainers, prices, opening hours and contact details are samples.
- The trainers in the photos are stock photo models. The names are made up.

## Photo sources (free Unsplash photos)
- Home page top: https://unsplash.com/photos/rD0poLlu57M
- About page top: https://unsplash.com/photos/Ksl3D9tlfWs
- Treadmills by the window: https://unsplash.com/photos/kCbCaLaiLLo
- Strength training: https://unsplash.com/photos/GCjC3UojAqc
- Cardio: https://unsplash.com/photos/lvMR5ebekPM
- Personal training: https://unsplash.com/photos/NC7ynqvd48A
- Yoga: https://unsplash.com/photos/t1NEMSm1rgI
- Ayesha: https://unsplash.com/photos/ikcTYuutBCI
- Bilal: https://unsplash.com/photos/wMcDTlmiim0
- Hina: https://unsplash.com/photos/gC3IVdTF2s0
- Omar: https://unsplash.com/photos/9y4MaTz2Js0
- Dumbbell rack: https://unsplash.com/photos/8MCy6GeU490
