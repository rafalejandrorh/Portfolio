export type ContactEnv = {
  userLinkedin?: string;
  userGithub?: string;
  userTelegram?: string;
  phoneNumber?: string;
  email?: string;
  nameDeveloper?: string;
};

export type SharedContactLinks = {
  linkedin?: string;
  github?: string;
  whatsapp?: string;
  telegram?: string;
};

export function buildSharedContactLinks(env: ContactEnv): SharedContactLinks {
  const name = env.nameDeveloper ?? "";

  return {
    linkedin: env.userLinkedin
      ? `https://www.linkedin.com/in/${env.userLinkedin}`
      : undefined,
    github: env.userGithub ? `https://github.com/${env.userGithub}` : undefined,
    whatsapp: env.phoneNumber
      ? `https://api.whatsapp.com/send?phone=${env.phoneNumber}&text=Hola,%20${name}!`
      : undefined,
    telegram: env.userTelegram ? `https://t.me/${env.userTelegram}` : undefined,
  };
}

export function buildIntroEmailHref(env: ContactEnv): string | undefined {
  return env.email
    ? `mailto:${env.email}?subject=Contacto&body=Hola, ${env.nameDeveloper}!`
    : undefined;
}

export function buildContactEmailHref(env: ContactEnv): string | undefined {
  return env.email
    ? `mailto:${env.email}?subject=Proyecto%20de%20software&body=Hola,%20${env.nameDeveloper}!`
    : undefined;
}
