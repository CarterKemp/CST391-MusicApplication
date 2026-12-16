# CST-391 Activity 4 — MusicAPI

This is a complete Express/TypeScript REST backend that uses the instructor's **music** MySQL database (tables `albums` and `tracks`). It serves JSON on `http://localhost:5000` for the Angular Music application.

## Setup (Windows / VS Code / PowerShell)

1. Extract the ZIP to `C:\Users\carte\Documents\CST-391\`. The inner folder should be `MusicAPI`.
2. Open the `MusicAPI` folder in VS Code or `cd` into it in the terminal.
3. If you haven't imported the database already, open `database/CST-391 MusicDB Current Version.sql` in MySQL Workbench and execute it. **Warning: it drops and recreates the `music` database.** If already imported, skip this step.
4. Copy `.env.example` to `.env` and set `DB_PASSWORD` to the password for your MySQL server. The project intentionally does not contain a real password.
5. Run `npm.cmd install`.
6. Run `npm.cmd run typecheck`.
7. Run `npm.cmd run start:watch`.
8. Open http://localhost:5000/albums in your browser.

When working, keep MySQL Server running. Stop the API with Ctrl+C.

## Useful endpoints

| Method | URL | Use |
| --- | --- | --- |
| GET | `/` | API status |
| GET | `/albums` | All albums |
| GET | `/albums/1` | Album 1, including its tracks |
| GET | `/albums/1/tracks` | Tracks for album 1 |
| GET | `/albums?artist=The%20Beatles` | Filter albums |
| GET | `/artists` | Distinct artists |
| GET | `/artists/The%20Beatles/albums` | Albums for an artist |
| GET | `/tracks` | All tracks |
| GET | `/tracks/1` | One track |
| POST | `/albums` | Create an album |
| PUT | `/albums/14` | Update an album |
| DELETE | `/albums/14` | Delete an album |

Example POST or PUT JSON in Postman (Body → raw → JSON):

```json
{
  "title": "Scaled and Icy",
  "artist": "Twenty One Pilots",
  "year": 2021,
  "image": null,
  "description": "Test album for CST-391 Activity 4"
}
```

The new ID is returned in the POST response. Use the actual returned ID (not necessarily 14) for update and delete.

## Notes

- `albums.year` is a **number** in MySQL, though the earlier Angular sample-data model used a string; we will adapt the Angular model when we connect it.
- The original SQL script imports **12 albums and 177 tracks**.
- This package rebuilds the **backend only**; Angular `musicapp` is a separate project.
- Never commit your `.env` file or real database password to GitHub.
- When extracting over your existing MusicAPI, the new `package.json` and `tsconfig.json` should replace the previous starter versions. `node_modules/` is deliberately excluded; reinstall with npm.
