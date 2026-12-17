# Radman Tahsildoust | Cybersecurity Portfolio

The source for my portfolio site, live at **[radmantah.com](https://radmantah.com/)**.

I work in security operations, investigating phishing, suspicious sign-ins, and endpoint detections with Microsoft Defender XDR, Red Canary, Microsoft Entra ID, and KQL. I am also completing an M.S. in Information Technology & Management at the University of Texas at Dallas.

## What's on the site

- **Investigations:** four anonymized case studies covering phishing, suspicious sign-ins, unwanted software, and credential-access alerts
- **Achievements:** generalized security engineering, identity governance, data protection, patch management, incident response, and security architecture contributions; no internal metrics or employer-specific configurations
- **Experience:** my security operations internship and healthcare background
- **Projects:** cloud infrastructure, Python data analysis, database design, and a SIEM platform evaluation
- **Cyber Lab:** Hack The Box, Linux, and PowerShell practice

## How it's built

- Plain HTML, CSS, and JavaScript, with no framework or build step
- Hosted on GitHub Pages with a custom domain over HTTPS
- Responsive layout, dark and light themes, and reduced-motion support
- Google Analytics for visitor statistics

## Security

- A Content Security Policy that blocks inline scripts and only allows the sources the site uses
- A strict referrer policy for links to other sites
- No forms, logins, or server-side code

## Run it locally

```
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Quality checks

Run `python3 tests/check_site.py`, `node --check script.js` and `node --check analytics.js` locally. GitHub Actions runs these checks on pushes and pull requests. They cover local resources, fragment links, ARIA references, image alt attributes, basic CSP rules and JavaScript syntax; they are not a substitute for browser or accessibility testing.

The site includes a keyboard skip link, dialog focus management, system theme preference, reduced-motion support and a privacy notice. GitHub Pages does not provide configurable response headers through this repository; the HTML CSP cannot enforce frame-ancestors. Header-based clickjacking protection would require a suitable hosting or proxy configuration.

## Contact

[LinkedIn](https://www.linkedin.com/in/radman-tahsildoust-072692188/) · [Email](mailto:radman.tahsildoust@gmail.com)
