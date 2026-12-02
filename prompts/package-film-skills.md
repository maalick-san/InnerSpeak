Package everything that was used to make the Estithmar Strategy 2027-2031 Opening Film (all versions, v1 to v11) so I can use it in another chat. Read-only on everything that exists: copy, never move, rename or delete. Spend nothing.

1. WORK OUT WHAT WAS ACTUALLY USED, from this chat's own record, not from my earlier wish list. List every skill that was loaded, every plugin, every connector or MCP tool that was called (ElevenLabs, Higgsfield and any other), and every piece of installed software and font (ffmpeg, mlx_whisper, yt-dlp, HyperFrames, Tajawal and so on). For each skill give the folder it was loaded from; do not assume ~/.claude/skills.

2. CHECK FREE DISK SPACE first and tell me. Do not include any video, audio, footage frames or renders in the packages.

3. BUILD THESE in a new folder ~/Documents/Estithmar Strategy Film/transfer-kit/ :
   a. skills/ : one zip per skill, each with the skill's folder at the top level of the zip, ready to upload at claude.ai, Customize, Skills. Make these changes in the copies only: the frontmatter may contain only name, description, license, compatibility, metadata and allowed-tools; name must match the folder and be 64 characters or fewer; description 1,024 characters or fewer. Leave out any skill that is already on my claude.ai account (the ones under ~/.claude/skills/synced/) and list those separately.
   b. pipeline/ : the build scripts and page that render the film (the film HTML, the scene scripts such as the globe, the timeline and mixing scripts), with any file paths that point into this Mac noted in a README. No media.
   c. plan/ : the v9 critique and the approved v11 plan as a Markdown file, and the final narration script.
   d. MANIFEST.md : every item with its source (repository or author), licence, what it was used for in the film, and which version of the film used it. Then the connectors with how to connect each one, and the software and fonts with the exact install command for a Mac.
   e. film-transfer-kit-GENERIC.zip : skills, pipeline and manifest with everything Estithmar-specific removed (brand files, logos, the narration, the plan, any Estithmar skill).
   f. film-transfer-kit-PRIVATE.zip : the full kit including the Estithmar parts. Mark it private in its file name and in the manifest.

4. VERIFY: unzip each kit into a temporary folder, confirm every skill folder has a SKILL.md, and that the count matches the manifest. Confirm the v9 and v11 film files are unchanged (size and checksum).

5. REPORT in plain language: the list of what was really used, what is in each zip and its size, what could not be packaged and why (connectors are account sign-ins and cannot be zipped), and where the files are. Then open the transfer-kit folder in Finder.
