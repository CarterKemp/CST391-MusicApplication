# CST-391 Activity 4 — Musicapp (Angular)

This is the Angular 22 standalone frontend for the MusicAPI backend that was restored previously. It queries live MySQL data through Express on localhost:5000.

## Install

1. Extract the archive; copy the `musicapp` folder to `Documents\CST-391\musicapp` (do not accidentally nest it inside an old musicapp folder).
2. Open `musicapp` in VS Code.
3. Make sure MySQL and the Express MusicAPI on port 5000 are running.
4. In the `musicapp` terminal run:

   npm.cmd install
   npm.cmd run build
   npm.cmd start

5. Open http://localhost:4200 if it does not open automatically.

## Features

- Main album list (`/albums`)
- Artists (`/artists`)
- Album details with database tracks (`/albums/1`)
- Create album (`/create-album`)
- Edit album (`/edit-album/1`)
- Optional delete album (from album detail)
- About dialog and GCU homepage link

The frontend calls `/albums`, `/artists`, `/albums/:id`, `/albums/:id/tracks`, `/albums?artist=...`, POST/PUT/DELETE on `http://localhost:5000`. Nothing is stored in local JSON or browser storage.

## Caution

Delete actually removes the album from your database and may also delete associated tracks; use a new test album. New albums persist in MySQL after restarting Angular.

For screenshots, use plain http://localhost:4200 URLs and avoid tracked URL parameters.

If the Angular version used in your installation is incompatible, use Node 24 LTS and run `npm.cmd install` again.
