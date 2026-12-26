export const links = {
    github: "https://github.com/mochiOS",
    developer: "https://developer.mochios.org/",
    learn: "https://developer.mochios.org/develop/learn-mochios",
    sdk: "https://developer.mochios.org/blog/mochios-sdk-270-dp1-is-now-available",
    privacy: "https://policy.mochios.org/privacy/",
    terms: "https://policy.mochios.org/terms/",
    license: "https://github.com/mochiOS/mochiOS/blob/master/license",
    installGuide: null as string | null,
};

// Only publish an OS release with a verified download URL. The SDK is separate.
export const release: { version: string; url: string } | null = null;
