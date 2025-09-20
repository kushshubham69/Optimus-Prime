# Copilot Instructions for AI Coding Agents

## Project Overview
This workspace contains two main web projects:
- `c/attendace/`: A simple HTML/CSS/JS attendance app
- `Project/`: A web project with an `index.html`, `script.js`, `style.css`, and an `images/` directory

## Architecture & Key Files
- Each project is a standalone static web app (no backend code present)
- Main entry points: `index.html` in each project folder
- Scripts and styles are kept in the same folder as their respective HTML files
- Images are stored in `images/` (for `Project/`)

## Developer Workflows
- No build tools or package managers detected; edit HTML, JS, and CSS directly
- To test changes, open the relevant `index.html` in a browser
- No automated tests or CI/CD scripts present

## Project-Specific Conventions
- Use plain JavaScript (no frameworks)
- Keep all assets (JS, CSS, images) in the same directory as the HTML or in a subfolder
- Use descriptive file and folder names (e.g., `attendace`, `images/`)
- No module imports/exports; all scripts are global

## Integration Points
- No external APIs or libraries are referenced in the codebase
- All resources are local

## Examples
- To add a new feature to the attendance app, edit `c/attendace/script.js` and update `index.html` as needed
- To update the main project image, replace `Project/images/software.jpg`

## Recommendations for AI Agents
- Maintain the flat, simple structure; avoid introducing frameworks or build steps
- Follow the file organization patterns already present
- When adding new features, keep scripts and styles in the same folder as the HTML
- Document any new conventions in this file

---
If any conventions or workflows are unclear, please ask for clarification or examples from the user.
