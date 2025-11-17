# Run the app (Windows PowerShell)

The project app lives here:

```
react-project (3)/react-project/FEE 2/artisans-gavel
```

Because the path has spaces and parentheses, use quotes or the helper scripts below.

## Easiest way (from workspace root)

1) Install deps (first time only):

```powershell
npm run setup
```

2) Start dev server:

```powershell
npm run dev
```

3) Build for production:

```powershell
npm run build
```

4) Preview production build:

```powershell
npm run preview
```

## Alternative: direct commands without root scripts

- Install deps:

```powershell
npm install --prefix "react-project (3)/react-project/FEE 2/artisans-gavel"
```

- Start dev server:

```powershell
npm run dev --prefix "react-project (3)/react-project/FEE 2/artisans-gavel"
```

## Alternative: cd then run

```powershell
cd "react-project (3)/react-project/FEE 2/artisans-gavel"
npm run dev
```

The dev server will print a URL like http://localhost:5173/ — open it in your browser.
