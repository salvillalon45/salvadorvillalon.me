import { RoutesLabels, RoutesValues } from "./types";

export const contactEmail = 'salvador.villalon.jr@gmail.com'

// The PDF lives in /public. Replace the file to update the resume.
export const resumePath = '/resume/salvador_villalon_online_resume.pdf'

export const inAppRoutes = {
    [RoutesLabels.HOME]: RoutesValues.HOME,
    [RoutesLabels.EXPERIENCE]: RoutesValues.EXPERIENCE,
    [RoutesLabels.BLOG]: RoutesValues.BLOG,
    [RoutesLabels.NOW]: RoutesValues.NOW,
    [RoutesLabels.ABOUT]: RoutesValues.ABOUT,
    [RoutesLabels.GALLERY]: RoutesValues.GALLERY,
    [RoutesLabels.CONTACT]: RoutesValues.CONTACT,
}

export const externalRoutes = {
    'Version 2': 'https://salvillalon45.github.io/portfolio-version-2/',
    'version 4': 'https://salvador-villalon.netlify.app/',
}

export const inAppRoutesArray = Object.entries(inAppRoutes).map(entry => {
    const [key, value] = entry

    return {
        href: value,
        text: key
    }
});

export const externalRoutesArray = Object.entries(externalRoutes).map(entry => {
    const [key, value] = entry

    return {
        href: value,
        text: key
    }
})