# Revolution Fitness website

Static site: no build step. Open `index.html` in a browser, or upload the whole folder to any web host.

```
index.html        page markup
css/style.css     all styles (theme colours are CSS variables at the top)
js/config.js      EDIT ME: phone, address, opening hours, plan prices
js/rig.js         stick-figure animation engine
js/exercises.js   exercise data: copy an entry to add a new exercise
js/figure.js      draws the animated character
js/ui.js          hero, sections, exercise grid and filters
js/workout.js     exercise pop-up and guided sets
js/timer.js       interval / rest / stopwatch timers and BMI calculator
js/auth.js        login, registration, member dashboard
js/effects.js     scroll reveals, tilt, particles, navigation
```

Notes
- Prices, opening hours and the "popular times" chart are sample values. Update `js/config.js`.
- Login/registration is a demo: accounts are stored in the visitor's own browser (localStorage). For real members, connect `js/auth.js` to a server and database.
- The script files must stay in this order in `index.html` (they share variables).
