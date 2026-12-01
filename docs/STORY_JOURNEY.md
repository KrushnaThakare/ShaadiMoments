# Story journey (page-by-page invitations)

Guests tap through **screens** instead of one long scroll — enter gate → announcement → couple photo → venue → full invitation.

## Editor

1. **Layout** → Guest journey → **Story journey** (this turns story on and saves it with your invite — autosave ~1.5s or refresh after “Saved”)
2. **Story** panel → edit screens, button labels, transitions, couple photo URL
3. **Motion** → global overlays (gold bokeh, light leaks) on each scene
4. **Media** → music with **Autoplay when guest enters** and **Loop**

Both **Layout → Story journey** and the scene list are required on the live invite: `journeyMode: story` lives in settings; scenes live in `sections`.

## Data

Stored in `Invitation.sections` as `{ type: "invitationStory", enabled, scenes[] }`.

## Motion library honesty

Procedural FFmpeg WebMs use **screen blend** so black mattes don’t cover the invite. Categories marked **import required** (butterflies, rose petals) need real Lottie/WebM packs from your asset pipeline — placeholders were removed from the ready list.