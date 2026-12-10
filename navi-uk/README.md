# Navi UK

Navi UK is a responsive, multi-page coursework prototype for a service that helps international students, graduates and people new to the UK explore jobs, career support and reliable information. It borrows familiar job-network patterns such as profile cards, progress cues and saved opportunities while using its own visual identity.

All organisations, providers, vacancies, application activity and profile details in the project are examples. This is a front-end demonstration; it has no server, account system, live employer checks, provider verification, moderation team or message delivery. Never enter real CVs or immigration details.

## Pages

- `index.html` — introduction and sample opportunities.
- `jobs.html` — searchable example roles, filters, saved jobs and demo applications.
- `profile.html` — candidate profile and explicit, private-by-default sharing choice.
- `employers.html` — local draft vacancy form and example employer dashboard.
- `resources.html` — career and general immigration information with individually opened guides.
- `support.html` — fictional support profiles, illustrative map and demo advice request.
- `contact.html` — safety information and an accessible demo report form with jQuery-assisted validation.

## Folder structure

```text
navi-uk/
├── index.html
├── jobs.html
├── profile.html
├── employers.html
├── resources.html
├── support.html
├── contact.html
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/site.js
    ├── js/jquery-interactions.js
    ├── js/jquery-form-validation.js
    └── images/
        ├── favicon.svg
        ├── hero-waves.svg
        └── support-map.svg
```

HTML is semantic and kept in separate page files. Layout, responsive styles and animation preferences are in external CSS. The shared `hero-waves.svg` artwork appears in the home hero and the intro banner on the other pages; the favicon is linked from every page. Front-end behaviours are in `assets/js/site.js`; the resources page loads `assets/js/jquery-interactions.js` for its accessible jQuery slide animation, and the contact page loads `assets/js/jquery-form-validation.js` to check required fields and valid email input and show accessible error feedback. These pages load jQuery 4.1.0 from the official public CDN. If the CDN is unavailable, the native JavaScript in `site.js` still validates the form and provides a fallback for opening resource guides. The artwork is compact SVG and is stored in the clearly named `assets/images` folder.

## Preview

Open `index.html` in a current web browser. The browser needs internet access to load jQuery and the optional Google Fonts. Search, saved jobs, demo applications, profile preferences and employer drafts use `localStorage` on the current device. If your browser restricts storage for files opened directly, preview the folder with a local static web server. Form submissions only display the entered values on the page; they do not send or store them.

## Coursework group handover

Fill these placeholders with the group's real details before submission:

| Member | Role / contribution (completed by the member) |
| --- | --- |
| [Sangeeth Dias (20230758)] | [Developed the jobs and employer sections, candidate profile and CV features, and professional support directory.] |
| [Rukesh Kahtri (20238069)] | [Developed the career and immigration resources section, including its guidance content and interactive resource guides.] |
| [Shiva Raj (20244385)] | [Developed the home page and contact/safety section, including the demonstration report form.] |

Shared Git repository: [COM109-CW2](https://github.com/Dias-24/COM109-CW2)



