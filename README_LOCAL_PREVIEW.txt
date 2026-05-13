Viimatech Digital website draft - local review

What changed in this version:
- Hero heading simplified to: From electric signal to service.
- Industrial IoT and analytics are emphasized in the supporting copy.
- Norenvia logo is included in the logo strip, the reference card, and the Norenvia section.

Local preview:
1. Open PowerShell.
2. Go to the project folder:
   cd C:\Users\AkiMaenpaa\Downloads\viimatech-site-draft-v2\viimatech-site
3. Start a local server:
   python -m http.server 8081
4. Open:
   http://localhost:8081/

Stop server:
Ctrl + C

Note:
- The contact form is Netlify Forms-ready but will not submit locally.
- Configure Netlify form notification later to send viimatech-contact submissions to info@viimatech.com.


Update in v3:
- Replaced Flowdicator logo with Flowplus company logo.
- Restyled the Norenvia section in Norenvia blue branding colors.


Update in v4:
- Added typewriter animation to the hero heading.
- The heading animates on page load and whenever the user scrolls back up to the hero after leaving it.
- Animation duration is approximately 1.5 seconds.
- Added subtle hover and visual polish for review.

Update in v5:
- Typewriter animation now starts after 0.2 seconds.
- Typing duration is now approximately 2 seconds.
- Animation starts on first page load when the hero is visible.
- While the hero remains visible, the animation repeats after a 10 second pause.
- When the user scrolls away and then back to the hero, the loop restarts.

Update in v6:
- Added a subtle industrial perimeter glow to the hero graph.
- The graph highlight starts only after each typewriter animation finishes.
- The highlight remains visible during the 10 second pause.
- The highlight resets before the next typing cycle and restarts after typing completes again.

Update in v7:
- Increased hero graph perimeter highlight visibility.
- Glow now uses a stronger green border, larger external glow, and slightly longer pulse.
- The highlight remains industrial and restrained, but should be clearly noticeable.

Update in v8:
- Replaced the broad glow emphasis with a perimeter bright-spot sweep.
- After the hero heading finishes typing, a bright highlight travels around the graph border once.
- After the sweep, the border settles into a quieter active state during the pause.

Update in v9:
- The hero graph now uses a bright spot that visibly follows the perimeter once after typing.
- After the sweep, the graph remains in a brighter highlighted state during the pause.
- Just before the next typing cycle starts, the highlight is reset back to the base state, then the process repeats.

Update in v10:
- The hero graph bright spot now follows the actual rectangular perimeter path instead of orbiting around the center.
- After the spot completes the perimeter run, the graph remains in a brighter highlighted state until the next typewriter cycle resets it.

Update in v11:
- Replaced the previous orbit-style perimeter effect with an SVG perimeter animation.
- The bright spot now moves exactly on the perimeter line, anti-clockwise.
- The line brightens progressively behind the spot and remains highlighted until the next typing cycle resets it.

Update in v12:
- The animated bright spot now follows the actual outer graph card perimeter.
- Removed the visual effect of a smaller inner perimeter.
- The SVG path now sits directly on the graph border line while keeping the anti-clockwise motion and progressive highlight.

Update in v13:
- Updated the reference bar Norenvia logo to the white-background version so it visually matches the other reference logos.
- Kept the separate Norenvia-branded section in dark/blue Norenvia styling.
